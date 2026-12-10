import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { scrollToSection, useActiveSection } from '../hooks/useLenisScroll'

const NAV_IDS = PORTFOLIO_DATA.navigation.map((item) => item.id)

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { activeId, lockActiveSection } = useActiveSection(NAV_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) {
    e.preventDefault()
    setMobileOpen(false)
    lockActiveSection(sectionId)
    scrollToSection(sectionId)
    window.history.replaceState(null, '', `#${sectionId}`)
  }

  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'border-white/[0.1] bg-[#090B10]/85 shadow-[0_14px_40px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl'
              : 'border-white/[0.06] bg-[#090B10]/60 backdrop-blur-md'
          }`}
        >
          {/* Identity Brand Mark */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="group flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] font-display text-xs font-bold tracking-tight text-white transition-colors group-hover:border-emerald-500/40">
              {PORTFOLIO_DATA.identity.monogram}
              <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <div className="flex flex-col">
              <span className="font-display text-xs font-semibold tracking-[0.06em] text-[#F4F5F7] uppercase sm:text-[13px]">
                {PORTFOLIO_DATA.identity.displayName}
              </span>
              <span className="hidden font-mono text-[10px] tracking-[0.08em] text-zinc-500 uppercase sm:block">
                Prop Trader
              </span>
            </div>
          </a>

          {/* Desktop Navigation Pills */}
          <ul className="hidden items-center gap-1 lg:flex">
            {PORTFOLIO_DATA.navigation.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 ${
                      isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-lg border border-white/[0.1] bg-white/[0.07]"
                      />
                    )}
                    <span className="font-mono text-[10px] text-emerald-400/80">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href={PORTFOLIO_DATA.identity.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 rounded-lg border border-white/[0.09] bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/20 hover:text-white sm:inline-flex"
            >
              <span>{PORTFOLIO_DATA.identity.xHandle}</span>
              <ArrowUpRight className="h-3 w-3 text-zinc-400" />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="hidden rounded-lg bg-[#F4F5F7] px-3.5 py-1.5 text-xs font-semibold text-[#060709] transition-colors hover:bg-white sm:inline-flex"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/[0.08] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Responsive Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B0D12]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <ul className="space-y-1">
                {PORTFOLIO_DATA.navigation.map((item) => {
                  const isActive = activeId === item.id
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-white/[0.07] text-white'
                            : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs text-emerald-400">
                            {item.index}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/[0.08] pt-3">
                <a
                  href={`mailto:${PORTFOLIO_DATA.identity.email}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-zinc-200"
                >
                  Email
                </a>
                <a
                  href={PORTFOLIO_DATA.identity.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1 rounded-xl bg-[#F4F5F7] px-3 py-2.5 text-xs font-semibold text-[#060709]"
                >
                  <span>X Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
