// Site-specific details. WordPress can override them through
// window.CTD_CONFIG in the page (see wp-build/page.html).
const cfg = (typeof window !== 'undefined' && window.CTD_CONFIG) || {}

// Shown in the contact section when set.
export const CONTACT_EMAIL = cfg.email || 'ctdceo@gmail.com'

export const LOCATION = cfg.location || 'Akron, Ohio'

// { instagram, x, youtube, spotify, linkedin, facebook } — only the ones with a URL render.
export const SOCIAL_URLS = cfg.socials || { facebook: 'https://www.facebook.com/CTDMUSICMANAGER/' }

// Elementor Pro form the contact form posts to: { url, postId, formId }.
// Without it the form only shows its confirmation state (demo behaviour).
export const FORM = cfg.form || null
