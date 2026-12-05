import { mountJourney } from '../journey'
import { residences } from '../data'
import { pageHero } from '../render'
import { renderShell, setMeta } from '../shell'

const preselected = new URLSearchParams(location.search).get('residence') ?? ''

renderShell('private-viewing', `
  ${pageHero('PRIVATE VIEWING', 'Request a <em>private viewing.</em>', 'Tell us a little about your interest and a member of the Maison Afrique team will respond personally, usually within one working day.', 'private-viewing')}

  <section class="viewing-introduction">
    <div>
      <p class="eyebrow">A MORE PERSONAL INTRODUCTION</p>
      <h2>Time, space and<br /><em>your own perspective.</em></h2>
    </div>
    <p>Every introduction begins with a conversation. Choose the residence that has caught your attention, tell us how you would prefer to experience it, and we will take care of the arrangements with discretion.</p>
  </section>

  <section class="page-section form-section">
    <div class="form-heading">
      <span class="eyebrow">YOUR ENQUIRY</span>
      <span>CONFIDENTIAL · NO OBLIGATION</span>
    </div>
    <form id="enquiry" class="enquiry-form" novalidate>
      <div class="field">
        <label for="name">Full name</label>
        <input id="name" name="name" autocomplete="name" required maxlength="120" />
        <span class="error" data-for="name"></span>
      </div>
      <div class="field">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" autocomplete="email" required maxlength="160" />
        <span class="error" data-for="email"></span>
      </div>
      <div class="field">
        <label for="phone">Phone <small>(optional)</small></label>
        <input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="40" />
      </div>
      <div class="field">
        <label for="residence">Residence of interest</label>
        <select id="residence" name="residence">
          <option value="">General enquiry</option>
          ${residences.map((r) => `<option value="${r.slug}">${r.name} — ${r.location}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="type">Type of viewing</label>
        <select id="type" name="type">
          <option value="in-person">In person</option>
          <option value="virtual">Private virtual presentation</option>
          <option value="either">No preference</option>
        </select>
      </div>
      <div class="field">
        <label for="date">Preferred timing <small>(optional)</small></label>
        <input id="date" name="date" type="date" />
      </div>
      <div class="field full">
        <label for="message">Message <small>(optional)</small></label>
        <textarea id="message" name="message" rows="5" maxlength="2000"></textarea>
      </div>
      <div class="field trap" aria-hidden="true">
        <label for="website">Leave this field empty</label>
        <input id="website" name="website" tabindex="-1" autocomplete="off" />
      </div>
      <div class="field full consent">
        <label>
          <input type="checkbox" id="consent" name="consent" required />
          I agree to Maison Afrique contacting me about this enquiry.
        </label>
        <span class="error" data-for="consent"></span>
      </div>
      <div class="full">
        <button type="submit" class="hero-button" id="submit">SEND ENQUIRY</button>
        <p class="form-status" id="status" role="status" aria-live="polite"></p>
      </div>
    </form>
  </section>
`)

mountJourney('private-viewing')

setMeta('Private viewing', 'Request a private viewing or presentation of a Maison Afrique residence.', '/private-viewing')

const form = document.querySelector<HTMLFormElement>('#enquiry')!
const status = document.querySelector<HTMLElement>('#status')!
const submit = document.querySelector<HTMLButtonElement>('#submit')!
const residenceSelect = form.elements.namedItem('residence') as HTMLSelectElement

if (residences.some((r) => r.slug === preselected)) residenceSelect.value = preselected

const showError = (field: string, message: string) => {
  const el = form.querySelector<HTMLElement>(`.error[data-for="${field}"]`)
  if (el) el.textContent = message
}

function validate(data: FormData) {
  let valid = true
  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  showError('name', '')
  showError('email', '')
  showError('consent', '')
  if (name.length < 2) { showError('name', 'Please enter your name.'); valid = false }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('email', 'Please enter a valid email address.'); valid = false }
  if (!data.get('consent')) { showError('consent', 'Please confirm your consent to be contacted.'); valid = false }
  return valid
}

form.addEventListener('submit', async (event) => {
  event.preventDefault()
  status.textContent = ''
  const data = new FormData(form)
  if (!validate(data)) {
    form.querySelector<HTMLElement>('.error:not(:empty)')?.closest('.field')?.querySelector('input')?.focus()
    return
  }

  submit.disabled = true
  submit.textContent = 'SENDING…'
  try {
    const response = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(data)),
    })
    if (!response.ok) throw new Error(String(response.status))
    form.reset()
    status.textContent = 'Thank you. Your enquiry has been received and we will be in touch shortly.'
  } catch {
    status.textContent = 'We could not send your enquiry just now. Please try again shortly or email enquiries@maisonafrique.com.'
  } finally {
    submit.disabled = false
    submit.textContent = 'SEND ENQUIRY'
  }
})
