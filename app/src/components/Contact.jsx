import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send, AlertCircle } from 'lucide-react'
import { CONTACT_EMAIL, FORM, LOCATION } from '../config'
import Socials, { socials } from './Socials'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const projectTypes = [
  'Artist Management',
  'Music Production Oversight',
  'Brand Development',
  'Tour & Event Management',
  'Creative Direction',
  'Talent Development',
  'General Inquiry',
]

const field =
  'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white font-body text-sm placeholder-white/20 focus:outline-none focus:border-gold/40 focus:bg-white/[0.07] transition-all duration-200'
const labelCls = 'font-body text-xs text-white/40 uppercase tracking-wider block mb-2'

// Posts to an Elementor Pro form on the WordPress site, which emails the
// site's address and stores the submission.
async function sendToWordPress(form) {
  const body = new FormData()
  body.append('post_id', FORM.postId)
  body.append('form_id', FORM.formId)
  body.append('referer_title', document.title)
  body.append('queried_id', FORM.postId)
  body.append('form_fields[name]', form.name)
  body.append('form_fields[email]', form.email)
  body.append('form_fields[type]', form.type)
  body.append('form_fields[message]', form.message)
  body.append('action', 'elementor_pro_forms_send_form')
  body.append('referrer', window.location.href)
  const res = await fetch(FORM.url, { method: 'POST', body })
  const json = await res.json().catch(() => null)
  if (!res.ok || !json || !json.success) {
    const errors = json?.data?.errors
    throw new Error((errors && Object.values(errors)[0]) || json?.data?.message || 'send-failed')
  }
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  // A service card can pre-select the project type.
  useEffect(() => {
    const onType = (e) => {
      if (projectTypes.includes(e.detail)) setForm((f) => ({ ...f, type: e.detail }))
    }
    window.addEventListener('ctd:project-type', onType)
    return () => window.removeEventListener('ctd:project-type', onType)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    if (!FORM) {
      setStatus('sent')
      return
    }
    setStatus('sending')
    setError('')
    try {
      await sendToWordPress(form)
      setStatus('sent')
    } catch (err) {
      setError(
        err.message && err.message !== 'send-failed'
          ? err.message
          : 'Your message could not be sent. Check your connection and try again.'
      )
      setStatus('error')
    }
  }

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  return (
    <section id="contact" className="py-32 bg-ctd-black relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,114,42,0.06) 0%, transparent 70%)' }}
      />

      <div className="section-wrapper relative z-10">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left: Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            className="lg:col-span-2"
          >
            <motion.div variants={fadeUp} className="section-label mb-5">Get In Touch</motion.div>
            <motion.h2 variants={fadeUp} className="display-heading text-5xl md:text-6xl text-white mb-6">
              Let's Build{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-warm">
                Something
              </span>
            </motion.h2>
            <div className="gold-divider" />
            <motion.p variants={fadeUp} className="font-body text-white/55 text-base leading-relaxed mb-10">
              Whether you're an emerging artist seeking management, a brand looking to partner, or an industry
              professional exploring collaboration — we want to hear your story.
            </motion.p>

            <motion.div variants={fadeUp} className="space-y-5 mb-12">
              {CONTACT_EMAIL && (
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                    <Mail size={16} className="text-gold" />
                  </div>
                  <div>
                    <div className="font-body text-xs text-white/40 uppercase tracking-wider mb-0.5">Email</div>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="font-body text-white/80 text-sm hover:text-gold transition-colors">
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                  <MapPin size={16} className="text-gold" />
                </div>
                <div>
                  <div className="font-body text-xs text-white/40 uppercase tracking-wider mb-0.5">Based In</div>
                  <div className="font-body text-white/80 text-sm">{LOCATION}</div>
                </div>
              </div>
            </motion.div>

            {socials.length > 0 && (
              <motion.div variants={fadeUp}>
                <div className="font-body text-xs text-white/30 uppercase tracking-wider mb-4">Follow Us</div>
                <Socials />
              </motion.div>
            )}
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div className="card-glass rounded-3xl p-8 md:p-10">
              {status === 'sent' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center"
                  role="status"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-warm flex items-center justify-center mx-auto mb-6">
                    <Send size={24} className="text-ctd-black" />
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-white mb-3">Message Received</h3>
                  <p className="font-body text-white/50 text-sm">We'll be in touch within 48 hours. Thanks for reaching out.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="ctd-name" className={labelCls}>Your Name</label>
                      <input
                        id="ctd-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={set('name')}
                        className={field}
                        placeholder="Full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="ctd-email" className={labelCls}>Email Address</label>
                      <input
                        id="ctd-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={set('email')}
                        className={field}
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ctd-type" className={labelCls}>Project Type</label>
                    <select
                      id="ctd-type"
                      name="type"
                      required
                      value={form.type}
                      onChange={set('type')}
                      className={`${field} appearance-none cursor-pointer`}
                      style={{ colorScheme: 'dark' }}
                    >
                      <option value="" disabled className="bg-ctd-card">Select a service...</option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t} className="bg-ctd-card">{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="ctd-message" className={labelCls}>Your Message</label>
                    <textarea
                      id="ctd-message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={set('message')}
                      className={`${field} resize-none`}
                      placeholder="Tell us about yourself and what you're looking to achieve..."
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="flex items-start gap-2 font-body text-sm text-red-300">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      {error}
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-4 bg-gradient-to-r from-gold to-warm text-ctd-black font-body font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] transition-all duration-300 disabled:opacity-60 disabled:cursor-wait"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                    <Send size={16} />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
