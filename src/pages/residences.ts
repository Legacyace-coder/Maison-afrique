import { mountJourney } from '../journey'
import { residences } from '../data'
import { ctaBand, pageHero, residenceCard } from '../render'
import { renderShell, setMeta } from '../shell'

const regions = ['All', ...new Set(residences.map((r) => r.region))]

renderShell('residences', `
  ${pageHero('A CURATED COLLECTION', 'Exceptional <em>residences.</em>', 'Distinctive homes across Africa, each presented as a place to be experienced rather than a listing to be scanned.', 'residences')}

  <section class="page-section collection-intro">
    <div class="editorial-kicker"><span>THE COLLECTION</span><span>01 — 05</span></div>
    <div class="collection-heading">
      <h2>Distinctive by nature.<br /><em>Exceptional by design.</em></h2>
      <p>From ocean-facing villas to secluded garden estates, each residence is selected for its architecture, its relationship with the land and the quality of life it makes possible.</p>
    </div>
    <div class="collection-rule"><span>EXPLORE THE PORTFOLIO</span><span>SELECT A REGION TO REFINE</span></div>
    <div class="filter-bar" role="group" aria-label="Filter by region">
      ${regions.map((r, i) => `<button type="button" class="chip" data-region="${r}" aria-pressed="${i === 0}">${r}</button>`).join('')}
    </div>
    <p class="result-count" id="result-count" aria-live="polite"></p>
    <div class="card-grid" id="grid"></div>
  </section>

  ${ctaBand()}
`)

mountJourney('residences')

setMeta('The Residence Collection', 'A curated collection of exceptional residences across Africa.', '/residences')

const grid = document.querySelector<HTMLElement>('#grid')!
const count = document.querySelector<HTMLElement>('#result-count')!
const chips = document.querySelectorAll<HTMLButtonElement>('.chip')

function show(region: string) {
  const list = residences.filter((r) => region === 'All' || r.region === region)
  grid.innerHTML = list.map(residenceCard).join('')
  count.textContent = `${list.length} ${list.length === 1 ? 'residence' : 'residences'}`
  chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.region === region)))
}

chips.forEach((chip) => chip.addEventListener('click', () => show(chip.dataset.region ?? 'All')))
show('All')
