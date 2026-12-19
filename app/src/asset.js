// Resolves a media file to its URL. On GitHub Pages files live under
// <base>/media/. On WordPress the page defines window.CTD_MEDIA, a map from
// the same relative names to media-library URLs.
const map = (typeof window !== 'undefined' && window.CTD_MEDIA) || {}

export function asset(rel) {
  return map[rel] || encodeURI(`${import.meta.env.BASE_URL}media/${rel}`)
}

export const LOGO =
  map['mainlogo.jpg'] ||
  'https://raw.githubusercontent.com/Kirans0615/CTD-Entertainment-Management/main/mainlogo.jpg'
