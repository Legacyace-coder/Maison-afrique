import { mountJourney } from '../journey'
import { developments } from '../data'
import { ctaBand, pageHero } from '../render'
import { escapeHtml, renderShell, setMeta } from '../shell'

renderShell('developments', `
  ${pageHero('DEVELOPMENTS', 'Places designed with <em>identity.</em>', 'Beyond individual residences, Maison Afrique is shaping small, distinctive communities where architecture, landscape and service are considered together.', 'developments')}

  <section class="development-overview">
    <div class="development-overview-copy">
      <p class="eyebrow">BEYOND THE PRIVATE RESIDENCE</p>
      <h2>Places with a <em>sense of belonging.</em></h2>
      <p>We approach each setting as a complete environment: the arrival, the landscape, the shared spaces and the quiet details that make a place feel considered.</p>
    </div>
    <div class="development-metrics">
      <div><strong>01</strong><span>LANDSCAPE-LED<br />PLANNING</span></div>
      <div><strong>02</strong><span>ARCHITECTURE<br />WITH IDENTITY</span></div>
      <div><strong>03</strong><span>CONSIDERED<br />RESIDENT SERVICES</span></div>
    </div>
  </section>

  <section class="page-section">
    <div class="editorial-kicker"><span>THE PORTFOLIO</span><span>CONCEPTS IN PROGRESS</span></div>
    <div class="dev-list">
      ${developments.map((d, i) => `
        <article class="dev-item" id="${d.slug}">
          <span class="space-index">0${i + 1}</span>
          <div>
            <p class="eyebrow">${escapeHtml(d.stage.toUpperCase())} · ${escapeHtml(d.location.toUpperCase())}</p>
            <h2>${escapeHtml(d.name)}</h2>
            <p class="lead">${escapeHtml(d.summary)}</p>
            <p class="card-stats">${escapeHtml(d.residences)}</p>
          </div>
          <ul class="check-list">
            ${d.pillars.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
          </ul>
        </article>`).join('')}
    </div>
    <p class="fine-print">All developments are presented as concepts and are subject to design, planning and approvals.</p>
  </section>

  ${ctaBand()}
`)

mountJourney('developments')

setMeta('Developments', 'Maison Afrique developments: distinctive communities designed with identity and place.', '/developments')
