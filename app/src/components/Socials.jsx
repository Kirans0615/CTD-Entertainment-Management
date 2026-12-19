import { Instagram, Twitter, Youtube, Music2, Linkedin, Facebook } from 'lucide-react'
import { SOCIAL_URLS } from '../config'

const ALL = [
  { key: 'instagram', icon: Instagram, label: 'Instagram' },
  { key: 'facebook', icon: Facebook, label: 'Facebook' },
  { key: 'x', icon: Twitter, label: 'X' },
  { key: 'youtube', icon: Youtube, label: 'YouTube' },
  { key: 'spotify', icon: Music2, label: 'Spotify' },
  { key: 'linkedin', icon: Linkedin, label: 'LinkedIn' },
]

export const socials = ALL.filter((s) => SOCIAL_URLS[s.key]).map((s) => ({ ...s, href: SOCIAL_URLS[s.key] }))

export default function Socials({ size = 'md' }) {
  if (!socials.length) return null
  const box = size === 'sm' ? 'w-9 h-9 rounded-lg' : 'w-10 h-10 rounded-xl'
  return (
    <div className="flex items-center gap-3">
      {socials.map(({ icon: Icon, label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`CTD Entertainment on ${label}`}
          className={`${box} bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 hover:bg-gold/10 transition-all duration-200`}
        >
          <Icon size={size === 'sm' ? 15 : 16} />
        </a>
      ))}
    </div>
  )
}
