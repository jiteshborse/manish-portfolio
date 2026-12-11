import { Check, Compass, Crosshair, Quote, Shield } from 'lucide-react'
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

  return (
    <section id="methodology" className="px-4 py-8 sm:px-7 sm:py-10">
      <SectionHeading
        index={methodology.sectionIndex}
        eyebrow={methodology.eyebrow}
        title={methodology.title}
        subtitle={methodology.subtitle}
      />

      <div className="divide-y divide-dashed divide-[var(--rule)] rounded-xl border border-dashed border-[var(--rule)] bg-[var(--surface)]">
        {methodology.stages.map((stage) => {
          const Icon = stageIcons[stage.key]
          const isPhilosophy = stage.key === 'C'

          return (
            <div
              key={stage.key}
              className="grid gap-5 p-5 sm:grid-cols-12 sm:gap-6 sm:p-6"
            >
              {/* Left: Stage Meta + Conceptual Diagram */}
              <div className="sm:col-span-5">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                      isPhilosophy
                        ? 'border-[var(--gold)]/40 bg-[var(--gold-soft)] text-[var(--gold)]'
                        : 'border-[var(--emerald)]/40 bg-[var(--emerald-soft)] text-[var(--emerald)]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10.5px] tracking-[0.1em] text-[var(--muted)] uppercase">
                      {stage.key}. {stage.step}
                    </p>
                    <h3 className="text-[16px] font-semibold text-[var(--ink)]">
                      {stage.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-2 font-mono text-[11px] text-[var(--muted)]">
                  {stage.subtitle}
                </p>

                <div className="mt-3 rounded-lg border border-[var(--rule)] bg-[var(--paper)] p-2.5">
                  <MethodologyStageVisual stage={stage.key} />
                </div>
              </div>

              {/* Right: Stage Steps or Philosophy Quote */}
              <div className="flex flex-col justify-center sm:col-span-7">
                {stage.items && (
                  <ul className="space-y-2.5">
                    {stage.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[var(--ink)]/90"
                      >
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[var(--emerald)]/35 bg-[var(--emerald-soft)] text-[var(--emerald)]">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {stage.quote && (
                  <div className="space-y-3.5">
                    <blockquote className="rounded-lg border border-dashed border-[var(--gold)]/45 bg-[var(--gold-soft)] p-4">
                      <Quote className="mb-1.5 h-4 w-4 text-[var(--gold)]" />
                      <p className="font-serif text-[21px] leading-snug italic text-[var(--ink)] sm:text-[23px]">
                        &ldquo;{stage.quote}&rdquo;
                      </p>
                    </blockquote>

                    {stage.pillars && (
                      <ul className="space-y-1.5">
                        {stage.pillars.map((pillar) => (
                          <li
                            key={pillar}
                            className="flex items-center gap-2 font-mono text-[11.5px] text-[var(--muted)]"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                            <span>{pillar}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
