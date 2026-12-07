import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { pixelRatio, settings } from './quality'

gsap.registerPlugin(ScrollTrigger)

export type JourneyKind = 'residences' | 'developments' | 'about' | 'private-viewing' | 'residence'

const stone = new THREE.MeshStandardMaterial({ color: '#c9b99f', roughness: 0.78 })
const paleStone = new THREE.MeshStandardMaterial({ color: '#e1d8c9', roughness: 0.82 })
const darkStone = new THREE.MeshStandardMaterial({ color: '#393832', roughness: 0.86 })
const bronze = new THREE.MeshStandardMaterial({ color: '#a48659', metalness: 0.68, roughness: 0.34 })
const glass = new THREE.MeshPhysicalMaterial({ color: '#78908e', metalness: 0.18, roughness: 0.12, transparent: true, opacity: 0.62 })
const green = new THREE.MeshStandardMaterial({ color: '#455642', roughness: 1 })
const water = new THREE.MeshPhysicalMaterial({ color: '#718b86', metalness: 0.3, roughness: 0.18, transparent: true, opacity: 0.82 })

function block(parent: THREE.Group, w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number, role = '') {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material)
  mesh.position.set(x, y, z)
  if (role) mesh.userData.motionRole = role
  mesh.castShadow = true
  mesh.receiveShadow = true
  parent.add(mesh)
  return mesh
}

function makeVilla(parent: THREE.Group, x: number, z: number, scale = 1, variant = 0) {
  const house = new THREE.Group()
  house.position.set(x, 0, z)
  house.scale.setScalar(scale)
  parent.add(house)
  block(house, 5.4, 2.7, 4.1, variant === 1 ? paleStone : stone, 0, 1.35, 0)
  block(house, 6.2, 0.24, 4.8, darkStone, 0, 2.82, 0)
  block(house, 3.7, 2.25, 0.12, glass, 0, 1.35, 2.08)
  for (let i = 0; i < 7; i++) block(house, 0.09, 2.55, 0.16, bronze, -1.45 + i * 0.48, 1.35, 2.18)
  block(house, 2.2, 0.16, 1.3, paleStone, 0, 0.95, 2.9)
  block(house, 5.7, 0.16, 1.9, variant === 2 ? water : paleStone, 0, 0.08, 3.55)

  // Layered facade: recessed entry, vertical timber fins and a floating roof canopy.
  block(house, 1.05, 2.15, 0.14, darkStone, -2.12, 1.18, 2.13)
  block(house, 0.92, 2.05, 0.1, bronze, -2.12, 1.2, 2.22)
  block(house, 6.8, 0.12, 2.1, paleStone, 0, 2.98, 0.25)
  for (let i = 0; i < 9; i++) {
    block(house, 0.055, 2.5, 0.11, bronze, -2.55 + i * 0.64, 1.35, 2.28)
  }
  // Deep reveals and clerestory glazing give the massing more architectural depth.
  block(house, 4.4, 0.12, 0.16, bronze, 0, 2.42, 2.16)
  block(house, 4.4, 0.12, 0.16, bronze, 0, 0.28, 2.16)
  for (const x of [-2.8, 2.8]) {
    block(house, 0.16, 2.75, 0.2, paleStone, x, 1.38, 2.18)
    block(house, 0.18, 2.9, 0.18, bronze, x, 1.45, -1.9)
  }
  block(house, 3.2, 0.12, 2.2, paleStone, 0, 0.04, 4.55)
  return house
}

function makeTree(parent: THREE.Group, x: number, z: number, scale = 1) {
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.4, 7), bronze)
  trunk.position.set(x, 0.7 * scale, z)
  trunk.scale.setScalar(scale)
  parent.add(trunk)
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.9, 9, 7), green)
  crown.position.set(x, 1.9 * scale, z)
  crown.scale.set(1, 1.25, 1)
  crown.scale.multiplyScalar(scale)
  parent.add(crown)
}

function buildScene(kind: JourneyKind, scene: THREE.Scene, residenceSlug = '') {
  const world = new THREE.Group()
  scene.add(world)
  const ground = block(world, 70, 0.3, 70, darkStone, 0, -0.28, 0)
  ground.receiveShadow = true

  if (kind === 'residences' || kind === 'residence') {
    block(world, 70, 0.12, 70, green, 0, -0.08, 0)
    if (kind === 'residences') {
      makeVilla(world, -8, -2, 1.12, 0)
      makeVilla(world, 0, -12, 0.92, 1)
      makeVilla(world, 8, -22, 1.18, 2)
      for (const [x, z] of [[-13, 3], [-3, 5], [9, 2], [13, -13], [-12, -18], [5, -30], [-7, -30]] as number[][]) makeTree(world, x, z, 1.1)
      block(world, 6, 0.12, 4, water, -8, 0.04, 1)
      block(world, 5, 0.12, 4, water, 0, 0.04, -9)
      block(world, 7, 0.12, 4, water, 8, 0.04, -19)
    } else if (residenceSlug === 'villa-atlas') {
      block(world, 13, 3.2, 0.35, stone, 0, 1.6, -8)
      block(world, 13, 3.2, 0.35, stone, 0, 1.6, 7)
      block(world, 0.35, 3.2, 15, stone, -6.3, 1.6, -0.5)
      block(world, 0.35, 3.2, 15, stone, 6.3, 1.6, -0.5)
      block(world, 4.2, 0.12, 8, water, 0, 0.08, -0.5)
      for (const x of [-4.5, 4.5]) for (const z of [-5, 5]) block(world, 0.32, 3, 0.32, bronze, x, 1.5, z)
      for (const [x, z] of [[-10, -8], [10, -8], [-10, 8], [10, 8]] as number[][]) makeTree(world, x, z, 1.4)
    } else if (residenceSlug === 'maison-banana-island') {
      block(world, 70, 0.12, 70, water, 0, -0.12, 0)
      makeVilla(world, 0, -3, 1.25, 2)
      block(world, 4, 0.2, 18, paleStone, 0, 0.05, 12)
      block(world, 1.2, 0.2, 15, bronze, 0, 0.2, 18)
      for (const x of [-9, 9]) block(world, 0.35, 4.2, 0.35, bronze, x, 2.1, -2)
    } else if (residenceSlug === 'karen-garden-house') {
      block(world, 11, 1.7, 4.2, stone, 0, 0.85, -4)
      block(world, 12, 0.28, 5, darkStone, 0, 1.85, -4)
      block(world, 8, 1.5, 0.12, glass, 0, 0.8, -1.85)
      for (const [x, z] of [[-12, -8], [-9, 4], [10, -7], [13, 4], [-5, 10], [6, 10], [0, -14]] as number[][]) makeTree(world, x, z, 1.5)
      block(world, 3, 0.12, 6, water, 0, 0.03, 3)
    } else if (residenceSlug === 'zanzibar-shore-residence') {
      block(world, 70, 0.12, 70, water, 0, -0.12, 0)
      block(world, 13, 0.2, 7, paleStone, 0, 0.08, -2)
      for (const x of [-4.5, 0, 4.5]) {
        block(world, 0.25, 4.5, 0.25, bronze, x, 2.25, -4)
        block(world, 0.25, 4.5, 0.25, bronze, x, 2.25, 1)
      }
      block(world, 14, 0.28, 7, darkStone, 0, 4.5, -1.5)
      block(world, 12, 0.1, 3, water, 0, 0.04, 5)
      for (const x of [-10, 10]) makeTree(world, x, -3, 1.7)
    } else {
      makeVilla(world, 0, -5, 1.25, 0)
      block(world, 8, 0.12, 5, water, 0, 0.04, 1)
      for (const [x, z] of [[-10, -2], [-10, 7], [10, -2], [10, 7], [-7, -12], [8, -12]] as number[][]) makeTree(world, x, z, 1.15)
    }
  } else if (kind === 'developments') {
    block(world, 70, 0.12, 70, green, 0, -0.08, 0)
    // Aerial masterplan: a central arrival boulevard, planted plots and a waterside edge.
    block(world, 5.2, 0.08, 52, paleStone, -2, 0.04, -8)
    block(world, 0.22, 0.1, 52, bronze, -4.5, 0.1, -8)
    block(world, 0.22, 0.1, 52, bronze, 0.5, 0.1, -8)
    for (let i = 0; i < 8; i++) {
      const z = 8 - i * 5.2
      const x = -15 + (i % 2) * 17
      block(world, 7.4, 0.08, 4.2, i % 2 ? stone : paleStone, x, 0.02, z)
      makeVilla(world, x, z - 0.5, 0.48 + (i % 3) * 0.08, i % 3)
      for (const dx of [-4.5, 4.5]) {
        makeTree(world, x + dx, z - 2.1, 0.9)
        makeTree(world, x + dx, z + 2.1, 0.9)
      }
      block(world, 2.2, 0.06, 1.1, green, x, 0.12, z + 3.2)
    }
    // Landscaped commons, a pavilion and a long reflecting-water feature.
    block(world, 8, 0.12, 13, green, 8, 0.02, -9)
    block(world, 4.5, 0.18, 3.8, darkStone, 8, 0.22, -9)
    for (const x of [6, 10]) block(world, 0.16, 2.7, 0.16, bronze, x, 1.5, -9)
    block(world, 3, 0.08, 46, water, 19, 0.04, -7)
    for (let i = 0; i < 7; i++) {
      block(world, 0.6, 0.08, 2.4, paleStone, 14.5, 0.08, -25 + i * 5.8)
    }
  } else if (kind === 'about') {
    // A sculptural sequence of African-inspired material forms and monumental arches.
    const heights = [5, 8, 6.2, 9.5, 5.8]
    heights.forEach((height, i) => {
      const x = (i - 2) * 4.4
      block(world, 1.35, height, 1.35, i % 2 ? paleStone : stone, x, height / 2, -5 - i * 1.2)
      block(world, 1.6, 0.16, 1.6, bronze, x, height + 0.12, -5 - i * 1.2)
      block(world, 1.5, 0.12, 1.5, darkStone, x, 0.08, -5 - i * 1.2)
    })
    const ring = new THREE.Mesh(new THREE.TorusGeometry(5.5, 0.08, 12, 80), bronze)
    ring.rotation.x = Math.PI / 2
    ring.position.set(0, 4, -13)
    world.add(ring)
    const arch = new THREE.Mesh(new THREE.TorusGeometry(4.1, 0.22, 14, 80, Math.PI), paleStone)
    arch.rotation.z = Math.PI
    arch.position.set(0, 3.2, -17)
    world.add(arch)
    block(world, 22, 0.18, 1.3, paleStone, 0, 0.1, 2)
    for (let i = 0; i < 6; i++) {
      const slab = block(world, 2.1, 0.22, 2.1, [stone, paleStone, darkStone, bronze, glass, green][i], -8.5 + i * 3.4, 0.45, 5)
      slab.rotation.y = i * 0.12
      block(world, 2.1, 0.06, 2.1, bronze, -8.5 + i * 3.4, 0.59, 5)
    }
    // Fine vertical fins evoke carved screens and the rhythm of a shaded veranda.
    for (let i = 0; i < 17; i++) block(world, 0.08, 4.8, 0.12, bronze, -8 + i, 2.4, -20)
  } else {
    // Private arrival: a long colonnaded gallery leading to a quiet reception salon.
    block(world, 11, 0.16, 34, paleStone, 0, 0.02, -9)
    for (let i = 0; i < 7; i++) {
      const z = 5 - i * 4.5
      block(world, 0.42, 5.2, 0.42, stone, -5, 2.6, z)
      block(world, 0.42, 5.2, 0.42, stone, 5, 2.6, z)
      block(world, 10.8, 0.24, 1.1, darkStone, 0, 5.2, z)
      const light = new THREE.PointLight('#f2d7a8', 1.6, 8)
      light.position.set(0, 4.5, z - 1.5)
      world.add(light)
    }
    // A pair of hinged bronze doors gives this page an arrival sequence, not a fly-through.
    for (const side of [-1, 1]) {
      const hinge = new THREE.Group()
      hinge.position.set(side * 3.4, 0, -23)
      hinge.userData.motionRole = 'entry-door'
      const panel = new THREE.Mesh(new THREE.BoxGeometry(3.35, 3.8, 0.3), bronze)
      panel.position.set(-side * 1.675, 1.9, 0)
      panel.castShadow = true
      hinge.add(panel)
      world.add(hinge)
    }
    block(world, 5.8, 3.1, 0.12, glass, 0, 1.7, -22.78)
    block(world, 13, 0.2, 9, darkStone, 0, 0.08, -30)
    block(world, 5.5, 0.7, 1.5, paleStone, 0, 0.55, -31)
    block(world, 0.18, 2.2, 0.18, bronze, -2.1, 1.3, -31.3)
    block(world, 0.18, 2.2, 0.18, bronze, 2.1, 1.3, -31.3)
  }
  return world
}

export function mountJourney(kind: JourneyKind, residenceSlug = '') {
  const host = document.querySelector<HTMLElement>('[data-journey-host]')
  const canvas = host?.querySelector<HTMLCanvasElement>('canvas')
  if (!host || !canvas) return

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(kind === 'about' ? '#292822' : '#77766d')
  scene.fog = new THREE.Fog(scene.background, 24, 72)
  const camera = new THREE.PerspectiveCamera(38, host.clientWidth / Math.max(1, host.clientHeight), 0.1, 120)
  camera.position.set(13, 9, 24)
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: settings.antialias, alpha: false, powerPreference: 'low-power' })
  renderer.setPixelRatio(pixelRatio())
  renderer.setSize(host.clientWidth, host.clientHeight)
  renderer.shadowMap.enabled = settings.antialias
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.12

  const world = buildScene(kind, scene, residenceSlug)
  scene.add(new THREE.HemisphereLight('#e8dfce', '#33342d', 2))
  const sun = new THREE.DirectionalLight('#ffe2bd', 3)
  sun.position.set(-12, 20, 12)
  sun.castShadow = settings.antialias
  sun.shadow.mapSize.set(settings.shadowMapSize, settings.shadowMapSize)
  scene.add(sun)
  const fill = new THREE.DirectionalLight('#d0d9d2', 1.1)
  fill.position.set(12, 8, -16)
  scene.add(fill)

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let active = true
  const render = () => {
    if (!active) return
    requestAnimationFrame(render)
    camera.lookAt(look)
    renderer.render(scene, camera)
  }

  // Each destination has its own motion grammar. The scene is not a shared camera
  // tween: it is a collection glide, an aerial masterplan reveal, a kinetic sculpture,
  // or a deliberate architectural arrival depending on the page.
  const start = kind === 'developments'
    ? { x: 0, y: 29, z: 17, tx: 0, ty: 0, tz: -8 }
    : kind === 'about'
      ? { x: 13, y: 6.5, z: 13, tx: 0, ty: 3, tz: -12 }
      : kind === 'private-viewing'
        ? { x: 0, y: 3.4, z: 16, tx: 0, ty: 2.1, tz: -12 }
        : { x: -15, y: 5.8, z: 13, tx: -7, ty: 1.4, tz: -8 }

  camera.position.set(start.x, start.y, start.z)
  const look = new THREE.Vector3(start.tx, start.ty, start.tz)
  render()

  if (!reduced) {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: host,
        start: 'top top',
        end: kind === 'about' ? '+=190%' : kind === 'private-viewing' ? '+=210%' : '+=230%',
        pin: true,
        scrub: kind === 'developments' ? 1.35 : 0.85,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    if (kind === 'residences' || kind === 'residence') {
      // Lateral dolly: glide across the collection with foreground/background parallax.
      const destination = kind === 'residences'
        ? { x: 14, y: 4.8, z: -27, tx: 8, ty: 1.2, tz: -21 }
        : { x: 8, y: 4.8, z: -18, tx: 0, ty: 1.3, tz: -5 }
      timeline.to(camera.position, { x: destination.x, y: destination.y, z: destination.z, ease: 'none' }, 0)
      timeline.to(look, { x: destination.tx, y: destination.ty, z: destination.tz, ease: 'none' }, 0)
      timeline.to(world.position, { x: kind === 'residences' ? -2.2 : -0.8, ease: 'none' }, 0)
      timeline.to(world.rotation, { y: kind === 'residences' ? -0.08 : 0.05, ease: 'none' }, 0)
    } else if (kind === 'developments') {
      // Masterplan reveal: begin as a near-plan view, descend and orbit into perspective.
      timeline.to(camera.position, { x: 21, y: 13, z: 25, ease: 'none' }, 0)
      timeline.to(look, { x: 1.5, y: 0.4, z: -10, ease: 'none' }, 0)
      timeline.to(world.rotation, { y: -0.32, ease: 'none' }, 0)
      timeline.fromTo(world.scale, { x: 0.94, z: 0.94 }, { x: 1, z: 1, ease: 'none' }, 0)
    } else if (kind === 'about') {
      // Kinetic material study: the camera holds its ground while the sculpture turns
      // and individual forms rise into place at different beats.
      timeline.to(world.rotation, { y: Math.PI * 0.42, ease: 'none' }, 0)
      world.children.forEach((object, index) => {
        if (index === 0 || object.position.y < 0.25) return
        const finalY = object.scale.y
        timeline.fromTo(object.scale, { y: 0.015 }, { y: finalY, ease: 'power2.out', duration: 0.42 }, Math.min(0.58, index * 0.035))
      })
      timeline.to(camera.position, { x: -9, y: 5.2, z: 11, ease: 'none' }, 0)
      timeline.to(look, { x: 0, y: 3.1, z: -14, ease: 'none' }, 0)
    } else {
      // Private viewing: an intimate approach; doors open first, then the camera
      // advances into the reception space as the architectural lights come alive.
      const doors = world.children.filter((object) => object.userData.motionRole === 'entry-door')
      doors.forEach((door, index) => {
        timeline.to(door.rotation, { y: index === 0 ? -Math.PI * 0.48 : Math.PI * 0.48, duration: 0.55, ease: 'power1.inOut' }, 0.28)
      })
      const lights: THREE.PointLight[] = []
      world.traverse((object) => { if (object instanceof THREE.PointLight) lights.push(object) })
      lights.forEach((light, index) => timeline.fromTo(light, { intensity: 0 }, { intensity: 1.6, ease: 'power1.out', duration: 0.2 }, 0.62 + index * 0.04))
      timeline.to(camera.position, { x: 0, y: 2.8, z: -28, duration: 0.7, ease: 'power1.inOut' }, 0.9)
      timeline.to(look, { x: 0, y: 2, z: -36, duration: 0.7, ease: 'power1.inOut' }, 0.9)
    }
    ScrollTrigger.refresh()
  }

  const resize = () => {
    const width = host.clientWidth
    const height = host.clientHeight
    camera.aspect = width / Math.max(1, height)
    camera.updateProjectionMatrix()
    renderer.setSize(width, height)
  }
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', () => { active = !document.hidden; if (active) render() })
  host.classList.add('journey-ready')
}
