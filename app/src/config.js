// Site-specific details. Defaults are deliberately empty: nothing is shown
// until a real value is supplied. WordPress supplies them through
// window.CTD_CONFIG in the page (see wp-build/page.html).
const cfg = (typeof window !== 'undefined' && window.CTD_CONFIG) || {}

// Shown in the contact section when set.
export const CONTACT_EMAIL = cfg.email || ''

export const LOCATION = cfg.location || 'Akron, Ohio'

// { instagram, x, youtube, spotify, linkedin, facebook } — only the ones with a URL render.
export const SOCIAL_URLS = cfg.socials || {}

// Elementor Pro form the contact form posts to: { url, postId, formId }.
// Without it the form only shows its confirmation state (demo behaviour).
export const FORM = cfg.form || null
