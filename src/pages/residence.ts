import { mountJourney } from '../journey'
import { findResidence, residences } from '../data'
import { pageHero, residenceCard } from '../render'
import { escapeHtml, renderShell, setMeta } from '../shell'

const slug = location.pathname.split('/').filter(Boolean).pop() ?? ''
const residence = findResidence(slug)

if (!residence) {
  renderShell('residences', `
    ${pageHero('NOT FOUND', 'This residence is <em>not available.</em>', 'It may have moved or been withdrawn from the collection.')}
    <section class="page-section"><a href="/residences" class="hero-button">VIEW THE COLLECTION <i data-lucide="arrow-up-right" aria-hidden="true"></i></a></section>
  `)
  setMeta('Residence not found', 'This residence is not available.', location.pathname)
  const robots = document.createElement('meta')
  robots.name = 'robots'
  robots.content = 'noindex'
  document.head.append(robots)
} else {
  const related = residences.filter((r) => r.slug !== residence.slug).slice(0, 3)
  const stats: [string, string][] = [
    ['Bedrooms', String(residence.bedrooms)],
    ['Bathrooms', String(residence.bathrooms)],
    ['Interior', `${residence.interior} m²`],
    ['Plot', residence.plot],
  ]

  renderShell('residences', `
    <section class="residence-hero journey-hero" data-journey-host data-journey="residence">
      <div class="journey-scene"><canvas aria-hidden="true"></canvas></div>
      <div class="journey-overlay"></div>
      <div class="residence-hero-text">
        <p class="eyebrow">${escapeHtml(residence.type.toUpperCase())} · ${escapeHtml(residence.location.toUpperCase())}</p>
        <h1>${escapeHtml(residence.name)}</h1>
        <p class="page-intro">${escapeHtml(residence.tagline)}</p>
      </div>
    </section>

    <section class="page-section">
      <dl class="stat-row">
        ${stats.map(([k, v]) => `<div><dt>${k}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}
        <div><dt>Price</dt><dd>On request</dd></div>
      </dl>

      <div class="two-col">
        <div>
          <p class="eyebrow">THE RESIDENCE</p>
          <p class="lead">${escapeHtml(residence.description)}</p>
          ${residence.walkthrough
            ? `<a href="/#hero" class="text-link">WALK THROUGH THIS RESIDENCE <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>`
            : ''}
        </div>
        <div>
          <p class="eyebrow">HIGHLIGHTS</p>
          <ul class="check-list">
            ${residence.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
        </div>
      </div>
    </section>

    <section class="page-section">
      <p class="eyebrow">THE SPACES</p>
      <div class="space-grid">
        ${residence.spaces.map((s, i) => `
          <article>
            <span class="space-index">0${i + 1}</span>
            <h3>${escapeHtml(s.name)}</h3>
            <p>${escapeHtml(s.note)}</p>
          </article>`).join('')}
      </div>
      <p class="fine-print">Presented as a concept. Imagery, specification and availability are indicative and subject to confirmation.</p>
    </section>

    <section class="cta-band">
      <p class="eyebrow">EXPERIENCE IT IN PERSON</p>
      <h2>See <em>${escapeHtml(residence.name)}</em></h2>
      <a href="/private-viewing?residence=${residence.slug}" class="hero-button">
        REQUEST A PRIVATE VIEWING <i data-lucide="arrow-up-right" aria-hidden="true"></i>
      </a>
    </section>

    <section class="page-section">
      <p class="eyebrow">OTHER RESIDENCES</p>
      <div class="card-grid">${related.map(residenceCard).join('')}</div>
    </section>
  `)

  const path = `/residences/${residence.slug}`
  mountJourney('residence', residence.slug)

  setMeta(residence.name, `${residence.name} — ${residence.tagline} ${residence.location}.`, path)

  const ld = document.createElement('script')
  ld.type = 'application/ld+json'
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Residence',
    name: residence.name,
    description: residence.description,
    address: { '@type': 'PostalAddress', addressLocality: residence.location },
    numberOfRooms: residence.bedrooms,
    floorSize: { '@type': 'QuantitativeValue', value: residence.interior, unitCode: 'MTK' },
    url: location.origin + path,
  })
  document.head.append(ld)
}
