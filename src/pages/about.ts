import { mountJourney } from '../journey'
import { ctaBand, pageHero } from '../render'
import { renderShell, setMeta } from '../shell'

const principles = [
  ['Architecture first', 'Every residence begins with the quality of its spaces: proportion, light, material and the way rooms connect.'],
  ['A sense of place', 'African inspiration meets international architectural expression, rooted in the land and climate of each location.'],
  ['Experience before arrival', 'You should be able to feel a home before you step inside it, through immersive digital presentation.'],
  ['Discretion and service', 'Private viewings, considered communication and an unhurried process from first enquiry to handover.'],
]

renderShell('about', `
  ${pageHero('ABOUT MAISON AFRIQUE', 'A private gateway into <em>exceptional</em> properties.', 'Maison Afrique presents exceptional residences as places to be experienced, not listings to be scrolled. Our standard of living is defined by architecture, craft and calm.', 'about')}

  <section class="about-manifesto">
    <p class="eyebrow">OUR POINT OF VIEW</p>
    <h2>Luxury is not excess.<br /><em>It is intention.</em></h2>
    <p>It is the way light enters a room. The honesty of a material. The quiet confidence of a proportion that feels right. Maison Afrique exists to bring those qualities into focus and connect exceptional places with the people who will value them.</p>
    <span class="manifesto-signature">MAISON AFRIQUE — THE ART OF EXCEPTIONAL LIVING</span>
  </section>

  <section class="page-section about-principles">
    <div class="editorial-kicker"><span>THE PRINCIPLES</span><span>01 — 04</span></div>
    <div class="space-grid">
      ${principles.map(([t, d], i) => `
        <article>
          <span class="space-index">0${i + 1}</span>
          <h3>${t}</h3>
          <p>${d}</p>
        </article>`).join('')}
    </div>
  </section>

  ${ctaBand()}
`)

mountJourney('about')

setMeta('About', 'Maison Afrique is a private digital gateway into exceptional properties.', '/about')
