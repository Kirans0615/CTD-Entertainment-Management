import { motion } from 'framer-motion'
import { ArrowRight, Plus } from 'lucide-react'
import { FAQ_GROUPS } from '../faq-data'
import { scrollToHash } from '../nav-links'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

const go = (href) => (e) => {
  e.preventDefault()
  scrollToHash(href)
}

const groupId = (i) => `faq-group-${i + 1}`

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-32 bg-ctd-dark relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />

      <div className="section-wrapper relative z-10 grid lg:grid-cols-5 gap-14 lg:gap-16 items-start">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="lg:col-span-2 lg:sticky lg:top-32"
        >
          <motion.div variants={fadeUp} className="section-label mb-5">Personal Artist Management</motion.div>
          <motion.h2 id="faq-heading" variants={fadeUp} className="display-heading text-5xl md:text-6xl text-white">
            Frequently Asked{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-warm">Questions</span>
          </motion.h2>
          <div className="gold-divider" />
          <motion.p variants={fadeUp} className="font-body text-white/60 text-base leading-relaxed mb-8">
            How the agreement works, what it costs, and how to get started.
          </motion.p>

          <motion.ul variants={fadeUp} aria-label="FAQ topics" className="flex flex-wrap lg:flex-col gap-x-6 gap-y-1 mb-8">
            {FAQ_GROUPS.map((group, i) => (
              <li key={group.title}>
                <a
                  href={`#${groupId(i)}`}
                  onClick={go(`#${groupId(i)}`)}
                  className="inline-block py-2 font-body text-sm text-white/70 hover:text-gold transition-colors"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </motion.ul>

          <motion.a
            variants={fadeUp}
            href="#contact"
            onClick={go('#contact')}
            className="inline-flex items-center gap-2 font-body text-sm font-medium text-gold hover:text-gold-light transition-colors"
          >
            Ask us something else
            <ArrowRight size={15} aria-hidden="true" />
          </motion.a>
        </motion.div>

        <div className="lg:col-span-3 space-y-12">
          {FAQ_GROUPS.map((group, i) => (
            <div key={group.title} id={groupId(i)} className="scroll-mt-32">
              <h3 className="font-display text-2xl font-semibold text-gold mb-3">{group.title}</h3>
              <div className="border-t border-white/10">
                {group.items.map(({ q, a }) => (
                  <details key={q} className="ctd-faq group border-b border-white/10">
                    <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer font-body font-medium text-white/90 hover:text-gold transition-colors">
                      <span>{q}</span>
                      <Plus
                        size={18}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-gold transition-transform duration-300 group-open:rotate-45"
                      />
                    </summary>
                    <div className="pb-6 pr-6 md:pr-12 space-y-3 font-body text-[15px] text-white/65 leading-relaxed">
                      {a.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
