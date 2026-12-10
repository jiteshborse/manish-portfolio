import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Activity,
  ArrowLeftRight,
  CandlestickChart,
  Clock,
  Coins,
  Layers,
  Monitor,
  Zap,
} from 'lucide-react'
import { AnimatedSection } from '../components/AnimatedSection'
import { SectionHeading } from '../components/SectionHeading'
import { PORTFOLIO_DATA } from '../data/portfolio'

const marketIcons = {
  Forex: ArrowLeftRight,
  'Gold (XAUUSD)': Coins,
  Futures: CandlestickChart,
} as const

export function Specialization() {
  const { specialization } = PORTFOLIO_DATA
  const [selectedTimeframe, setSelectedTimeframe] = useState(
    specialization.timeframes[1]!.code
  )
  const prefersReducedMotion = useReducedMotion()

  const activeTf =
    specialization.timeframes.find((tf) => tf.code === selectedTimeframe) ??
    specialization.timeframes[0]!

  return (
    <section
      id="specialization"
      className="relative pt-10 pb-24 sm:pt-12 sm:pb-28"
    >
      <div
        className="section-divider pointer-events-none absolute top-0 right-0 left-0"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index={specialization.sectionIndex}
          eyebrow={specialization.eyebrow}
          title={specialization.title}
          subtitle={specialization.subtitle}
        />

        {/* Tier 1: Primary Markets */}
        <div className="mt-12">
          <p className="mb-4 font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
            01 // Primary Markets
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {specialization.primaryMarkets.map((market, index) => {
              const Icon =
                marketIcons[market.name as keyof typeof marketIcons] ??
                CandlestickChart
              const isGold = market.accent === 'gold'
              const isEmerald = market.accent === 'emerald'

              return (
                <AnimatedSection
                  key={market.name}
                  delay={index * 0.06}
                  className="h-full"
                >
                  <div className="surface-card group flex h-full flex-col justify-between rounded-2xl p-6 hover:-translate-y-0.5">
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                            isGold
                              ? 'border-[#C9A86A]/30 bg-[#C9A86A]/10 text-[#E6CFA0]'
                              : isEmerald
                                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                                : 'border-white/12 bg-white/[0.04] text-zinc-200'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-zinc-400">
                          {market.ticker}
                        </span>
                      </div>

                      <p className="mt-5 font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                        {market.category}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#F4F5F7]">
                        {market.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {market.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                      <span className="font-mono text-[10px] tracking-[0.1em] text-zinc-500 uppercase">
                        Active Focus
                      </span>
                      <span
                        className={`h-1.5 w-8 rounded-full transition-all duration-300 group-hover:w-12 ${
                          isGold
                            ? 'bg-[#C9A86A]/70'
                            : isEmerald
                              ? 'bg-emerald-400/80'
                              : 'bg-zinc-400/60'
                        }`}
                      />
                    </div>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>

        {/* Tier 2: Trading Style, Preferred Timeframes & Platform */}
        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          {/* Trading Style */}
          <AnimatedSection delay={0.05} className="lg:col-span-4">
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                    02 // Trading Style
                  </span>
                  <Zap className="h-4 w-4 text-emerald-400" />
                </div>

                <div className="mt-5 space-y-4">
                  {specialization.tradingStyles.map((style) => (
                    <div
                      key={style.name}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                    >
                      <h3 className="font-display text-base font-semibold text-[#F4F5F7]">
                        {style.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {style.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Interactive Preferred Timeframes */}
          <AnimatedSection delay={0.1} className="lg:col-span-5">
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                    03 // Preferred Timeframes
                  </span>
                  <Clock className="h-4 w-4 text-[#C9A86A]" />
                </div>

                <div
                  role="tablist"
                  aria-label="Preferred trading timeframes"
                  className="mt-5 grid grid-cols-3 gap-2"
                >
                  {specialization.timeframes.map((tf) => {
                    const isSelected = tf.code === selectedTimeframe
                    return (
                      <button
                        key={tf.code}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedTimeframe(tf.code)}
                        className={`relative rounded-xl border px-3 py-3 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 ${
                          isSelected
                            ? 'border-emerald-500/40 bg-emerald-500/[0.09] text-white'
                            : 'border-white/[0.07] bg-white/[0.02] text-zinc-400 hover:border-white/[0.15] hover:text-zinc-200'
                        }`}
                      >
                        <div className="font-mono text-lg font-semibold tracking-tight">
                          {tf.code}
                        </div>
                        <div className="mt-0.5 text-[11px] text-zinc-400">
                          {tf.label.split(' ')[0]}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-4 min-h-[104px] rounded-xl border border-white/[0.07] bg-[#080A0E]/90 p-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTf.code}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 6 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-medium text-emerald-400">
                          {activeTf.code} — {activeTf.role}
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500 uppercase">
                          Lower TF
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
                        {activeTf.focus}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Trading Platform */}
          <AnimatedSection delay={0.15} className="lg:col-span-3">
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
                    04 // Platform
                  </span>
                  <Monitor className="h-4 w-4 text-zinc-300" />
                </div>

                <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 font-mono text-sm font-bold text-emerald-300">
                  MT5
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-[#F4F5F7]">
                  {specialization.platform.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {specialization.platform.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.06] pt-4 font-mono text-[10px] tracking-[0.12em] text-zinc-500 uppercase">
                Charting &amp; Execution
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Tier 3: Technical Specialization Grid */}
        <AnimatedSection delay={0.12} className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
              05 // Technical Specialization
            </p>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
              <Layers className="h-3.5 w-3.5 text-emerald-400" />
              <span>8 Core Frameworks</span>
            </span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {specialization.technicalSkills.map((skill) => (
              <div
                key={skill.name}
                className="surface-card group rounded-xl p-4 hover:border-emerald-500/30"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] text-emerald-400">
                    {skill.code}
                  </span>
                  <Activity className="h-3.5 w-3.5 text-zinc-600 transition-colors group-hover:text-emerald-400/80" />
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-[#F4F5F7]">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {skill.detail}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
