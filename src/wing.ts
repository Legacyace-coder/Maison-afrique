import * as THREE from 'three'

type BaseMaterials = Record<
  'stone' | 'darkStone' | 'concrete' | 'glass' | 'wood' | 'water' | 'green',
  THREE.Material
>

// Private bedroom wing and outdoor continuation.
// Layout (z runs away from the entrance, all values in metres):
//   corridor      x ±1.2   z -19.25 → -25
//   master suite  x ±6     z -25    → -34
//   wardrobe      x -11.3  → -6      z -25   → -29.5 (west of the bedroom)
//   ensuite       x -11.3  → -6      z -29.5 → -34
//   terrace       x ±9     z -34    → -41
//   pool          x ±5.4   z -41    → -52
//   pavilion      x ±4     z -60    → -68
export function buildPrivateWing(architecture: THREE.Group, base: BaseMaterials) {
  const std = (color: string, roughness = 0.8, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness })
  const glow = (color: string) => new THREE.MeshBasicMaterial({ color })

  const m = {
    plaster: std('#d9cdb8', 0.9),
    oak: std('#8a6a48', 0.55),
    deck: std('#7d5e40', 0.75),
    marble: std('#e4ded2', 0.25),
    marbleDark: std('#8f8a80', 0.3),
    walnut: std('#493326', 0.65),
    linen: std('#e8dfd0', 0.95),
    upholstery: std('#d5c9b7', 0.95),
    upholsteryDark: std('#877665', 0.95),
    rug: std('#cdbfa8', 1),
    bronze: std('#92734e', 0.35, 0.7),
    mirror: std('#b8c4c4', 0.05, 1),
    sheer: new THREE.MeshStandardMaterial({
      color: '#f1eadd', roughness: 1, transparent: true, opacity: 0.55,
    }),
    poolLining: std('#7fb3b0', 0.4),
    lawn: std('#3d5a3c', 1),
    stone: base.stone,
    darkStone: base.darkStone,
    concrete: base.concrete,
    wood: base.wood,
    glass: base.glass,
    water: base.water,
    green: base.green,
    warm: glow('#ffd9a0'),
    ember: glow('#ff8a3c'),
  }

  const bx = (
    x0: number, x1: number, y0: number, y1: number, z0: number, z1: number,
    material: THREE.Material,
  ) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0),
      material,
    )
    mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
    mesh.castShadow = material !== m.warm && material !== m.ember
    mesh.receiveShadow = true
    architecture.add(mesh)
    return mesh
  }

  const light = (color: string, intensity: number, distance: number, x: number, y: number, z: number) => {
    const l = new THREE.PointLight(color, intensity, distance)
    l.position.set(x, y, z)
    architecture.add(l)
  }

  // ------------------------------------------------
  // CONNECTING CORRIDOR — opens off the kitchen's rear wall
  // ------------------------------------------------
  bx(-1.5, 1.5, -0.09, 0.09, -25.15, -19.25, m.darkStone)
  bx(-1.5, -1.2, 0, 3.3, -25.15, -19.25, m.plaster)
  bx(1.2, 1.5, 0, 3.3, -25.15, -19.25, m.plaster)
  bx(-1.5, 1.5, 3.1, 3.3, -25.15, -19.25, m.plaster)
  bx(-0.5, 0.5, 0.09, 0.11, -25, -19.3, m.rug)

  for (const z of [-20.6, -22.2, -23.8]) {
    bx(-1.2, -1.14, 1.7, 2.3, z - 0.15, z + 0.15, m.warm)
    bx(1.14, 1.2, 1.7, 2.3, z - 0.15, z + 0.15, m.warm)
  }
  // Gallery panels
  bx(-1.2, -1.17, 0.9, 2.5, -22.6, -21.4, m.walnut)
  bx(1.17, 1.2, 0.9, 2.5, -23.6, -22.4, m.walnut)
  light('#ffdfb8', 1.5, 7, 0, 2.8, -21.6)

  // ------------------------------------------------
  // MASTER BEDROOM
  // ------------------------------------------------
  bx(-6.15, 6.15, -0.09, 0.09, -34.15, -24.85, m.oak)
  bx(-11.45, 6.15, 4.1, 4.3, -34.15, -24.85, m.plaster)

  // Front wall with corridor opening
  bx(-6.15, -1.2, 0, 4.1, -25.15, -24.85, m.stone)
  bx(1.2, 6.15, 0, 4.1, -25.15, -24.85, m.stone)
  bx(-1.2, 1.2, 3.3, 4.1, -25.15, -24.85, m.stone)
  // East wall
  bx(5.85, 6.15, 0, 4.1, -34.15, -24.85, m.stone)
  // West wall — doors to the wardrobe (z -28.1…-26.3) and ensuite (z -33.4…-31.6)
  bx(-6.15, -5.85, 0, 4.1, -26.3, -24.85, m.stone)
  bx(-6.15, -5.85, 0, 4.1, -31.6, -28.1, m.stone)
  bx(-6.15, -5.85, 0, 4.1, -34.15, -33.4, m.stone)
  bx(-6.15, -5.85, 2.7, 4.1, -28.1, -26.3, m.stone)
  bx(-6.15, -5.85, 2.7, 4.1, -33.4, -31.6, m.stone)
  // Rear glazing with a central sliding opening onto the terrace
  bx(-6.15, -1.5, 0.1, 3.9, -34.05, -33.95, m.glass)
  bx(1.5, 6.15, 0.1, 3.9, -34.05, -33.95, m.glass)
  bx(-1.5, 1.5, 3.0, 4.1, -34.15, -33.85, m.stone)
  for (const x of [-6, -4.5, -3, -1.5, 1.5, 3, 4.5, 6]) {
    bx(x - 0.06, x + 0.06, 0, 4.1, -34.15, -33.85, m.darkStone)
  }
  // Sheer curtains
  bx(-5.8, -1.8, 0, 3.0, -33.75, -33.7, m.sheer)
  bx(1.8, 5.8, 0, 3.0, -33.75, -33.7, m.sheer)

  // Timber fins above the headboard
  for (let z = -33.5; z <= -25.5; z += 0.4) {
    bx(5.6, 5.85, 1.7, 3.8, z - 0.05, z + 0.05, m.wood)
  }

  // Bed, head against the east wall
  bx(3.2, 5.9, 0.09, 0.4, -30.8, -28.2, m.walnut)
  bx(3.25, 5.85, 0.4, 0.75, -30.75, -28.25, m.upholstery)
  bx(3.25, 4.8, 0.75, 0.82, -30.75, -28.25, m.linen)
  bx(5.55, 5.85, 0.09, 1.7, -31.2, -27.8, m.upholsteryDark)
  for (const z of [-30.4, -29.4, -28.6]) {
    bx(5.05, 5.5, 0.75, 1.05, z - 0.3, z + 0.3, m.linen)
  }
  bx(2.5, 3.0, 0.09, 0.5, -30.3, -28.7, m.upholsteryDark)
  for (const z of [-31.7, -27.5]) {
    bx(5.3, 5.85, 0.09, 0.55, z - 0.25, z + 0.25, m.walnut)
    bx(5.55, 5.7, 0.55, 0.95, z - 0.08, z + 0.08, m.warm)
  }
  bx(1.4, 6.0, 0.09, 0.11, -31.8, -27.2, m.rug)

  // Lounge corner
  for (const z of [-28.7, -30.8]) {
    bx(-4.6, -3.8, 0.09, 0.45, z - 0.4, z + 0.4, m.upholstery)
    bx(-4.7, -4.5, 0.45, 1.0, z - 0.4, z + 0.4, m.upholstery)
  }
  bx(-3.5, -2.6, 0.09, 0.42, -30.2, -29.3, m.walnut)
  bx(-4.6, -1.6, 0.09, 0.11, -31.8, -27.6, m.rug)

  light('#ffdbad', 1.8, 10, 3.6, 2.7, -29.5)
  light('#f1dfc5', 1.4, 10, -3, 3, -28.5)

  // ------------------------------------------------
  // WALK-IN WARDROBE
  // ------------------------------------------------
  bx(-11.45, -6.15, -0.09, 0.09, -29.65, -24.85, m.oak)
  bx(-11.45, -11.15, 0, 4.1, -34.15, -24.85, m.stone)
  bx(-11.45, -6.15, 0, 4.1, -25.15, -24.85, m.stone)
  // Divider wall with an opening into the ensuite
  bx(-11.45, -9.65, 0, 4.1, -29.65, -29.35, m.stone)
  bx(-7.85, -6.15, 0, 4.1, -29.65, -29.35, m.stone)
  bx(-9.65, -7.85, 2.7, 4.1, -29.65, -29.35, m.stone)

  // West shelving and hanging
  bx(-11.15, -11.1, 0, 3.4, -29.35, -24.85, m.walnut)
  for (const y of [0.5, 1.1, 2.4, 3.0]) {
    bx(-11.1, -10.65, y, y + 0.04, -29.3, -24.9, m.walnut)
  }
  bx(-10.95, -10.9, 1.95, 2.0, -29.3, -24.9, m.bronze)
  const garments = ['#d8cdb9', '#7b6a58', '#2f2a26', '#b49a74', '#e6dfd2', '#5b4a3c']
  for (let i = 0; i < 11; i++) {
    const z = -25.3 - i * 0.37
    bx(-10.95, -10.6, 1.0, 1.9, z - 0.05, z + 0.05, std(garments[i % garments.length], 0.95))
  }
  bx(-10.95, -10.6, 0.5, 0.9, -29.0, -25.2, m.upholsteryDark)
  // North and south cabinetry
  bx(-10.65, -6.3, 0, 2.4, -25.35, -24.85, m.walnut)
  bx(-11.1, -9.7, 0, 2.4, -29.35, -28.95, m.walnut)
  bx(-7.8, -6.3, 0, 2.4, -29.35, -28.95, m.walnut)
  bx(-10.65, -6.3, 2.35, 2.4, -25.35, -25.25, m.warm)
  // Bench
  bx(-10.2, -9.4, 0.09, 0.45, -28.1, -26.1, m.upholstery)
  light('#ffe2bd', 1.6, 8, -8.7, 3.3, -27.2)

  // ------------------------------------------------
  // ENSUITE BATHROOM
  // ------------------------------------------------
  bx(-11.45, -6.15, -0.09, 0.09, -34.15, -29.35, m.marble)
  bx(-11.45, -6.15, 0, 4.1, -34.15, -33.85, m.stone)
  // Freestanding bath
  bx(-10.9, -9.9, 0.09, 0.6, -33.0, -31.1, m.marble)
  bx(-10.85, -9.95, 0.5, 0.62, -32.95, -31.15, m.water)
  bx(-10.45, -10.35, 0.6, 1.1, -33.1, -33.0, m.bronze)
  // Vanity
  bx(-9.6, -7.0, 0.09, 0.9, -33.85, -33.25, m.walnut)
  bx(-9.8, -6.8, 0.9, 1.0, -33.85, -33.15, m.marble)
  bx(-9.5, -7.1, 1.25, 2.5, -33.85, -33.8, m.mirror)
  bx(-9.5, -7.1, 2.55, 2.6, -33.8, -33.7, m.warm)
  // Shower
  bx(-11.15, -9.4, 0.09, 0.12, -30.9, -29.35, m.marbleDark)
  bx(-9.45, -9.4, 0.1, 2.5, -30.9, -29.35, m.glass)
  bx(-11.15, -9.4, 0.1, 2.5, -30.95, -30.9, m.glass)
  light('#fff0dc', 1.8, 8, -8.7, 3.2, -31.6)

  // ------------------------------------------------
  // TERRACE
  // ------------------------------------------------
  bx(-9, 9, -0.09, 0.09, -41, -34.15, m.deck)
  bx(-9, 9, 4.1, 4.3, -39, -34.15, m.darkStone)
  for (const x of [-8.8, -3.6, 3.6, 8.8]) {
    bx(x - 0.15, x + 0.15, 0, 4.1, -39.15, -38.85, m.concrete)
  }
  // Outdoor sofa
  bx(-8.8, -6.2, 0.09, 0.45, -35.2, -34.4, m.upholstery)
  bx(-8.8, -6.2, 0.45, 1.0, -34.6, -34.4, m.upholstery)
  bx(-8.0, -6.9, 0.09, 0.4, -37.0, -36.1, m.walnut)
  // Loungers
  for (const x of [-5.2, -3.6, 3.6, 5.2]) {
    bx(x - 0.35, x + 0.35, 0.09, 0.4, -39.8, -37.8, m.linen)
    bx(x - 0.35, x + 0.35, 0.4, 0.8, -38.1, -37.8, m.linen)
  }
  // Planters beside the opening
  for (const x of [-2.2, 2.2]) {
    bx(x - 0.35, x + 0.35, 0.09, 0.8, -35.2, -34.5, m.darkStone)
    const shrub = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.4, 7), m.green)
    shrub.position.set(x, 1.5, -34.85)
    shrub.castShadow = true
    architecture.add(shrub)
  }
  light('#ffdbad', 1.4, 10, 0, 3.7, -36.5)

  // ------------------------------------------------
  // SWIMMING POOL
  // ------------------------------------------------
  // Coping ring around the water
  bx(-6, 6, -0.1, 0.12, -41.6, -41, m.concrete)
  bx(-6, 6, -0.1, 0.12, -52.6, -51.8, m.concrete)
  bx(-6, -5.4, -0.1, 0.12, -51.8, -41.6, m.concrete)
  bx(5.4, 6, -0.1, 0.12, -51.8, -41.6, m.concrete)
  bx(-5.4, 5.4, -0.9, -0.8, -51.8, -41.6, m.poolLining)
  bx(-5.6, -5.4, -0.9, 0, -52, -41.4, m.poolLining)
  bx(5.4, 5.6, -0.9, 0, -52, -41.4, m.poolLining)
  bx(-5.6, 5.6, -0.9, 0, -52, -51.8, m.poolLining)
  bx(-5.4, 5.4, -0.2, -0.02, -51.8, -41.6, m.water)

  // ------------------------------------------------
  // GARDEN AND OUTDOOR LIVING
  // ------------------------------------------------
  // Lawn around the pool and terrace
  bx(-34, -9, -0.9, -0.15, -41, -34.15, m.lawn)
  bx(9, 34, -0.9, -0.15, -41, -34.15, m.lawn)
  bx(-34, -6, -0.9, -0.15, -52.6, -41, m.lawn)
  bx(6, 34, -0.9, -0.15, -52.6, -41, m.lawn)
  bx(-34, 34, -0.9, -0.15, -90, -52.6, m.lawn)
  bx(-34, 34, -0.9, -0.15, -34.15, -15, m.lawn)

  // Stepping stones to the pavilion
  for (let i = 0; i < 6; i++) {
    bx(-0.45, 0.45, -0.15, -0.09, -53.4 - i * 1.15, -52.9 - i * 1.15, m.concrete)
  }

  // Garden pavilion
  bx(-4.2, 4.2, -0.15, 0.15, -68.2, -59.8, m.deck)
  for (const [x, z] of [[-4, -60], [4, -60], [-4, -68], [4, -68]]) {
    bx(x - 0.12, x + 0.12, 0.15, 3.3, z - 0.12, z + 0.12, m.concrete)
  }
  bx(-4.6, 4.6, 3.3, 3.5, -68.6, -59.4, m.darkStone)
  // Lounge seating around a fire pit
  bx(-3.6, 3.6, 0.15, 0.5, -68, -67.2, m.upholstery)
  bx(-3.6, 3.6, 0.5, 1.1, -68, -67.8, m.upholstery)
  bx(-3.7, -3.0, 0.15, 0.5, -67.2, -63, m.upholstery)
  bx(3.0, 3.7, 0.15, 0.5, -67.2, -63, m.upholstery)
  const firePit = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.4, 20), m.darkStone)
  firePit.position.set(0, 0.35, -64.6)
  architecture.add(firePit)
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.7, 8), m.ember)
  flame.position.set(0, 0.9, -64.6)
  architecture.add(flame)
  light('#ffb470', 2.2, 12, 0, 1.4, -64.6)
  light('#ffdbad', 1.6, 14, 0, 3, -63)

  // Hedges and trees
  for (const x of [-7.6, 7.6]) {
    bx(x - 0.4, x + 0.4, -0.15, 1, -52, -42, m.green)
  }
  const foliage = new THREE.ConeGeometry(0.9, 3.2, 7)
  const trees: [number, number][] = [
    [-12, -42], [12, -43], [-15, -50], [15, -52], [-11, -58], [11, -60],
    [-14, -66], [14, -68], [-9, -74], [9, -75], [0, -76], [-18, -38], [18, -39],
    [-17, -30], [17, -29],
  ]
  for (const [x, z] of trees) {
    const crown = new THREE.Mesh(foliage, m.green)
    crown.position.set(x, 2.9, z)
    crown.castShadow = true
    architecture.add(crown)
    bx(x - 0.15, x + 0.15, -0.15, 1.5, z - 0.15, z + 0.15, m.wood)
  }
}
