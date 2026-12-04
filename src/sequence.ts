import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SequenceMeta {
  id: string
  title: string
  frames: number
  path: string
  pattern: string
  digits: number
}

const frameUrl = (meta: SequenceMeta, index: number) =>
  meta.path + meta.pattern.replace('{n}', String(index + 1).padStart(meta.digits, '0'))

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error(`Failed to load ${url}`))
    image.src = url
  })
}

// Scroll-scrubbed WebP frame sequence drawn on a canvas.
function mountSequence(section: HTMLElement, meta: SequenceMeta) {
  const canvas = section.querySelector<HTMLCanvasElement>('canvas')
  const context = canvas?.getContext('2d')
  if (!canvas || !context) return

  const images: (HTMLImageElement | undefined)[] = new Array(meta.frames)
  let current = 0

  const draw = (index: number) => {
    // Fall back to the nearest frame that has already loaded
    let image = images[index]
    for (let offset = 1; !image && offset < meta.frames; offset++) {
      image = images[index - offset] ?? images[index + offset]
    }
    if (!image) return

    const ratio = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight)
    const w = image.naturalWidth * ratio
    const h = image.naturalHeight * ratio
    context.drawImage(image, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio, 1.5)
    canvas.width = Math.round(canvas.clientWidth * dpr)
    canvas.height = Math.round(canvas.clientHeight * dpr)
    draw(current)
  }

  const load = async () => {
    images[0] = await loadImage(frameUrl(meta, 0))
    resize()
    section.classList.add('is-ready')

    // Remaining frames load progressively in small batches
    for (let start = 1; start < meta.frames; start += 8) {
      const batch = Array.from({ length: Math.min(8, meta.frames - start) }, (_, i) => start + i)
      await Promise.all(batch.map(async (i) => {
        try {
          images[i] = await loadImage(frameUrl(meta, i))
        } catch {
          // Missing frames are covered by the nearest-frame fallback
        }
      }))
    }
    draw(current)
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  load().then(() => {
    window.addEventListener('resize', resize)
    if (reduceMotion) return

    ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: '+=300%',
      pin: true,
      scrub: 0.5,
      onUpdate: (self) => {
        const index = Math.min(meta.frames - 1, Math.floor(self.progress * meta.frames))
        if (index !== current) {
          current = index
          draw(index)
        }
      },
    })

    gsap.fromTo(section.querySelector('.sequence-caption'), { opacity: 0, y: 20 }, {
      opacity: 1,
      y: 0,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top', end: '+=40%', scrub: true },
    })
    ScrollTrigger.refresh()
  }).catch(() => section.remove())
}

// Registers every sequence listed in /sequences/index.json (written by scripts/extract-frames.mjs).
// If none exist the site renders unchanged.
export async function initSequences(anchor: HTMLElement) {
  let sequences: SequenceMeta[] = []
  try {
    const response = await fetch('/sequences/index.json', { headers: { accept: 'application/json' } })
    if (!response.ok || !response.headers.get('content-type')?.includes('json')) return
    sequences = (await response.json()).sequences ?? []
  } catch {
    return
  }

  // A pinned anchor is wrapped by a pin-spacer; insert after the wrapper, not inside it
  let previous: HTMLElement = anchor.parentElement?.classList.contains('pin-spacer') ? anchor.parentElement : anchor
  for (const meta of sequences) {
    if (!meta.frames) continue
    const section = document.createElement('section')
    section.className = 'sequence section-dark'
    section.id = `sequence-${meta.id}`
    section.innerHTML = `
      <canvas aria-label="${meta.title.replace(/"/g, '&quot;')}" role="img"></canvas>
      <div class="sequence-caption"><span></span></div>
    `
    section.querySelector('.sequence-caption span')!.textContent = meta.title
    previous.after(section)
    previous = section
    mountSequence(section, meta)
  }
}
