import type { Residence } from './data'
import { escapeHtml } from './shell'
import type { JourneyKind } from './journey'

// Residence artwork: photography when available, otherwise a tonal architectural placeholder.
export function residenceArt(r: Residence, label = 'CONCEPT') {
  const style = `--tone-a:${r.tone[0]};--tone-b:${r.tone[1]}`
  const image = r.image
    ? `<img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.name)}, ${escapeHtml(r.location)}" loading="lazy" decoding="async" />`
    : ''
  return `<div class="art" style="${style}">${image}<span class="image-label">${escapeHtml(label)}</span></div>`
}

export function residenceCard(r: Residence) {
  return `
    <a class="residence-card" href="/residences/${r.slug}">
      ${residenceArt(r)}
      <div class="card-body">
        <p class="eyebrow">${escapeHtml(r.type.toUpperCase())} · ${escapeHtml(r.region.toUpperCase())}</p>
        <h3>${escapeHtml(r.name)}</h3>
        <p class="card-location">${escapeHtml(r.location)}</p>
        <p class="card-stats">${r.bedrooms} bedrooms · ${r.bathrooms} bathrooms · ${r.interior} m²</p>
      </div>
    </a>
  `
}

export const pageHero = (eyebrow: string, title: string, intro: string, journey?: JourneyKind) => `
  <section class="page-hero${journey ? ' journey-hero' : ''}" ${journey ? `data-journey-host data-journey="${journey}"` : ''}>
    ${journey ? '<div class="journey-scene"><canvas aria-hidden="true"></canvas></div><div class="journey-overlay"></div>' : ''}
    <div class="page-hero-content">
      <p class="eyebrow">${eyebrow}</p>
      <h1>${title}</h1>
      <p class="page-intro">${intro}</p>
      ${journey ? '<span class="journey-scroll">SCROLL TO EXPLORE <i></i></span>' : ''}
    </div>
  </section>
`

export const ctaBand = () => `
  <section class="cta-band">
    <p class="eyebrow">YOUR NEXT CHAPTER</p>
    <h2>Arrange a <em>private viewing.</em></h2>
    <a href="/private-viewing" class="hero-button">REQUEST A VIEWING <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>
  </section>
`
