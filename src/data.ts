export interface Residence {
  slug: string
  name: string
  location: string
  region: 'Southern Africa' | 'East Africa' | 'West Africa' | 'North Africa'
  type: 'Villa' | 'Penthouse' | 'Estate' | 'Beachfront'
  bedrooms: number
  bathrooms: number
  interior: number
  plot: string
  tagline: string
  description: string
  highlights: string[]
  spaces: { name: string; note: string }[]
  image?: string
  tone: [string, string]
  walkthrough?: boolean
}

export interface Development {
  slug: string
  name: string
  location: string
  stage: 'Concept' | 'In design' | 'Planned'
  residences: string
  summary: string
  pillars: string[]
}

// Concept residences — presentation content only, not live listings.
export const residences: Residence[] = [
  {
    slug: 'the-residence-at-horizon',
    name: 'The Residence at Horizon',
    location: 'Atlantic Seaboard, Cape Town',
    region: 'Southern Africa',
    type: 'Villa',
    bedrooms: 5,
    bathrooms: 6,
    interior: 920,
    plot: '2,400 m²',
    tagline: 'Modern architecture, natural materials, timeless elegance.',
    description:
      'The signature Maison Afrique residence. A ground-floor sequence of living, dining and kitchen spaces flows into a private bedroom wing, before opening onto a terrace, swimming pool and landscaped garden with a fire-lit pavilion.',
    highlights: [
      'Double-height living room with floor-to-ceiling glazing',
      'Private bedroom wing with dressing room and marble ensuite',
      'Terrace, 11 m swimming pool and garden pavilion',
      'Gallery corridor connecting the entertaining and private zones',
    ],
    spaces: [
      { name: 'Living room', note: 'Warm stone, deep seating and layered lighting.' },
      { name: 'Kitchen and dining', note: 'Marble island, brass detailing and a table for twelve.' },
      { name: 'Master suite', note: 'Timber fins, linen and a glass wall to the terrace.' },
      { name: 'Pool and garden', note: 'A calm water line leading to an outdoor living pavilion.' },
    ],
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=85',
    tone: ['#3a3126', '#171715'],
    walkthrough: true,
  },
  {
    slug: 'villa-atlas',
    name: 'Villa Atlas',
    location: 'Palmeraie, Marrakech',
    region: 'North Africa',
    type: 'Estate',
    bedrooms: 7,
    bathrooms: 8,
    interior: 1100,
    plot: '1.8 ha',
    tagline: 'Courtyards, shade and water in a palm-grove setting.',
    description:
      'A contemporary reading of the Moroccan riad: a sequence of courtyards, reflecting pools and deep shaded loggias organised around a central garden, with guest pavilions set within mature palms.',
    highlights: [
      'Three landscaped courtyards with reflecting pools',
      'Separate guest pavilions and staff wing',
      'Hammam, spa and a 20 m heated pool',
      'Hand-finished tadelakt and carved cedar throughout',
    ],
    spaces: [
      { name: 'Central courtyard', note: 'The heart of the house, open to the sky.' },
      { name: 'Salon', note: 'Double-height, lit by carved screens.' },
      { name: 'Hammam', note: 'A private spa in tadelakt and stone.' },
      { name: 'Palm grove', note: 'Walking paths, lounges and outdoor dining.' },
    ],
    tone: ['#5a3b27', '#1b1511'],
  },
  {
    slug: 'maison-banana-island',
    name: 'Maison Banana Island',
    location: 'Banana Island, Lagos',
    region: 'West Africa',
    type: 'Villa',
    bedrooms: 6,
    bathrooms: 7,
    interior: 1050,
    plot: '3,100 m²',
    tagline: 'Waterfront living with a private jetty.',
    description:
      'A sculptural waterfront villa with cantilevered terraces, a double-height entrance hall and uninterrupted lagoon views from every principal room.',
    highlights: [
      'Private jetty and boat house',
      'Cantilevered terraces over the water',
      'Cinema, wine room and home office',
      'Integrated smart-home and security',
    ],
    spaces: [
      { name: 'Entrance hall', note: 'A double-height arrival with a sculptural stair.' },
      { name: 'Lagoon terrace', note: 'A deep terrace and infinity edge pool.' },
      { name: 'Cinema', note: 'Acoustically tuned private screening room.' },
      { name: 'Jetty', note: 'Direct water access for yachts and tenders.' },
    ],
    tone: ['#27403f', '#121816'],
  },
  {
    slug: 'karen-garden-house',
    name: 'Karen Garden House',
    location: 'Karen, Nairobi',
    region: 'East Africa',
    type: 'Estate',
    bedrooms: 5,
    bathrooms: 5,
    interior: 780,
    plot: '1.2 ha',
    tagline: 'A low, quiet house in mature indigenous gardens.',
    description:
      'A single-storey house of stone, timber and glass set among indigenous trees, with wide verandas, a library and a walled kitchen garden.',
    highlights: [
      'Wide verandas facing mature gardens',
      'Library and double-sided fireplace',
      'Walled kitchen garden and orchard',
      'Guest cottage and stables',
    ],
    spaces: [
      { name: 'Veranda', note: 'The house\'s main living space in fine weather.' },
      { name: 'Library', note: 'Timber-lined, warmed by a double-sided fire.' },
      { name: 'Kitchen garden', note: 'A walled garden for the table.' },
      { name: 'Guest cottage', note: 'A private retreat among the trees.' },
    ],
    tone: ['#3b4a30', '#141813'],
  },
  {
    slug: 'zanzibar-shore-residence',
    name: 'Zanzibar Shore Residence',
    location: 'Nungwi, Zanzibar',
    region: 'East Africa',
    type: 'Beachfront',
    bedrooms: 4,
    bathrooms: 5,
    interior: 640,
    plot: '4,000 m²',
    tagline: 'Barefoot luxury on a private stretch of coast.',
    description:
      'A beachfront residence of coral stone and mangrove timber, with open pavilions stepping down to the sand and a long pool aligned with the horizon.',
    highlights: [
      'Direct private beach access',
      'Open-sided living pavilions',
      'Horizon-aligned pool and sunken lounge',
      'Dhow deck for sunset evenings',
    ],
    spaces: [
      { name: 'Living pavilion', note: 'Open to the sea breeze on three sides.' },
      { name: 'Pool terrace', note: 'A long pool leading the eye to the horizon.' },
      { name: 'Beach deck', note: 'Dining and daybeds at the water\'s edge.' },
      { name: 'Dhow deck', note: 'A timber deck for sunset gatherings.' },
    ],
    tone: ['#2f4b5c', '#11181c'],
  },
]

export const developments: Development[] = [
  {
    slug: 'horizon-collection',
    name: 'The Horizon Collection',
    location: 'Cape Town, South Africa',
    stage: 'Concept',
    residences: 'A limited collection of 12 signature villas',
    summary:
      'A small enclave of architecturally distinct villas, each oriented to the ocean and finished to the standard of The Residence at Horizon.',
    pillars: ['Ocean-facing orientation', 'Shared landscape and private gardens', 'Concierge and residence management'],
  },
  {
    slug: 'lagoon-houses',
    name: 'Lagoon Houses',
    location: 'Lagos, Nigeria',
    stage: 'In design',
    residences: 'Waterfront villas and a private marina',
    summary:
      'A waterfront community of villas with private jetties, planned around a shared marina, club and gardens.',
    pillars: ['Private jetties', 'Marina and club house', 'Smart-home infrastructure'],
  },
  {
    slug: 'savanna-retreats',
    name: 'Savanna Retreats',
    location: 'Laikipia, Kenya',
    stage: 'Planned',
    residences: 'Low-impact estates on large plots',
    summary:
      'Estates and retreats placed lightly on the land, designed around views, wildlife corridors and solar-led self-sufficiency.',
    pillars: ['Large private plots', 'Solar and water independence', 'Conservation partnerships'],
  },
]

export const findResidence = (slug: string) => residences.find((r) => r.slug === slug)
