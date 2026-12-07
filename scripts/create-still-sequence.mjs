#!/usr/bin/env node
// Build a scroll-ready WebP sequence from a single photorealistic still.
// Usage: npm run sequence:still -- <image> <name> [--title "Homepage exterior"] [--frames 72] [--seconds 6] [--width 1600] [--quality 78] [--direction center|left|right]
import { spawnSync } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'

const args = process.argv.slice(2)
const [source, name] = args
const option = (key, fallback) => {
  const index = args.indexOf(key)
  return index < 0 ? fallback : args[index + 1]
}

if (!source || !name || name.startsWith('--') || !/^[a-z0-9-]+$/.test(name)) {
  console.error('Usage: npm run sequence:still -- <image> <name> [--title "Title"] [--frames 72] [--seconds 6] [--width 1600] [--quality 78] [--direction center|left|right]')
  process.exit(1)
}

const input = resolve(source)
const frames = Number(option('--frames', 72))
const seconds = Number(option('--seconds', 6))
const width = Number(option('--width', 1600))
const quality = Number(option('--quality', 78))
const title = option('--title', name.replaceAll('-', ' '))
const direction = option('--direction', 'center')
const directions = {
  center: { x: '0.5', y: '0.5' },
  left: { x: '0.38', y: '0.5' },
  right: { x: '0.62', y: '0.5' },
}

if (!existsSync(input)) throw new Error(`Image not found: ${input}`)
if (!Number.isInteger(frames) || frames < 12 || frames > 240) throw new Error('--frames must be between 12 and 240')
if (!Number.isFinite(seconds) || seconds < 1 || seconds > 20) throw new Error('--seconds must be between 1 and 20')
if (!Number.isInteger(width) || width < 640 || width > 1920 || width % 2) throw new Error('--width must be an even number between 640 and 1920')
if (!Number.isInteger(quality) || quality < 40 || quality > 95) throw new Error('--quality must be between 40 and 95')
if (!directions[direction]) throw new Error('--direction must be center, left or right')

const fps = frames / seconds
const height = Math.round(width * 9 / 16)
const focus = directions[direction]
const root = join(process.cwd(), 'public', 'sequences')
const output = join(root, name)
mkdirSync(root, { recursive: true })
rmSync(output, { recursive: true, force: true })
mkdirSync(output, { recursive: true })

const filter = [
  `scale=${width}:${height}:force_original_aspect_ratio=increase`,
  `crop=${width}:${height}`,
  `zoompan=z='min(zoom+0.0019,1.16)':x='(iw-iw/zoom)*${focus.x}':y='(ih-ih/zoom)*${focus.y}':d=${frames}:s=${width}x${height}:fps=${fps}`,
  'format=yuv420p',
].join(',')

const result = spawnSync('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-loop', '1', '-i', input,
  '-vf', filter,
  '-frames:v', String(frames),
  '-c:v', 'libwebp', '-quality', String(quality), '-compression_level', '6',
  join(output, 'frame-%04d.webp'),
], { stdio: 'inherit' })

if (result.error) throw result.error
if (result.status !== 0) {
  console.error('FFmpeg failed. Install FFmpeg and ensure it is available on PATH.')
  process.exit(result.status ?? 1)
}

const count = readdirSync(output).filter((file) => /^frame-\\d{4}\\.webp$/.test(file)).length
if (count !== frames) throw new Error(`Expected ${frames} frames, created ${count}`)

const indexPath = join(root, 'index.json')
const index = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, 'utf8')) : { sequences: [] }
index.sequences = index.sequences.filter((sequence) => sequence.id !== name)
index.sequences.push({
  id: name,
  title,
  frames: count,
  path: `/sequences/${name}/`,
  pattern: 'frame-{n}.webp',
  digits: 4,
})
writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\\n')
console.log(`Created ${count} WebP frames in ${output}`)
console.log('The sequence is registered in public/sequences/index.json.')
