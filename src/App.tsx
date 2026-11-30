import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HeroSection from '@/sections/HeroSection'
import ResearchSection from '@/sections/ResearchSection'
import PublicationsSection from '@/sections/PublicationsSection'
import { useActiveSection } from '@/hooks/useActiveSection'
import deer from '@/imports/iitm-deer.png'

const SECTION_IDS = ['home', 'research', 'publications']

export default function App() {
  const active = useActiveSection(SECTION_IDS)
  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="campus-background" aria-hidden="true">
        <img src={deer} alt="" draggable={false} width="2172" height="724" />
      </div>
      <Navbar active={active} />
      <main id="main" className="reading-sheet" tabIndex={-1}>
        <HeroSection />
        <ResearchSection />
        <PublicationsSection />
        <section id="updates" className="section" aria-labelledby="updates-heading">
          <h2 id="updates-heading" className="section-heading">Updates</h2>
          <div className="news-item">
            <time dateTime="2026-01">Jan 2026</time>
            {/* <p>Joined IIT Madras as a Doctoral Research Scholar.</p> */}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
