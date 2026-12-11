import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { scrollToSection, useActiveSection } from '../hooks/useLenisScroll'
import type { ThemeMode } from '../hooks/useThemeAndSound'

const NAV_IDS = PORTFOLIO_DATA.navigation.map((item) => item.id)

interface NavbarProps {
  theme: ThemeMode
  onToggleTheme: () => void
  soundEnabled: boolean
  onToggleSound: () => void
  onInteractSound: () => void
  onThemeBubble?: (nextTheme: ThemeMode) => void
}

export function Navbar({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onInteractSound,
  onThemeBubble,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { activeId, lockActiveSection } = useActiveSection(NAV_IDS)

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
    onInteractSound()
    setMobileOpen(false)
    lockActiveSection(sectionId)
    scrollToSection(sectionId)
    window.history.replaceState(null, '', `#${sectionId}`)
  }

  return (
    <header className="site-header">
      <div className="mx-auto flex h-full max-w-[760px] items-center justify-between px-4 sm:px-7">
        {/* Left Italic Serif Monogram */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          className="font-serif text-[25px] leading-none italic tracking-tight text-[var(--ink)] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
          aria-label="Manish Borse — Back to top"
        >
          {PORTFOLIO_DATA.identity.monogram}
        </a>

        {/* Right Links + Utility Icons */}
        <div className="flex items-center gap-3 sm:gap-5">
          <nav aria-label="Primary navigation" className="hidden sm:block">
            <ul className="flex items-center gap-4">
              {PORTFOLIO_DATA.navigation
                .filter((item) => item.id !== 'hero')
                .map((item) => {
                  const isActive = activeId === item.id
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleNavClick(e, item.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`relative py-1 text-[13.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded ${
                          isActive
                            ? 'font-medium text-[var(--ink)]'
                            : 'text-[var(--muted)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {item.label}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute right-0 bottom-0 left-0 h-[1.5px] rounded-full bg-[var(--ink)]"
                          />
                        )}
                      </a>
                    </li>
                  )
                })}
            </ul>
          </nav>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-[var(--rule)] sm:inline-block"
          />

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={() => {
              onToggleSound()
            }}
            aria-label={soundEnabled ? 'Mute UI click sounds' : 'Enable UI click sounds'}
            title={soundEnabled ? 'Sound on' : 'Sound muted'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => {
              onInteractSound()
              const nextTheme = theme === 'light' ? 'dark' : 'light'
              onToggleTheme()
              onThemeBubble?.(nextTheme)
            }}
            aria-label={
              theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'
            }
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {theme === 'light' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => {
              onInteractSound()
              setMobileOpen((prev) => !prev)
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] sm:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-dashed border-[var(--rule)] bg-[var(--surface)] px-4 py-3 shadow-lg sm:hidden">
          <ul className="space-y-1">
            {PORTFOLIO_DATA.navigation.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? 'bg-[var(--surface-muted)] font-medium text-[var(--ink)]'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] text-[var(--faint)]">
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}
