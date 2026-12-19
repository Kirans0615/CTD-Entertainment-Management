import { motion } from 'framer-motion'

// Taken from the Clients page of CTD's existing website.
const ORGANIZATIONS = [
  'The Cleveland Cavaliers',
  'The Rock and Roll Hall of Fame',
  'The University of Akron',
  'The Department of Justice',
  'Boy Scouts of America',
  'The Downtown Akron Partnership',
  'Kiwanis Club of Akron',
  'Frontiers International',
  'Summit County Children Services',
  'Joy Park Community Center',
  'Warner Mendenhall Law Firm',
  'The Department of Justice Weed & Seed Programs',
]

const MUSIC_AND_MEDIA = [
  'SOLAR Records',
  'Ichiban! CVE Records',
  'Source Magazine',
  'WZIPFM 88.1',
  'WMVU.ORG',
  'Radio Free Entertainment Network',
  'Wildlife Soundz',
  'Pookie Records',
  '95 South',
  'The Rude Boys',
  'Howard Street Blues Band',
  'Ace & Dee',
  'TrenL',
  'Junkman',
  'Pickadilly Circus',
  'Spanking Molley',
  'Indian Ropeburn',
  'Ace Boogie',
  'Hed Shotz',
  '1-900',
  'Second Power',
  'Struggling Souls',
]

const EVENTS = [
  'The Mecca Stomp High School Step Show',
  'Boy Scouts of America – Annual Dr. Whitney M. Young Awards Dinner',
  'The University of Akron – The May Day Festival',
  'Cleveland Cavaliers Step Show Competition',
  'Greater Akron Easter Talent Showcase',
  'TROOPPNMAC Youth Outreach',
  'Remember the Civics? “Family Affair” Easter Talent Showcase',
  'Fathers & Friends',
  'University of Akron Program Board',
  'Akron Idol – First Night Akron',
  'Stepp in Out For Kids – Children Services Board of Akron',
  'Where are they now Z8s-Event?',
  'Blues Night Akron',
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

// One row of names that drifts sideways. The list is rendered twice so the
// loop is seamless; the copy is hidden from assistive tech. With reduced
// motion the animation is off and the row simply wraps.
function Marquee({ names, reverse = false, className = '' }) {
  const row = (hidden) => (
    <ul className="ctd-marquee-row" aria-hidden={hidden || undefined}>
      {names.map((name) => (
        <li key={name} className="flex items-center whitespace-nowrap">
          <span>{name}</span>
          <span className="mx-6 md:mx-8 h-1.5 w-1.5 rotate-45 bg-gold/50 shrink-0" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`ctd-marquee ${reverse ? 'ctd-marquee-reverse' : ''} ${className}`}>
      <div className="ctd-marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}

export default function Clients() {
  return (
    <section id="clients" className="py-32 bg-ctd-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)' }}
      />

      <div className="section-wrapper relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="text-center mb-16"
        >
          <motion.div variants={fadeUp} className="section-label mb-5">Clients &amp; Partners</motion.div>
          <motion.h2 variants={fadeUp} className="display-heading text-5xl md:text-6xl text-white mb-5">
            Proud To Have{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-warm">Worked With</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="font-body text-white/50 text-lg max-w-xl mx-auto">
            Teams, institutions, labels and artists CTD has produced, promoted and performed for.
          </motion.p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1 }}
        className="relative z-10 space-y-6 mb-20"
      >
        <Marquee names={ORGANIZATIONS} className="font-display text-3xl md:text-4xl font-semibold text-white/85" />
        <Marquee names={MUSIC_AND_MEDIA} reverse className="font-display text-xl md:text-2xl italic text-white/45" />
      </motion.div>

      <div className="section-wrapper relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="card-glass rounded-3xl p-8 md:p-12"
        >
          <div className="grid lg:grid-cols-3 gap-10">
            <div>
              <h3 className="font-display text-3xl font-semibold text-white leading-tight">
                Branded events &amp; partnered promotions
              </h3>
              <div className="gold-divider" />
              <p className="font-body text-sm text-white/50 leading-relaxed">
                Step shows, talent showcases, awards dinners and festivals staged with schools, teams and
                community organizations across Greater Akron.
              </p>
            </div>
            <ul className="lg:col-span-2 grid sm:grid-cols-2 gap-x-10">
              {EVENTS.map((event) => (
                <li
                  key={event}
                  className="flex items-start gap-3 py-3 border-b border-white/5 font-body text-sm text-white/70 leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-gold/60 shrink-0" aria-hidden="true" />
                  {event}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
