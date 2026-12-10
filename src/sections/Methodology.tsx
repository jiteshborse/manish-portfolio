import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Check, Compass, Crosshair, Quote, Shield } from 'lucide-react'
import { AnimatedSection } from '../components/AnimatedSection'
import { MethodologyStageVisual } from '../components/MarketStructureGraphic'
import { SectionHeading } from '../components/SectionHeading'
import { PORTFOLIO_DATA } from '../data/portfolio'

const stageIcons = {
  A: Compass,
  B: Crosshair,
  C: Shield,
} as const

export function Methodology() {
  const { methodology } = PORTFOLIO_DATA
  const prefersReducedMotion = useReducedMotion()
  const timelineRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  })

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="methodology" className="relative pt-10 pb-24 sm:pt-12 sm:pb-28">
      <div
        className="section-divider pointer-events-none absolute top-0 right-0 left-0"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index={methodology.sectionIndex}
          eyebrow={methodology.eyebrow}
          title={methodology.title}
          subtitle={methodology.subtitle}
        />

        <div ref={timelineRef} className="relative mt-14">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[22px] right-[16%] left-[16%] hidden h-px bg-white/[0.08] lg:block"
          >
            {!prefersReducedMotion && (
              <motion.div
                style={{ scaleX: lineScaleX }}
                className="h-full origin-left bg-gradient-to-r from-emerald-400/70 via-emerald-400 to-[#C9A86A]/80"
              />
            )}
          </div>

          <div className="relative grid gap-6 lg:grid-cols-3 lg:gap-6">
            {/* Mobile Vertical Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 bottom-6 left-[21px] w-px bg-gradient-to-b from-emerald-500/40 via-white/10 to-[#C9A86A]/40 lg:hidden"
            />

            {methodology.stages.map((stage, index) => {
              const Icon = stageIcons[stage.key]
              const isPhilosophy = stage.key === 'C'

              return (
                <AnimatedSection
                  key={stage.key}
                  delay={index * 0.08}
                  className="relative flex flex-col"
                >
                  {/* Stage Node Header */}
                  <div className="mb-5 flex items-center gap-3.5 lg:flex-col lg:items-start lg:gap-4">
                    <div
                      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-[#0A0C10] ${
                        isPhilosophy
                          ? 'border-[#C9A86A]/40 text-[#E6CFA0]'
                          : 'border-emerald-500/35 text-emerald-400'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-emerald-400 uppercase">
                        {stage.key}.
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.12em] text-zinc-500 uppercase">
                        {stage.step}
                      </span>
                    </div>
                  </div>

                  {/* Stage Card */}
                  <div
                    className={`surface-card flex flex-1 flex-col justify-between rounded-2xl p-6 ${
                      isPhilosophy ? 'border-[#C9A86A]/20' : ''
                    }`}
                  >
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F5F7]">
                        {stage.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-zinc-400">
                        {stage.subtitle}
                      </p>

                      {/* Abstract Market Structure Diagram */}
                      <div className="mt-5 rounded-xl border border-white/[0.06] bg-[#07090D] p-3">
                        <MethodologyStageVisual stage={stage.key} />
                      </div>

                      {/* Stage A & B Checklist */}
                      {stage.items && (
                        <ul className="mt-5 space-y-3">
                          {stage.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                            >
                              <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                                <Check className="h-2.5 w-2.5" />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Stage C Philosophy Quote */}
                      {stage.quote && (
                        <div className="mt-5 space-y-4">
                          <blockquote className="relative rounded-xl border border-[#C9A86A]/25 bg-[#C9A86A]/[0.05] p-4">
                            <Quote className="mb-2 h-4 w-4 text-[#C9A86A]/80" />
                            <p className="font-display text-[15px] leading-relaxed font-medium text-[#F4F5F7]">
                              &ldquo;{stage.quote}&rdquo;
                            </p>
                          </blockquote>

                          {stage.pillars && (
                            <ul className="space-y-2.5 pt-1">
                              {stage.pillars.map((pillar) => (
                                <li
                                  key={pillar}
                                  className="flex items-center gap-2.5 text-xs text-zinc-400"
                                >
                                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A86A]" />
                                  <span>{pillar}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 font-mono text-[10px] tracking-[0.12em] text-zinc-500 uppercase">
                      <span>Process Step {stage.key}</span>
                      <span
                        className={
                          isPhilosophy ? 'text-[#C9A86A]' : 'text-emerald-400/90'
                        }
                      >
                        {stage.key === 'A'
                          ? 'Structure'
                          : stage.key === 'B'
                            ? 'Execution'
                            : 'Discipline'}
                      </span>
                    </div>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
