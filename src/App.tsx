import { MotionConfig } from 'framer-motion'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { PORTFOLIO_DATA } from './data/portfolio'
import { useLenisScroll } from './hooks/useLenisScroll'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Methodology } from './sections/Methodology'
import { Specialization } from './sections/Specialization'

export function App() {
  useLenisScroll()

  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <Helmet>
          <html lang="en" />
          <title>Manish Borse — Prop Trader | Forex • Gold • Futures</title>
          <meta
            name="description"
            content={PORTFOLIO_DATA.identity.intro}
          />
        </Helmet>

        <div className="relative min-h-screen bg-[#060709] text-[#F4F5F7]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
          >
            Skip to main content
          </a>

          <ScrollProgress />
          <Navbar />

          <main id="main-content">
            <Hero />
            <About />
            <Specialization />
            <Methodology />
            <Experience />
            <Contact />
          </main>

          <Footer />
        </div>
      </MotionConfig>
    </HelmetProvider>
  )
}

export default App
