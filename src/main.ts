
import './style.css'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) throw new Error('Application root not found')

app.innerHTML = `
  <div class="loader" id="loader">
    <div class="loader-brand">MAISON <span>AFRIQUE</span></div>
    <div class="loader-line"><span></span></div>
    <p>THE ART OF EXCEPTIONAL LIVING</p>
  </div>

  <header class="site-header" id="header">
    <a href="#" class="brand">
      <span class="brand-main">MAISON</span>
      <span class="brand-sub">AFRIQUE</span>
    </a>

    <nav class="desktop-nav" aria-label="Main navigation">
      <a href="#residences">Residences</a>
      <a href="#philosophy">Our philosophy</a>
      <a href="#developments">Developments</a>
      <a href="#contact">Contact</a>
    </nav>

    <a href="#contact" class="header-cta">
      DISCOVER MORE <span>↗</span>
    </a>

    <button class="menu-toggle" id="menu-toggle"
      aria-label="Open navigation" aria-expanded="false">
      <span></span><span></span>
    </button>
  </header>

  <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
    <a href="#residences">Residences</a>
    <a href="#philosophy">Our philosophy</a>
    <a href="#developments">Developments</a>
    <a href="#contact">Contact</a>
  </nav>

  <main>
    <section class="hero" id="hero">
      <div class="hero-scene">
        <canvas id="architecture-canvas"></canvas>
      </div>

      <div class="hero-overlay"></div>

      <div class="hero-topline">
        <span>EXCEPTIONAL REAL ESTATE</span>
        <span>AFRICA · WORLDWIDE</span>
      </div>

      <div class="hero-content">
        <p class="eyebrow hero-eyebrow">A NEW PERSPECTIVE ON LUXURY</p>

        <h1>
          The art of<br />
          <em>extraordinary</em><br />
          living.
        </h1>

        <p class="hero-description">
          Distinctive residences. Inspired architecture.
          A world shaped around the exceptional.
        </p>

        <a href="#residences" class="hero-button">
          EXPLORE OUR WORLD <span>↗</span>
        </a>
      </div>

      <div class="hero-bottom">
        <span>01 — ARCHITECTURE THAT INSPIRES</span>
        <div class="scroll-indicator">
          <span>SCROLL TO DISCOVER</span>
          <span class="scroll-line"></span>
        </div>
        <span class="hero-location">MAISON AFRIQUE ®</span>
      </div>
    </section>

    <section class="introduction section-light" id="philosophy">
      <div class="section-index">01 / OUR PHILOSOPHY</div>

      <div class="intro-grid">
        <div class="intro-heading">
          <p class="eyebrow">BEYOND THE ORDINARY</p>
          <h2>
            A home is more<br />
            than a place.<br />
            <em>It is a feeling.</em>
          </h2>
        </div>

        <div class="intro-copy">
          <p>
            At Maison Afrique, we believe exceptional living
            begins with exceptional spaces. We bring together
            architectural character, thoughtful design and
            distinctive locations to present a new expression
            of contemporary luxury.
          </p>

          <a href="#contact" class="text-link">
            DISCOVER OUR PHILOSOPHY <span>↗</span>
          </a>
        </div>
      </div>

      <div class="intro-footer">
        <span>ARCHITECTURE</span>
        <span>DESIGN</span>
        <span>EXPERIENCE</span>
        <span>EXCELLENCE</span>
      </div>
    </section>

    <section class="residences section-dark" id="residences">
      <div class="section-heading">
        <div>
          <p class="eyebrow">A CURATED COLLECTION</p>
          <h2>Exceptional <em>residences.</em></h2>
        </div>
        <span class="section-index">02 / THE COLLECTION</span>
      </div>

      <div class="residence-feature">
        <div class="residence-image">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=85"
            alt="Contemporary luxury residence with expansive architectural glazing"
            loading="lazy"
          />
          <span class="image-label">SIGNATURE RESIDENCE · CONCEPT</span>
        </div>

        <div class="residence-details">
          <div>
            <p class="eyebrow">THE MAISON COLLECTION</p>
            <h3>The Residence<br /><em>at Horizon.</em></h3>
            <p class="residence-description">
              An expression of modern architecture,
              natural materials and timeless elegance.
            </p>
          </div>
          <a href="#contact" class="round-link" aria-label="Enquire about this residence">↗</a>
        </div>
      </div>
    </section>

    <section class="statement section-light" id="developments">
      <p class="eyebrow">A DISTINCTIVE POINT OF VIEW</p>
      <h2>
        Rooted in identity.<br />
        <em>Designed for the world.</em>
      </h2>
      <p>
        Where African inspiration meets international
        architectural expression.
      </p>
    </section>

    <section class="contact-section" id="contact">
      <div class="contact-inner">
        <p class="eyebrow">YOUR NEXT CHAPTER</p>
        <h2>Discover a world<br />of <em>possibilities.</em></h2>
        <a href="mailto:enquiries@maisonafrique.com" class="hero-button">
          BEGIN A CONVERSATION <span>↗</span>
        </a>
      </div>
      <footer>
        <a href="#" class="footer-brand">MAISON AFRIQUE</a>
        <span>© 2026 MAISON AFRIQUE. CONCEPT PROJECT.</span>
        <a href="#hero">BACK TO TOP ↑</a>
      </footer>
    </section>
  </main>
`

// --------------------------------------------------
// THREE.JS — PROCEDURAL ARCHITECTURAL ENVIRONMENT
// --------------------------------------------------

const canvas = document.querySelector<HTMLCanvasElement>(
  '#architecture-canvas'
)!

const scene = new THREE.Scene()
scene.background = new THREE.Color('#77766d')
scene.fog = new THREE.Fog('#77766d', 20, 65)

const camera = new THREE.PerspectiveCamera(
  36,
  window.innerWidth / window.innerHeight,
  0.1,
  100
)

camera.position.set(10, 8, 19)
camera.lookAt(0, 2, 0)

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
  powerPreference: 'high-performance',
})

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.outputColorSpace = THREE.SRGBColorSpace
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.15

const architecture = new THREE.Group()
scene.add(architecture)

const materials = {
  stone: new THREE.MeshStandardMaterial({
    color: '#c6b49a',
    roughness: 0.85,
  }),
  darkStone: new THREE.MeshStandardMaterial({
    color: '#5d5549',
    roughness: 0.9,
  }),
  concrete: new THREE.MeshStandardMaterial({
    color: '#ddd5c6',
    roughness: 0.8,
  }),
  glass: new THREE.MeshPhysicalMaterial({
    color: '#52646a',
    metalness: 0.3,
    roughness: 0.12,
    transparent: true,
    opacity: 0.75,
  }),
  wood: new THREE.MeshStandardMaterial({
    color: '#63452d',
    roughness: 0.7,
  }),
  water: new THREE.MeshPhysicalMaterial({
    color: '#526f70',
    metalness: 0.35,
    roughness: 0.2,
    transparent: true,
    opacity: 0.85,
  }),
  green: new THREE.MeshStandardMaterial({
    color: '#354b37',
    roughness: 1,
  }),
}

function box(
  width: number,
  height: number,
  depth: number,
  material: THREE.Material,
  x: number,
  y: number,
  z: number,
  parent: THREE.Group = architecture,
) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    material,
  )

  mesh.position.set(x, y, z)
  mesh.castShadow = true
  mesh.receiveShadow = true
  parent.add(mesh)

  return mesh
}

// Landscape foundation
box(34, 0.5, 30, materials.green, 0, -0.4, 0)

// Main residence
box(11, 4.3, 6, materials.stone, 0, 2.1, 0)

// Upper architectural volume
box(7.5, 3, 5.2, materials.concrete, -1.2, 5.7, -0.4)

// Dramatic floating roof slabs
box(13, 0.35, 7.5, materials.darkStone, 0, 4.35, 0)
box(9, 0.3, 6.4, materials.darkStone, -1.2, 7.3, -0.4)

// Ground floor glazing
box(5.8, 3.3, 0.12, materials.glass, 0, 1.8, 3.06)
box(2.4, 3.3, 0.12, materials.glass, -4.1, 1.8, 3.06)
box(2.4, 3.3, 0.12, materials.glass, 4.1, 1.8, 3.06)

// Upper floor glazing
box(5.5, 2.2, 0.12, materials.glass, -1.2, 5.5, 2.25)

// Timber architectural fins
for (let i = 0; i < 9; i++) {
  box(
    0.12,
    2.9,
    0.16,
    materials.wood,
    -3.4 + i * 0.43,
    5.6,
    2.35,
  )
}

// Entrance columns
for (const x of [-5, 5]) {
  box(0.32, 4.2, 0.32, materials.concrete, x, 2.1, 3.1)
}

// Entrance canopy
box(5, 0.3, 3, materials.darkStone, 0, 4.3, 4.2)

// Swimming pool
box(12, 0.15, 5, materials.water, 0, -0.05, 7)

// Pool surround
box(14, 0.25, 6.5, materials.concrete, 0, -0.2, 7)

// Garden steps
for (let i = 0; i < 5; i++) {
  box(5, 0.15, 0.6, materials.concrete, 0, 0.05 - i * 0.02, 3.8 + i * 0.7)
}

// Stylized tropical trees
const treeGeometry = new THREE.ConeGeometry(0.65, 2.4, 7)

for (const [x, z] of [
  [-9, 1], [-10, 5], [9, 1], [10, 5],
  [-8, 10], [8, 10], [-12, -5], [12, -5],
]) {
  // Tree foliage
  const tree = new THREE.Mesh(treeGeometry, materials.green)
  tree.position.set(x, 2.1, z)
  tree.castShadow = true
  architecture.add(tree)

  // Wooden trunk
  const trunk = box(
    0.25, 1.5, 0.25, materials.wood,
    x, 0.75, z,
  )

  architecture.add(trunk)
}

// Lighting
scene.add(new THREE.AmbientLight('#e5d9c5', 1.3))

const sunlight = new THREE.DirectionalLight('#ffe1b5', 3)
sunlight.position.set(-8, 15, 10)
sunlight.castShadow = true
sunlight.shadow.mapSize.set(1024, 1024)
scene.add(sunlight)

const fillLight = new THREE.DirectionalLight('#d4e0df', 1)
fillLight.position.set(8, 8, -8)
scene.add(fillLight)

// Camera animation
const cameraStart = {
  x: 10,
  y: 8,
  z: 19,
}

gsap.fromTo(
  camera.position,
  { x: cameraStart.x, y: cameraStart.y, z: cameraStart.z },
  {
    x: 8,
    y: 5.5,
    z: 15,
    duration: 3,
    ease: 'power3.out',
    delay: 0.4,
  },
)

const cameraTarget = new THREE.Vector3(0, 2.5, 0)

gsap.to(cameraTarget, {
  y: 2.8,
  duration: 3,
  ease: 'power2.inOut',
})

ScrollTrigger.create({
  trigger: '#hero',
  start: 'top top',
  end: 'bottom top',
  scrub: 1,
  onUpdate: (self) => {
    camera.position.x = 8 - self.progress * 4
    camera.position.y = 5.5 + self.progress * 2
    camera.position.z = 15 + self.progress * 3
  },
})

// Subtle pointer movement
let pointerX = 0
let pointerY = 0

window.addEventListener('pointermove', (event) => {
  pointerX = (event.clientX / window.innerWidth - 0.5) * 0.3
  pointerY = (event.clientY / window.innerHeight - 0.5) * 0.2
})

// Render loop
let animationFrame = 0

function animate() {
  animationFrame = requestAnimationFrame(animate)

  architecture.rotation.y +=
    (pointerX * 0.035 - architecture.rotation.y) * 0.025

  architecture.rotation.x +=
    (-pointerY * 0.015 - architecture.rotation.x) * 0.025

  camera.lookAt(cameraTarget)
  renderer.render(scene, camera)
}

animate()

// Responsive renderer
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.setSize(window.innerWidth, window.innerHeight)
})

// --------------------------------------------------
// GSAP — WEBSITE ENTRANCE ANIMATIONS
// --------------------------------------------------

const introTimeline = gsap.timeline({
  defaults: { ease: 'power3.out' },
})

introTimeline
  .to('#loader', {
    opacity: 0,
    duration: 0.8,
    delay: 1,
    onComplete: () => {
      document.querySelector('#loader')?.remove()
    },
  })
  .from('.site-header', {
    y: -25,
    opacity: 0,
    duration: 0.8,
  }, '-=0.2')
  .from('.hero-eyebrow', {
    y: 20,
    opacity: 0,
    duration: 0.8,
  }, '-=0.3')
  .from('.hero-content h1', {
    y: 55,
    opacity: 0,
    duration: 1.1,
  }, '-=0.5')
  .from('.hero-description, .hero-button', {
    y: 20,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
  }, '-=0.5')
  .from('.hero-bottom', {
    opacity: 0,
    y: 15,
    duration: 0.7,
  }, '-=0.3')

gsap.utils.toArray<HTMLElement>('.intro-heading, .intro-copy, .residence-feature, .statement h2').forEach((element) => {
  gsap.from(element, {
    y: 45,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      once: true,
    },
  })
})

// Mobile navigation
const menuToggle = document.querySelector<HTMLButtonElement>('#menu-toggle')
const mobileNav = document.querySelector<HTMLElement>('#mobile-nav')

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true'

  menuToggle.setAttribute('aria-expanded', String(!isOpen))
  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Open navigation' : 'Close navigation',
  )
  mobileNav?.classList.toggle('is-open', !isOpen)
  document.body.classList.toggle('menu-open', !isOpen)
})

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('is-open')
    menuToggle?.setAttribute('aria-expanded', 'false')
    menuToggle?.setAttribute('aria-label', 'Open navigation')
    document.body.classList.remove('menu-open')
  })
})

// Cleanup support for page unload
window.addEventListener('pagehide', () => {
  cancelAnimationFrame(animationFrame)
  renderer.dispose()
})
