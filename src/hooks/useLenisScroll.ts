import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'

const NAV_OFFSET = 76
const ACTIVATION_LINE = 150

let lenisInstance: Lenis | null = null

export function scrollToSection(id: string) {
  const target = document.getElementById(id)
  if (!target) return

  if (lenisInstance) {
    // Lenis automatically subtracts CSS `scroll-margin-top` (76px) on Element targets.
    lenisInstance.scrollTo(id === 'hero' ? 0 : target, {
      offset: 0,
      duration: 0.9,
    })
  } else {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const top =
      id === 'hero'
        ? 0
        : Math.max(
            0,
            target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
          )
    window.scrollTo({
      top,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }
}

export function useLenisScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    })

    lenisInstance = lenis

    let rafId = 0
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    // Handle any in-page anchor click not already handled by Navbar
    function handleAnchorClick(event: MouseEvent) {
      if (event.defaultPrevented) return
      const targetEl = event.target as HTMLElement | null
      const anchor = targetEl?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const sectionId = hash.slice(1)
      const destination = document.getElementById(sectionId)
      if (!destination) return

      event.preventDefault()
      scrollToSection(sectionId)
      window.history.replaceState(null, '', hash)
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      cancelAnimationFrame(rafId)
      lenis.destroy()
      if (lenisInstance === lenis) {
        lenisInstance = null
      }
    }
  }, [])
}

export function useActiveSection(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'hero')
  const lockedTargetRef = useRef<{ id: string; until: number } | null>(null)

  const lockActiveSection = useCallback((id: string) => {
    setActiveId(id)
    lockedTargetRef.current = {
      id,
      until: performance.now() + 950,
    }
  }, [])

  useEffect(() => {
    let rafId = 0

    const updateActive = () => {
      rafId = 0
      const lock = lockedTargetRef.current
      if (lock && performance.now() < lock.until) {
        return
      }
      lockedTargetRef.current = null

      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (docHeight - scrollBottom <= 24 && sectionIds.length > 0) {
        setActiveId(sectionIds[sectionIds.length - 1]!)
        return
      }

      let current = sectionIds[0] ?? 'hero'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= ACTIVATION_LINE) {
          current = id
        }
      }

      setActiveId(current)
    }

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActive)
      }
    }

    updateActive()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [sectionIds])

  return { activeId, lockActiveSection }
}
