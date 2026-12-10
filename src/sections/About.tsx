import { UserRound } from 'lucide-react'
import { AnimatedSection } from '../components/AnimatedSection'
import { SectionHeading } from '../components/SectionHeading'
import { PORTFOLIO_DATA } from '../data/portfolio'

function highlightKeyPhrases(text: string) {
  const targets = [
    'Forex and Gold (XAUUSD)',
    'Smart Money Concepts (SMC)',
    'Fair Value Gaps (FVG)',
    'patience, disciplined execution, capital preservation and consistent risk management',
    'over four years of experience in the Crypto and Web3 ecosystem',
  ]

  let parts: (string | { highlight: string })[] = [text]

  for (const phrase of targets) {
    parts = parts.flatMap((part) => {
      if (typeof part !== 'string') return [part]
      const idx = part.indexOf(phrase)
      if (idx === -1) return [part]
      const before = part.slice(0, idx)
      const after = part.slice(idx + phrase.length)
      return [
        ...(before ? [before] : []),
        { highlight: phrase },
        ...(after ? [after] : []),
      ]
    })
  }

  return parts.map((part, idx) =>
    typeof part === 'string' ? (
      <span key={idx}>{part}</span>
    ) : (
      <span key={idx} className="font-medium text-[#F4F5F7]">
        {part.highlight}
      </span>
    )
  )
}

export function About() {
  const { about, identity } = PORTFOLIO_DATA

  return (
    <section id="about" className="relative pt-8 pb-24 sm:pt-10 sm:pb-28">
      <div
        className="section-divider pointer-events-none absolute top-0 right-0 left-0"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Bespoke Portrait Frame (Replaceable with real photo) */}
          <AnimatedSection className="lg:col-span-5">
            <div className="surface-card relative overflow-hidden rounded-2xl p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#080A0E]">
                {identity.portraitUrl ? (
                  <img
                    src={identity.portraitUrl}
                    alt={`${identity.displayName} — Prop Trader`}
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="bg-fine-grid relative flex h-full w-full flex-col justify-between p-6">
                    {/* Subtle corner registration crosshairs */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(16,185,129,0.11),transparent_62%)]"
                    />
                    <div className="relative flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                      <span>ID // 01-MB</span>
                      <span className="inline-flex items-center gap-1.5 text-emerald-400/90">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        PROFILE
                      </span>
                    </div>

                    {/* Monogram & Portrait Placeholder Core */}
                    <div className="relative my-auto flex flex-col items-center text-center">
                      <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.03] shadow-inner sm:h-32 sm:w-32">
                        <span className="font-display text-3xl font-bold tracking-tight text-white/90 sm:text-4xl">
                          {identity.monogram}
                        </span>
                        <span
                          aria-hidden="true"
                          className="absolute -right-1.5 -bottom-1.5 flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-[#0C0E13] text-emerald-400"
                        >
                          <UserRound className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <p className="mt-5 font-display text-base font-semibold tracking-tight text-[#F4F5F7]">
                        {identity.displayName}
                      </p>
                      <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-zinc-400 uppercase">
                        Forex • Gold • Futures
                      </p>
                      <p className="mt-4 max-w-[230px] rounded-md border border-white/[0.07] bg-white/[0.02] px-3 py-1.5 font-mono text-[10px] text-zinc-500">
                        Portrait placeholder — ready for verified photograph
                      </p>
                    </div>

                    {/* Footer telemetry bar */}
                    <div className="relative flex items-center justify-between border-t border-white/[0.07] pt-4 font-mono text-[10px] tracking-[0.1em] text-zinc-500 uppercase">
                      <span>SMC • LIQUIDITY</span>
                      <span className="text-[#C9A86A]">XAUUSD / FX</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </AnimatedSection>

          {/* Right Column: Editorial Bio */}
          <div className="lg:col-span-7">
            <SectionHeading
              index={about.sectionIndex}
              eyebrow={about.eyebrow}
              title={about.title}
            />

            <AnimatedSection delay={0.08} className="mt-8 space-y-5">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-[1.78] text-zinc-400 sm:text-base"
                >
                  {highlightKeyPhrases(paragraph)}
                </p>
              ))}
            </AnimatedSection>

            {/* Key Profile Attributes */}
            <AnimatedSection
              delay={0.14}
              className="mt-10 grid gap-3 sm:grid-cols-2"
            >
              {about.attributes.map((attr) => (
                <div
                  key={attr.label}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-white/[0.14]"
                >
                  <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                    {attr.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F4F5F7]">
                    {attr.value}
                  </p>
                </div>
              ))}
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
