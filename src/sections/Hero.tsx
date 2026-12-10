import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { Button } from '../components/Button'
import { HeroStructureGraphic } from '../components/MarketStructureGraphic'
import { PORTFOLIO_DATA } from '../data/portfolio'

export function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const graphicY = useTransform(scrollYProgress, [0, 1], [0, 44])
  const graphicOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35])

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-24 sm:pt-32 sm:pb-28"
    >
      {/* Atmospheric dark institutional background */}
      <div
        aria-hidden="true"
        className="bg-institutional-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-emerald-500/[0.07] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-8%] h-[340px] w-[340px] rounded-full bg-[#C9A86A]/[0.045] blur-[110px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity & Editorial Copy */}
          <div className="lg:col-span-7">
            <motion.div
              {...fadeUp(0.05)}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-300 uppercase">
                {PORTFOLIO_DATA.identity.title}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.12)}
              className="font-display text-4xl font-bold tracking-[-0.04em] text-[#F4F5F7] sm:text-6xl lg:text-[66px] lg:leading-[1.03]"
            >
              {PORTFOLIO_DATA.identity.name}
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="mt-6 max-w-2xl text-base leading-[1.7] text-zinc-300 sm:text-[17px]"
            >
              {PORTFOLIO_DATA.identity.intro}
            </motion.p>

            {/* Specialization Tags */}
            <motion.div
              {...fadeUp(0.27)}
              className="mt-7 flex flex-wrap gap-2"
              aria-label="Trading specializations"
            >
              {PORTFOLIO_DATA.identity.tags.map((tag) => {
                const isGold = tag.includes('Gold')
                return (
                  <span
                    key={tag}
                    className={`inline-flex items-center rounded-lg border px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] transition-colors ${
                      isGold
                        ? 'border-[#C9A86A]/30 bg-[#C9A86A]/[0.07] text-[#E6CFA0]'
                        : 'border-white/[0.09] bg-white/[0.03] text-zinc-300'
                    }`}
                  >
                    {tag}
                  </span>
                )
              })}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...fadeUp(0.34)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button href="#about" variant="primary" size="lg">
                <span>Explore My Profile</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#contact" variant="secondary" size="lg">
                <span>Contact Me</span>
              </Button>
            </motion.div>

            {/* Direct Contact Strip */}
            <motion.div
              {...fadeUp(0.42)}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6 text-xs text-zinc-400 sm:text-[13px]"
            >
              <a
                href={`mailto:${PORTFOLIO_DATA.identity.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-emerald-400"
              >
                <Mail className="h-3.5 w-3.5 text-emerald-400/80" />
                <span className="font-mono">{PORTFOLIO_DATA.identity.email}</span>
              </a>

              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px bg-white/15 sm:inline-block"
              />

              <a
                href={PORTFOLIO_DATA.identity.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <span className="text-zinc-500">X:</span>
                <span className="font-mono text-zinc-200">
                  {PORTFOLIO_DATA.identity.xHandle}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </motion.div>
          </div>

          {/* Right Conceptual Market Structure Schematic */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 24 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    duration: 0.7,
                    delay: 0.22,
                    ease: [0.22, 1, 0.36, 1],
                  },
                })}
            style={
              prefersReducedMotion
                ? undefined
                : { y: graphicY, opacity: graphicOpacity }
            }
            className="lg:col-span-5"
          >
            <HeroStructureGraphic />
          </motion.div>
        </div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          {...fadeUp(0.55)}
          className="mt-14 hidden justify-center sm:flex lg:mt-16"
        >
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-300"
            aria-label="Scroll to About section"
          >
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase">
              Scroll to explore
            </span>
            <motion.span
              animate={
                prefersReducedMotion ? undefined : { y: [0, 4, 0] }
              }
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.02]"
            >
              <ArrowDown className="h-3.5 w-3.5 text-emerald-400/80" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
