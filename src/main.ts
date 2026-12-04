
import { createLightCuller, pixelRatio, settings } from './quality'
import './style.css'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { buildPrivateWing } from './wing'
import { createIcons, ArrowUp, ArrowUpRight } from 'lucide'

gsap.registerPlugin(ScrollTrigger)

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) throw new Error('Application root not found')

app.innerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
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
      <a href="/residences">Residences</a>
      <a href="/about">Our philosophy</a>
      <a href="/developments">Developments</a>
      <a href="/private-viewing">Private viewing</a>
    </nav>

    <a href="/private-viewing" class="header-cta">
      PRIVATE VIEWING <i data-lucide="arrow-up-right" aria-hidden="true"></i>
    </a>

    <button class="menu-toggle" id="menu-toggle"
      aria-label="Open navigation" aria-expanded="false">
      <span></span><span></span>
    </button>
  </header>

  <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
    <a href="/residences">Residences</a>
    <a href="/about">Our philosophy</a>
    <a href="/developments">Developments</a>
    <a href="/private-viewing">Private viewing</a>
  </nav>

  <main id="main">
    <section class="hero" id="hero">
      <div class="hero-scene">
        <canvas id="architecture-canvas" aria-hidden="true"></canvas>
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
          EXPLORE OUR WORLD <i data-lucide="arrow-up-right" aria-hidden="true"></i>
        </a>
      </div>

      <div class="room-captions" aria-live="polite">
        <div class="room-caption" data-room="living">
          <span>02 / LIVING ROOM</span>
          <p>Double-height volumes, warm stone and light that follows the day.</p>
        </div>
        <div class="room-caption" data-room="dining">
          <span>03 / DINING</span>
          <p>A table for twelve beneath a ceiling of amber light.</p>
        </div>
        <div class="room-caption" data-room="kitchen">
          <span>04 / KITCHEN</span>
          <p>Marble, brass and an island made for gathering.</p>
        </div>
        <div class="room-caption" data-room="corridor">
          <span>05 / PRIVATE WING</span>
          <p>A quiet gallery corridor leads to the family's private quarters.</p>
        </div>
        <div class="room-caption" data-room="bedroom">
          <span>06 / MASTER BEDROOM</span>
          <p>Timber, linen and a wall of glass opening to the terrace.</p>
        </div>
        <div class="room-caption" data-room="wardrobe">
          <span>07 / WALK-IN WARDROBE</span>
          <p>A dressing room tailored to every season.</p>
        </div>
        <div class="room-caption" data-room="ensuite">
          <span>08 / ENSUITE</span>
          <p>Marble, brass and a freestanding bath.</p>
        </div>
        <div class="room-caption" data-room="terrace">
          <span>09 / TERRACE</span>
          <p>Step outside beneath a deep, shaded canopy.</p>
        </div>
        <div class="room-caption" data-room="garden">
          <span>10 / POOL &amp; GARDEN</span>
          <p>A pool, a pavilion and fire-lit evenings under the stars.</p>
        </div>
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

          <a href="/about" class="text-link">
            DISCOVER OUR PHILOSOPHY <i data-lucide="arrow-up-right" aria-hidden="true"></i>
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
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=75"
            decoding="async"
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
          <a href="/residences/the-residence-at-horizon" class="round-link" aria-label="View The Residence at Horizon"><i data-lucide="arrow-up-right" aria-hidden="true"></i></a>
        </div>
      </div>
      <a href="/residences" class="text-link collection-link">
        VIEW THE FULL COLLECTION <i data-lucide="arrow-up-right" aria-hidden="true"></i>
      </a>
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
      <a href="/developments" class="text-link statement-link">
        EXPLORE OUR DEVELOPMENTS <i data-lucide="arrow-up-right" aria-hidden="true"></i>
      </a>
    </section>

    <section class="contact-section" id="contact">
      <div class="contact-inner">
        <p class="eyebrow">YOUR NEXT CHAPTER</p>
        <h2>Discover a world<br />of <em>possibilities.</em></h2>
        <a href="/private-viewing" class="hero-button">
          REQUEST A PRIVATE VIEWING <i data-lucide="arrow-up-right" aria-hidden="true"></i>
        </a>
      </div>
      <footer>
        <a href="#" class="footer-brand">MAISON AFRIQUE</a>
        <span>© 2026 MAISON AFRIQUE. CONCEPT PROJECT.</span>
        <a href="#hero">BACK TO TOP <i data-lucide="arrow-up" aria-hidden="true"></i></a>
      </footer>
    </section>
  </main>
`

// --------------------------------------------------
// THREE.JS — PROCEDURAL ARCHITECTURAL ENVIRONMENT
// --------------------------------------------------

createIcons({ icons: { ArrowUp, ArrowUpRight } })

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

// Keep at least ~40 degrees of horizontal view on portrait screens
const fitFov = () => {
  const aspect = window.innerWidth / window.innerHeight
  const horizontal = (2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(36) / 2) * aspect) * 180) / Math.PI
  camera.fov = horizontal >= 40 ? 36 : Math.min(80, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(20)) / aspect)))
  camera.updateProjectionMatrix()
}
fitFov()

camera.position.set(10, 8, 19)
camera.lookAt(0, 2, 0)

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: settings.antialias,
  alpha: false,
  powerPreference: 'high-performance',
})

renderer.setPixelRatio(pixelRatio())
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

// Landscape foundation (rear garden is built with the private wing)
box(34, 0.5, 30, materials.green, 0, -0.4, 0)

// --------------------------------------------------
// GROUND FLOOR — OPEN ARCHITECTURAL SHELL
// --------------------------------------------------

// Interior floor
box(10.4, 0.18, 22, materials.concrete, 0, 0, -8.15)

// Side walls
box(0.3, 4.1, 22, materials.stone, -5.15, 2.1, -8.15)
box(0.3, 4.1, 22, materials.stone, 5.15, 2.1, -8.15)

// Rear wall
// Rear wall — open at the centre for the private-wing corridor
box(4, 4.1, 0.3, materials.stone, -3.2, 2.1, -19.1)
box(4, 4.1, 0.3, materials.stone, 3.2, 2.1, -19.1)
box(2.4, 1, 0.3, materials.stone, 0, 3.6, -19.1)

// Front glazing — leaving the central entrance open
box(3.4, 3.7, 0.12, materials.glass, -3.45, 1.95, 2.85)
box(3.4, 3.7, 0.12, materials.glass, 3.45, 1.95, 2.85)

// --------------------------------------------------
// DOUBLE ENTRANCE DOORS
// --------------------------------------------------

const entranceDoors = {
  left: new THREE.Group(),
  right: new THREE.Group(),
}

entranceDoors.left.position.set(-1.45, 0, 2.92)
entranceDoors.right.position.set(1.45, 0, 2.92)

architecture.add(entranceDoors.left)
architecture.add(entranceDoors.right)

// Left door leaf
box(
  1.45, 3.2, 0.16,
  materials.wood,
  0.725, 1.6, 0,
  entranceDoors.left,
)

box(
  1.05, 2.35, 0.04,
  materials.glass,
  0.725, 1.65, 0.105,
  entranceDoors.left,
)

// Right door leaf
box(
  1.45, 3.2, 0.16,
  materials.wood,
  -0.725, 1.6, 0,
  entranceDoors.right,
)

box(
  1.05, 2.35, 0.04,
  materials.glass,
  -0.725, 1.65, 0.105,
  entranceDoors.right,
)

// Door handles
box(
  0.06, 0.3, 0.08,
  materials.darkStone,
  1.25, 1.6, 0.13,
  entranceDoors.left,
)

box(
  0.06, 0.3, 0.08,
  materials.darkStone,
  -1.25, 1.6, 0.13,
  entranceDoors.right,
)

// --------------------------------------------------
// GRAND LIVING ROOM — INTERIOR ENVIRONMENT
// --------------------------------------------------

const interiorMaterials = {
  rug: new THREE.MeshStandardMaterial({
    color: '#b9a58b',
    roughness: 1,
  }),
  upholstery: new THREE.MeshStandardMaterial({
    color: '#d5c9b7',
    roughness: 0.95,
  }),
  upholsteryDark: new THREE.MeshStandardMaterial({
    color: '#877665',
    roughness: 0.95,
  }),
  walnut: new THREE.MeshStandardMaterial({
    color: '#493326',
    roughness: 0.65,
  }),
  bronze: new THREE.MeshStandardMaterial({
    color: '#92734e',
    metalness: 0.7,
    roughness: 0.35,
  }),
  ceramic: new THREE.MeshStandardMaterial({
    color: '#8d8170',
    roughness: 0.8,
  }),
}

// Main living room rug
box(7.6, 0.06, 5.8, interiorMaterials.rug, 0, 0.15, -6.7)

// Sculptural low coffee table
box(2.5, 0.14, 1.35, interiorMaterials.walnut, 0, 0.68, -6.25)
box(0.16, 0.55, 0.16, interiorMaterials.bronze, -1.02, 0.36, -6.25)
box(0.16, 0.55, 0.16, interiorMaterials.bronze, 1.02, 0.36, -6.25)
box(0.16, 0.55, 0.16, interiorMaterials.bronze, -1.02, 0.36, -5.35)
box(0.16, 0.55, 0.16, interiorMaterials.bronze, 1.02, 0.36, -5.35)

// Main sofa — facing the entrance
box(5.5, 0.55, 1.05, interiorMaterials.upholstery, 0, 0.52, -8.35)
box(5.5, 1.05, 0.34, interiorMaterials.upholstery, 0, 1.18, -8.82)

// Sofa arms
box(0.38, 0.9, 1.05, interiorMaterials.upholsteryDark, -2.56, 0.85, -8.35)
box(0.38, 0.9, 1.05, interiorMaterials.upholsteryDark, 2.56, 0.85, -8.35)

// Sofa seat cushions
box(1.65, 0.13, 0.88, interiorMaterials.upholstery, -1.85, 0.86, -8.2)
box(1.65, 0.13, 0.88, interiorMaterials.upholstery, 0, 0.86, -8.2)
box(1.65, 0.13, 0.88, interiorMaterials.upholstery, 1.85, 0.86, -8.2)

// Decorative sofa cushions
box(0.65, 0.65, 0.22, interiorMaterials.upholsteryDark, -2.05, 1.25, -8.45)
box(0.65, 0.65, 0.22, interiorMaterials.rug, -0.85, 1.25, -8.45)
box(0.65, 0.65, 0.22, interiorMaterials.upholsteryDark, 1.25, 1.25, -8.45)

// Side tables
box(0.85, 0.12, 0.85, interiorMaterials.walnut, -3.65, 0.62, -7.95)
box(0.85, 0.12, 0.85, interiorMaterials.walnut, 3.65, 0.62, -7.95)

// Side table supports
box(0.12, 0.58, 0.12, interiorMaterials.bronze, -3.65, 0.32, -7.95)
box(0.12, 0.58, 0.12, interiorMaterials.bronze, 3.65, 0.32, -7.95)

// Accent lounge chairs
box(1.35, 0.5, 1.2, interiorMaterials.upholsteryDark, -3.45, 0.48, -5.15)
box(1.35, 0.85, 0.25, interiorMaterials.upholsteryDark, -3.45, 1.05, -5.68)

box(1.35, 0.5, 1.2, interiorMaterials.upholsteryDark, 3.45, 0.48, -5.15)
box(1.35, 0.85, 0.25, interiorMaterials.upholsteryDark, 3.45, 1.05, -5.68)

// Warm interior lighting
const livingRoomLight = new THREE.PointLight('#ffdbad', 2.2, 13)
livingRoomLight.position.set(0, 3.3, -6.2)
architecture.add(livingRoomLight)

const livingRoomFill = new THREE.PointLight('#f1dfc5', 1.2, 10)
livingRoomFill.position.set(-3.2, 2.8, -8)
architecture.add(livingRoomFill)

const livingRoomAccent = new THREE.PointLight('#e8c99e', 1.1, 10)
livingRoomAccent.position.set(3.2, 2.8, -8)
architecture.add(livingRoomAccent)
// --------------------------------------------------
// DINING AREA AND KITCHEN - TEMPORARY LAYOUT
// --------------------------------------------------

const diningMaterials = {
  table: new THREE.MeshStandardMaterial({ color: '#493326', roughness: 0.55 }),
  chair: new THREE.MeshStandardMaterial({ color: '#c8b9a4', roughness: 0.9 }),
  cabinet: new THREE.MeshStandardMaterial({ color: '#59402f', roughness: 0.7 }),
  marble: new THREE.MeshStandardMaterial({ color: '#ded8cc', roughness: 0.28 }),
  metal: new THREE.MeshStandardMaterial({ color: '#92734e', metalness: 0.65, roughness: 0.35 }),
}

// DINING AREA
// Large dining table
box(3.4, 0.16, 1.45, diningMaterials.table, 0, 0.88, -12.1)

// Dining table supports
box(0.16, 0.82, 0.16, diningMaterials.metal, -1.35, 0.43, -12.1)
box(0.16, 0.82, 0.16, diningMaterials.metal, 1.35, 0.43, -12.1)

// Dining chairs - six seats
for (const x of [-1.15, 0, 1.15]) {
  box(0.78, 0.16, 0.72, diningMaterials.chair, x, 0.48, -13.25)
  box(0.78, 0.85, 0.14, diningMaterials.chair, x, 0.92, -13.55)

  box(0.78, 0.16, 0.72, diningMaterials.chair, x, 0.48, -10.95)
  box(0.78, 0.85, 0.14, diningMaterials.chair, x, 0.92, -10.65)
}

// DINING LIGHT
const diningLight = new THREE.PointLight('#ffdbad', 1.8, 9)
diningLight.position.set(0, 3.1, -12.1)
architecture.add(diningLight)

// KITCHEN
// Rear cabinetry
for (const x of [-2.45, 2.45]) {
  box(2.5, 0.9, 0.65, diningMaterials.cabinet, x, 0.55, -18.15)
}

// Upper cabinets
for (const x of [-2.3, 2.3]) {
  box(2.2, 1.15, 0.42, diningMaterials.cabinet, x, 2.55, -18.3)
}

// Marble backsplash
for (const x of [-2.4, 2.4]) {
  box(2.4, 0.85, 0.08, diningMaterials.marble, x, 1.65, -18.48)
}

// Kitchen island
box(3.4, 0.92, 1.15, diningMaterials.cabinet, 0, 0.55, -16.1)

// Island marble countertop
box(3.65, 0.12, 1.35, diningMaterials.marble, 0, 1.08, -16.1)

// Kitchen pendant lighting
const kitchenLight = new THREE.PointLight('#ffe1bd', 2, 9)
kitchenLight.position.set(0, 3.2, -16.8)
architecture.add(kitchenLight)
// Upper architectural volume
box(7.5, 3, 5.2, materials.concrete, -1.2, 5.7, -0.4)

// Dramatic floating roof slabs
box(13, 0.35, 7.5, materials.darkStone, 0, 4.35, 0)
box(9, 0.3, 6.4, materials.darkStone, -1.2, 7.3, -0.4)

// Ground-floor glazing is defined in the architectural shell above.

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

// Private bedroom wing, terrace, pool and garden
buildPrivateWing(architecture, materials)

// Lighting
scene.add(new THREE.AmbientLight('#e5d9c5', 1.3))

const sunlight = new THREE.DirectionalLight('#ffe1b5', 3)
sunlight.position.set(-8, 15, 10)
sunlight.castShadow = true
sunlight.shadow.mapSize.set(settings.shadowMapSize, settings.shadowMapSize)
scene.add(sunlight)

const fillLight = new THREE.DirectionalLight('#d4e0df', 1)
fillLight.position.set(8, 8, -8)
scene.add(fillLight)

// --------------------------------------------------
// CINEMATIC WALKTHROUGH — SCROLL CONTROLLED CAMERA
// --------------------------------------------------

camera.position.set(8, 5.5, 15)

const cameraTarget = new THREE.Vector3(0, 2.5, 0)

const walkthrough = gsap.timeline({
  scrollTrigger: {
    trigger: '#hero',
    start: 'top top',
    end: settings.scrollLength,
    pin: true,
    scrub: 1,
    anticipatePin: 1,
    invalidateOnRefresh: true,
  },
})

// Stage 1 — Exterior arrival
walkthrough.to(camera.position, {
  x: 2.5,
  y: 3.2,
  z: 8.5,
  duration: 0.34,
  ease: 'none',
}, 0)

walkthrough.to(cameraTarget, {
  x: 0,
  y: 2,
  z: 0,
  duration: 0.34,
  ease: 'none',
}, 0)

// Stage 2 — Approach the entrance
walkthrough.to(camera.position, {
  x: 0,
  y: 1.7,
  z: 3.6,
  duration: 0.28,
  ease: 'none',
}, 0.34)

walkthrough.to(cameraTarget, {
  x: 0,
  y: 1.7,
  z: -2,
  duration: 0.28,
  ease: 'none',
}, 0.34)

// Stage 3 — Open the entrance doors
walkthrough.to(entranceDoors.left.rotation, {
  y: Math.PI / 2,
  duration: 0.16,
  ease: 'power2.inOut',
}, 0.43)

walkthrough.to(entranceDoors.right.rotation, {
  y: -Math.PI / 2,
  duration: 0.16,
  ease: 'power2.inOut',
}, 0.43)

// Stage 4 — Cross the threshold into the residence
walkthrough.to(camera.position, {
  x: 0,
  y: 1.65,
  z: -1.6,
  duration: 0.38,
  ease: 'none',
}, 0.62)

walkthrough.to(cameraTarget, {
  x: 0,
  y: 1.65,
  z: -6,
  duration: 0.66,
  ease: 'none',
}, 0.34)

// Stage 5 — Enter the grand living room
walkthrough.to(camera.position, {
  x: 0,
  y: 1.65,
  z: -4.2,
  duration: 0.4,
  ease: 'none',
}, 1)

walkthrough.to(cameraTarget, {
  x: 0,
  y: 1.65,
  z: -8,
  duration: 0.4,
  ease: 'none',
}, 1)

// Stage 6 — Glide into the dining room
walkthrough.to(camera.position, {
  x: 3.6,
  y: 1.65,
  z: -8.8,
  duration: 0.4,
  ease: 'none',
}, 1.4)

walkthrough.to(cameraTarget, {
  x: 0,
  y: 1.3,
  z: -13,
  duration: 0.4,
  ease: 'none',
}, 1.4)

// Stage 7 — Pass beside the table towards the kitchen island
walkthrough.to(camera.position, {
  x: 2.7,
  y: 1.65,
  z: -11.8,
  duration: 0.5,
  ease: 'none',
}, 1.8)

walkthrough.to(cameraTarget, {
  x: -0.4,
  y: 1.3,
  z: -17.6,
  duration: 0.5,
  ease: 'none',
}, 1.8)

// Stages 8–18 — Kitchen, private wing, terrace and pool reveal.
// Each step keeps clear of walls and furniture; the path is checked in dev via window.__maison.
const journey: { at: number; duration: number; pos: [number, number, number]; look: [number, number, number] }[] = [
  // Round the kitchen island to the corridor opening
  { at: 2.3, duration: 0.4, pos: [2.7, 1.65, -17.3], look: [0.4, 1.5, -19.5] },
  { at: 2.7, duration: 0.3, pos: [0, 1.65, -17.3], look: [0, 1.5, -24] },
  // Private corridor
  { at: 3.0, duration: 0.6, pos: [0, 1.65, -24.6], look: [0, 1.5, -28] },
  // Master bedroom — the bed, then the wardrobe door
  { at: 3.6, duration: 0.4, pos: [-0.5, 1.65, -26.4], look: [4.5, 1.1, -29.5] },
  { at: 4.0, duration: 0.4, pos: [-4.8, 1.65, -27.2], look: [-9, 1.5, -27.2] },
  // Walk-in wardrobe
  { at: 4.4, duration: 0.3, pos: [-8, 1.65, -27.4], look: [-8.75, 1.5, -30.5] },
  // Ensuite
  { at: 4.7, duration: 0.4, pos: [-8.75, 1.65, -31.2], look: [-8.5, 1.3, -34] },
  { at: 5.1, duration: 0.4, pos: [-5.2, 1.65, -32.5], look: [0, 1.6, -37] },
  // Back through the bedroom and out to the terrace
  { at: 5.5, duration: 0.5, pos: [0, 1.65, -33], look: [0, 1.6, -41] },
  { at: 6.0, duration: 0.5, pos: [0, 1.65, -38.5], look: [0, 1.2, -46] },
  // Pool and garden reveal
  { at: 6.5, duration: 0.7, pos: [0, 2.6, -40.3], look: [0, 1.5, -58] },
]

for (const step of journey) {
  walkthrough.to(camera.position, {
    x: step.pos[0], y: step.pos[1], z: step.pos[2],
    duration: step.duration, ease: 'none',
  }, step.at)
  walkthrough.to(cameraTarget, {
    x: step.look[0], y: step.look[1], z: step.look[2],
    duration: step.duration, ease: 'none',
  }, step.at)
}

// Room captions fade in and out along the journey
const roomWindows: Record<string, [number, number | null]> = {
  living: [1.02, 1.38],
  dining: [1.46, 1.78],
  kitchen: [1.9, 2.3],
  corridor: [3.0, 3.5],
  bedroom: [3.65, 4.3],
  wardrobe: [4.45, 4.65],
  ensuite: [4.95, 5.4],
  terrace: [5.95, 6.4],
  garden: [6.6, null],
}

for (const [room, [start, end]] of Object.entries(roomWindows)) {
  const selector = `.room-caption[data-room="${room}"]`
  walkthrough.fromTo(selector, { opacity: 0, y: 16 }, {
    opacity: 1, y: 0, duration: 0.08, ease: 'none',
  }, start)
  if (end !== null) {
    walkthrough.to(selector, {
      opacity: 0, y: -10, duration: 0.08, ease: 'none',
    }, end)
  }
}

// Fade the introductory typography as the journey begins
walkthrough.to('.hero-content, .hero-topline, .hero-bottom', {
  opacity: 0,
  duration: 0.18,
  stagger: 0,
}, 0.12)

// --------------------------------------------------
// THREE.JS RENDER LOOP
// --------------------------------------------------

if (import.meta.env.DEV) {
  Object.assign(window, { __maison: { camera, cameraTarget, walkthrough, architecture, materials } })
}

const cullLights = createLightCuller(scene)
let animationFrame = 0

function animate() {
  animationFrame = requestAnimationFrame(animate)

  cullLights(camera)
  camera.lookAt(cameraTarget)
  renderer.render(scene, camera)
}

animate()

// Stop rendering while the tab is hidden
document.addEventListener('visibilitychange', () => {
  cancelAnimationFrame(animationFrame)
  if (!document.hidden) animate()
})

// Responsive renderer
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  fitFov()

  renderer.setPixelRatio(pixelRatio())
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

// Cinematic frame sequences load lazily, only when present
const heroSection = document.querySelector<HTMLElement>('#hero')
if (heroSection) {
  import('./sequence').then(({ initSequences }) => initSequences(heroSection))
}

// Cleanup support for page unload
window.addEventListener('pagehide', () => {
  cancelAnimationFrame(animationFrame)
  renderer.dispose()
})
