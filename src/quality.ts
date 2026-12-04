import * as THREE from 'three'

export type Tier = 'low' | 'high'

const coarse = window.matchMedia('(pointer: coarse)').matches
const smallScreen = Math.min(window.innerWidth, window.innerHeight) < 700
const lowMemory = ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4
const fewCores = (navigator.hardwareConcurrency ?? 8) <= 4

export const tier: Tier = coarse || smallScreen || lowMemory || fewCores ? 'low' : 'high'

export const settings = {
  maxPixelRatio: tier === 'low' ? 1.25 : 1.75,
  antialias: tier === 'high',
  shadowMapSize: tier === 'low' ? 512 : 1024,
  activeLights: tier === 'low' ? 4 : 8,
  scrollLength: tier === 'low' ? '+=750%' : '+=1100%',
}

export const pixelRatio = () => Math.min(window.devicePixelRatio, settings.maxPixelRatio)

// Only the nearest lights stay lit. Intensity is zeroed rather than toggling
// visibility, so the light count (and compiled shaders) never changes.
export function createLightCuller(scene: THREE.Scene) {
  const lights: { light: THREE.PointLight; base: number }[] = []
  const world = new THREE.Vector3()

  scene.updateMatrixWorld(true)
  scene.traverse((o) => {
    if ((o as THREE.PointLight).isPointLight) {
      const light = o as THREE.PointLight
      lights.push({ light, base: light.intensity })
    }
  })

  return (camera: THREE.Camera) => {
    const ranked = lights
      .map((entry) => ({ entry, d: entry.light.getWorldPosition(world).distanceToSquared(camera.position) }))
      .sort((a, b) => a.d - b.d)

    ranked.forEach(({ entry }, i) => {
      entry.light.intensity = i < settings.activeLights ? entry.base : 0
    })
  }
}
