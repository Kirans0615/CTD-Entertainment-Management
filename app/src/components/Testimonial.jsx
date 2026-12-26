import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

// Supplied by CTD. Real quotes only: keep the wording exactly as given.
const TESTIMONIAL = {
  paragraphs: [
    'I’ve had the privilege of knowing Chris, a true thought leader and broadcasting Professional. His knowledge, authenticity, and passion shine through in everything he does.',
    'Chris has consistently delivered a lasting impact in our local broadcasting industry. I highly recommend his work.',
  ],
  name: 'Aaron Epps',
  role: 'VP, Chase Bank',
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Testimonial() {
  const { paragraphs, name, role } = TESTIMONIAL
  return (
    <section id="testimonial" aria-labelledby="testimonial-heading" className="py-28 md:py-32 bg-ctd-black relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        className="section-wrapper relative z-10 text-center"
      >
        <motion.h2 id="testimonial-heading" variants={fadeUp} className="section-label mb-10">
          Testimonial
        </motion.h2>
        <motion.figure variants={fadeUp} className="max-w-4xl mx-auto">
          <Quote size={40} strokeWidth={1.25} className="text-gold mx-auto mb-8" aria-hidden="true" />
          <blockquote className="font-display italic text-2xl md:text-4xl text-white/90 leading-snug space-y-6">
            {paragraphs.map((text, i) => (
              <p key={text}>
                “{text}
                {i === paragraphs.length - 1 && '”'}
              </p>
            ))}
          </blockquote>
          <figcaption className="mt-10">
            <div className="h-px w-16 bg-gold/50 mx-auto mb-6" />
            <div className="font-body font-medium text-white text-lg">{name}</div>
            <div className="font-body text-sm text-gold/80 tracking-wide mt-1">{role}</div>
          </figcaption>
        </motion.figure>
      </motion.div>
    </section>
  )
}
