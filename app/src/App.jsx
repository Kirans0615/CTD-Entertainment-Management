import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Roster from './components/Roster'
import Stats from './components/Stats'
import Process from './components/Process'
import Clients from './components/Clients'
import Testimonial from './components/Testimonial'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-ctd-black min-h-screen overflow-x-clip">
        <a href="#about" className="skip-link font-body text-sm">Skip to content</a>
        <Nav />
        <main>
          <Hero />
          <About />
          <Services />
          <Roster />
          <Stats />
          <Process />
          <Clients />
          <Testimonial />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
