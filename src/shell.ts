import './style.css'
import { createIcons, ArrowUp, ArrowUpRight } from 'lucide'

export const navLinks = [
  { href: '/residences', label: 'Residences', key: 'residences' },
  { href: '/developments', label: 'Developments', key: 'developments' },
  { href: '/about', label: 'About', key: 'about' },
  { href: '/private-viewing', label: 'Private viewing', key: 'private-viewing' },
]

export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string
  ))

// Renders the shared header, mobile navigation and footer around a page's <main> content.
export function renderShell(active: string, content: string) {
  const app = document.querySelector<HTMLDivElement>('#app')
  if (!app) throw new Error('Application root not found')

  const links = (cls: string) => navLinks
    .map((l) => `<a href="${l.href}"${l.key === active ? ' aria-current="page"' : ''} class="${cls}">${l.label}</a>`)
    .join('')

  app.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header page-header" id="header">
      <a href="/" class="brand" aria-label="Maison Afrique home">
        <span class="brand-main">MAISON</span>
        <span class="brand-sub">AFRIQUE</span>
      </a>
      <nav class="desktop-nav" aria-label="Main navigation">${links('')}</nav>
      <a href="/#hero" class="header-cta">WALK THE RESIDENCE <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>
      <button class="menu-toggle" id="menu-toggle" aria-label="Open navigation" aria-expanded="false">
        <span></span><span></span>
      </button>
    </header>

    <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
      ${links('')}
      <a href="/">Home</a>
    </nav>

    <main class="page" id="main">${content}</main>

    <footer class="page-footer">
      <a href="/" class="footer-brand">MAISON AFRIQUE</a>
      <nav aria-label="Footer">${links('')}</nav>
      <span>© 2026 MAISON AFRIQUE. CONCEPT PROJECT.</span>
      <a href="#main">BACK TO TOP <i data-lucide="arrow-up" aria-hidden="true"></i></a>
    </footer>
  `

  createIcons({ icons: { ArrowUp, ArrowUpRight } })

  const toggle = document.querySelector<HTMLButtonElement>('#menu-toggle')
  const nav = document.querySelector<HTMLElement>('#mobile-nav')
  const setOpen = (open: boolean) => {
    toggle?.setAttribute('aria-expanded', String(open))
    toggle?.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
    nav?.classList.toggle('is-open', open)
    document.body.classList.toggle('menu-open', open)
  }
  toggle?.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'))
  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)))
}

export function setMeta(title: string, description: string, path: string) {
  document.title = `${title} | Maison Afrique`
  const set = (selector: string, attr: string, value: string, create: () => HTMLElement) => {
    let el = document.head.querySelector<HTMLElement>(selector)
    if (!el) {
      el = create()
      document.head.append(el)
    }
    el.setAttribute(attr, value)
  }
  const meta = (name: string, property = false) => () => {
    const el = document.createElement('meta')
    el.setAttribute(property ? 'property' : 'name', name)
    return el
  }
  set('meta[name="description"]', 'content', description, meta('description'))
  set('meta[property="og:title"]', 'content', `${title} | Maison Afrique`, meta('og:title', true))
  set('meta[property="og:description"]', 'content', description, meta('og:description', true))
  set('meta[property="og:type"]', 'content', 'website', meta('og:type', true))
  set('link[rel="canonical"]', 'href', location.origin + path, () => {
    const el = document.createElement('link')
    el.rel = 'canonical'
    return el
  })
}
