import { useState } from 'react'
import {
  Activity,
  ArrowLeftRight,
  CandlestickChart,
  Clock,
  Coins,
  Monitor,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { MarketCardVisual } from '../components/MarketStructureGraphic'
import { SectionHeading } from '../components/SectionHeading'
import { PORTFOLIO_DATA } from '../data/portfolio'

const marketIcons = {
  Forex: ArrowLeftRight,
  'Gold (XAUUSD)': Coins,
  Futures: CandlestickChart,
} as const

export function Specialization({
  onInteractSound,
}: {
  onInteractSound: () => void
}) {
  const { specialization } = PORTFOLIO_DATA
  const [selectedTimeframe, setSelectedTimeframe] = useState(
    specialization.timeframes[1]!.code
  )

  const activeTf =
    specialization.timeframes.find((tf) => tf.code === selectedTimeframe) ??
    specialization.timeframes[0]!

  return (
    <section id="specialization" className="px-4 py-8 sm:px-7 sm:py-10">
      <SectionHeading
        index={specialization.sectionIndex}
        eyebrow={specialization.eyebrow}
        title={specialization.title}
        subtitle={specialization.subtitle}
      />

      {/* Skills Pill Cloud (Trading Frameworks + Unique PDF Web3/Ops Skills) */}
      <div>
        <p className="mb-2.5 font-mono text-[11px] tracking-[0.08em] text-[var(--muted)] uppercase">
          technical specialization &amp; core skills
        </p>
        <div className="flex flex-wrap gap-1.5">
          {specialization.technicalSkills.map((skill) => (
            <span
              key={skill.name}
              title={skill.detail}
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--rule)] bg-[var(--surface)] px-2.5 py-1 text-[12.5px] text-[var(--ink)] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[var(--ink)]/40"
            >
              <Activity className="h-3.5 w-3.5 text-[var(--emerald)]" />
              <span className="font-medium">{skill.name}</span>
              <span className="font-mono text-[10px] text-[var(--faint)]">
                {skill.code}
              </span>
            </span>
          ))}

          {specialization.ecosystemSkills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--rule)] bg-[var(--surface)] px-2.5 py-1 text-[12.5px] text-[var(--ink)] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[var(--ink)]/40"
            >
              <Users className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{skill}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2x2 Dashed Cine-Grid (Markets + MT5/Style/Timeframes) */}
      <div className="mt-8">
        <p className="mb-3 font-mono text-[11px] tracking-[0.08em] text-[var(--muted)] uppercase">
          primary markets &amp; execution setup
        </p>

        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-dashed border-[var(--rule)] sm:grid-cols-2">
          {specialization.primaryMarkets.map((market, index) => {
            const Icon =
              marketIcons[market.name as keyof typeof marketIcons] ??
              CandlestickChart
            const isGold = market.accent === 'gold'
            const isEmerald = market.accent === 'emerald'

            return (
              <div
                key={market.name}
                className={`cine-card flex flex-col justify-between p-5 ${
                  index < 2
                    ? 'border-b border-dashed border-[var(--rule)]'
                    : 'border-b border-dashed border-[var(--rule)] sm:border-b-0'
                } ${
                  index % 2 === 0
                    ? 'sm:border-r sm:border-dashed sm:border-[var(--rule)]'
                    : ''
                }`}
              >
                <div>
                  {/* Angled dark structural preview box */}
                  <div
                    className={`relative mb-4 h-[132px] overflow-hidden rounded-lg border border-black/15 p-3 ${
                      isGold
                        ? 'bg-gradient-to-br from-[#231d12] via-[#171410] to-[#0b1220]'
                        : isEmerald
                          ? 'bg-gradient-to-br from-[#10241b] via-[#0e1514] to-[#0b1220]'
                          : 'bg-gradient-to-br from-[#141c2c] via-[#11151f] to-[#0b1220]'
                    }`}
                  >
                    {market.ribbon && (
                      <span className="absolute top-3 -right-7 z-10 rotate-45 bg-[#fcd34d] px-8 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.06em] text-[#1f1d1a] uppercase shadow-sm">
                        {market.ribbon}
                      </span>
                    )}
                    <div className="cine-preview h-full w-full rounded-md border border-white/10 bg-black/35 p-1.5">
                      <MarketCardVisual accent={market.accent} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 text-[17px] font-semibold text-[var(--ink)]">
                      <Icon className="h-4 w-4 text-[var(--muted)]" />
                      <span>{market.name}</span>
                    </h3>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted)]">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isGold ? 'bg-[#d4af37]' : 'bg-[#22c55e]'
                        }`}
                      />
                      <span>{market.ticker}</span>
                    </span>
                  </div>

                  <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
                    {market.category}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink)]/85">
                    {market.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {specialization.tradingStyles.map((style) => (
                    <span
                      key={style.name}
                      className="rounded border border-[var(--rule)] bg-[var(--paper)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted)]"
                    >
                      {style.name}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}

          {/* 4th Cell: MetaTrader 5 (MT5) + Style + Interactive Timeframes */}
          <div className="cine-card flex flex-col justify-between p-5">
            <div>
              <div className="mb-4 rounded-lg border border-[var(--rule)] bg-[var(--paper)] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.08em] text-[var(--muted)] uppercase">
                    <Clock className="h-3.5 w-3.5 text-[var(--gold)]" />
                    <span>preferred timeframes</span>
                  </span>
                  <span className="font-mono text-[10px] text-[var(--faint)]">
                    click to inspect
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Preferred trading timeframes"
                  className="mt-2.5 grid grid-cols-3 gap-1.5"
                >
                  {specialization.timeframes.map((tf) => {
                    const isSelected = tf.code === selectedTimeframe
                    return (
                      <button
                        key={tf.code}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => {
                          onInteractSound()
                          setSelectedTimeframe(tf.code)
                        }}
                        className={`cursor-pointer rounded-md border px-2 py-1.5 text-left font-mono transition-colors ${
                          isSelected
                            ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]'
                            : 'border-[var(--rule)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]'
                        }`}
                      >
                        <div className="text-xs font-semibold">{tf.code}</div>
                        <div className="text-[9.5px] opacity-80">
                          {tf.label.split(' ')[0]}
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-2.5 border-t border-dashed border-[var(--rule)] pt-2">
                  <p className="font-mono text-[11px] font-medium text-[var(--emerald)]">
                    {activeTf.code} — {activeTf.role}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-[var(--muted)]">
                    {activeTf.focus}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-[17px] font-semibold text-[var(--ink)]">
                  <Monitor className="h-4 w-4 text-[var(--muted)]" />
                  <span>{specialization.platform.name}</span>
                </h3>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--emerald)]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>MT5</span>
                </span>
              </div>

              <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
                Scalping · Intraday Trading
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink)]/85">
                {specialization.platform.description}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
              {specialization.tradingStyles.map((style) => (
                <span
                  key={style.name}
                  title={style.detail}
                  className="rounded border border-[var(--rule)] bg-[var(--paper)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--ink)]"
                >
                  {style.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
