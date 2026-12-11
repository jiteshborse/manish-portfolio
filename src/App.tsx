import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import { BandDivider } from './components/BandDivider'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ResumeModal } from './components/ResumeModal'
import { ScrollProgress } from './components/ScrollProgress'
import { PORTFOLIO_DATA } from './data/portfolio'
import { useLenisScroll } from './hooks/useLenisScroll'
import { useSpeechBubble } from './hooks/useSpeechBubble'
import { useClickSound, useTheme } from './hooks/useThemeAndSound'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Methodology } from './sections/Methodology'
import { Specialization } from './sections/Specialization'

export function App() {
  useLenisScroll()
  const { theme, toggleTheme } = useTheme()
  const { soundEnabled, toggleSound, playClick } = useClickSound()
  const { isVisible, typedText, bouncing, triggerSpeech } = useSpeechBubble()
  const [resumeOpen, setResumeOpen] = useState(false)

  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <Helmet>
          <html lang="en" />
          <title>Manish Borse — Prop Trader | Forex • Gold • Futures</title>
          <meta name="description" content={PORTFOLIO_DATA.identity.intro} />
        </Helmet>

        <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--ink)] focus:px-3.5 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--paper)]"
          >
            Skip to main content
          </a>

          <ScrollProgress />

          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            soundEnabled={soundEnabled}
            onToggleSound={toggleSound}
            onInteractSound={playClick}
            onThemeBubble={(next) =>
              triggerSpeech(
                next === 'dark'
                  ? 'lights off. much easier on the eyes.'
                  : 'lights back on. crisp paper mode.'
              )
            }
          />

          <div className="editorial-frame">
            <main id="main-content">
              <Hero
                bubbleVisible={isVisible}
                bubbleText={typedText}
                bouncing={bouncing}
                onTriggerSpeech={triggerSpeech}
                onOpenResume={() => setResumeOpen(true)}
                onInteractSound={playClick}
              />
              <BandDivider />
              <About />
              <BandDivider />
              <Specialization onInteractSound={playClick} />
              <BandDivider />
              <Methodology />
              <BandDivider />
              <Experience />
              <BandDivider />
              <Contact
                onOpenResume={() => setResumeOpen(true)}
                onInteractSound={playClick}
              />
            </main>

            <BandDivider />
            <Footer onInteractSound={playClick} />
          </div>

          <ResumeModal
            open={resumeOpen}
            onClose={() => setResumeOpen(false)}
            onInteractSound={playClick}
          />
        </div>
      </MotionConfig>
    </HelmetProvider>
  )
}

export default App
