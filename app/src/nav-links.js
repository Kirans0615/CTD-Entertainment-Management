export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Artists', href: '#roster' },
  { label: 'Process', href: '#process' },
  { label: 'Clients', href: '#clients' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export function scrollToHash(href) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.querySelector(href)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}
