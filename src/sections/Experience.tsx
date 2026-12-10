import {
  Award,
  Building2,
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { AnimatedSection } from '../components/AnimatedSection'
import { SectionHeading } from '../components/SectionHeading'
import { PORTFOLIO_DATA } from '../data/portfolio'

export function Experience() {
  const { experience } = PORTFOLIO_DATA

  return (
    <section id="experience" className="relative pt-10 pb-24 sm:pt-12 sm:pb-28">
      <div
        className="section-divider pointer-events-none absolute top-0 right-0 left-0"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index={experience.sectionIndex}
          eyebrow={experience.eyebrow}
          title={experience.title}
          subtitle={experience.subtitle}
        />

        {/* 1. Verified Payout Highlight Card */}
        <AnimatedSection delay={0.06} className="mt-12">
          <div className="relative overflow-hidden rounded-2xl border border-[#C9A86A]/30 bg-gradient-to-br from-[#12141A] via-[#0B0D12] to-[#0E1210] p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#C9A86A]/[0.09] blur-[80px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A86A]/50 to-transparent"
            />

            <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A86A]/35 bg-[#C9A86A]/10 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-[#E6CFA0] uppercase">
                  <Award className="h-3.5 w-3.5" />
                  <span>{experience.payoutHighlight.badge}</span>
                </div>

                <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-display text-4xl font-bold tracking-tight text-[#F4F5F7] tabular-nums sm:text-5xl">
                    {experience.payoutHighlight.amount}
                  </span>
                  <span className="font-display text-lg font-medium text-[#E6CFA0] sm:text-xl">
                    Payout — {experience.payoutHighlight.firm}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {experience.payoutHighlight.note}{' '}
                  <span className="text-zinc-400">
                    {experience.payoutHighlight.disclaimerNote}
                  </span>
                </p>
              </div>

              <div className="shrink-0 rounded-xl border border-white/[0.08] bg-[#080A0E]/90 px-5 py-4 md:text-right">
                <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                  Verification Status
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Documentation Available on Request</span>
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* 2. Risk Management, Prop-Firm Exposure & Professional Highlights */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Risk Management Focus */}
          <AnimatedSection delay={0.08} className="lg:col-span-5">
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                    Risk Management Focus
                  </span>
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                  Capital preservation and strict adherence to funded-account parameters come before trade frequency.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {experience.riskManagement.map((rule) => (
                    <li
                      key={rule}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-sm text-zinc-200"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>

          {/* Prop-Firm Exposure + Professional Highlights */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <AnimatedSection delay={0.12}>
              <div className="surface-card rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                    Prop-Firm Exposure
                  </span>
                  <Building2 className="h-4 w-4 text-[#C9A86A]" />
                </div>
                <p className="mt-2 text-xs text-zinc-500">
                  Practical familiarity with evaluation rules, consistency targets, and instant-funding structures across funded trading environments.
                </p>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                  {experience.propFirms.map((firm) => {
                    const isMffu = firm.includes('MFFU')
                    return (
                      <div
                        key={firm}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-xs font-medium ${
                          isMffu
                            ? 'border-[#C9A86A]/35 bg-[#C9A86A]/[0.07] text-[#F4E6C8]'
                            : 'border-white/[0.08] bg-white/[0.025] text-zinc-200'
                        }`}
                      >
                        <span>{firm}</span>
                        {isMffu && (
                          <span className="ml-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A86A]" />
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.16} className="flex-1">
              <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                      Professional Trading Highlights
                    </span>
                    <Sparkles className="h-4 w-4 text-emerald-400" />
                  </div>

                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {experience.professionalHighlights.map((highlight, idx) => (
                      <li
                        key={highlight}
                        className="rounded-xl border border-white/[0.06] bg-[#080A0E]/80 p-4"
                      >
                        <span className="font-mono text-[10px] text-emerald-400/90">
                          0{idx + 1}
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                          {highlight}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* 3. Crypto & Web3 Experience + Previous Project Exposure */}
        <AnimatedSection delay={0.14} className="mt-10">
          <div className="surface-card rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-6 md:flex-row md:items-end">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-emerald-400 uppercase">
                  <Globe2 className="h-3.5 w-3.5" />
                  <span>Crypto &amp; Web3 Ecosystem Background</span>
                </div>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                  {experience.web3.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {experience.web3.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Verified Web3 Metrics */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {experience.web3.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.07] bg-[#080A0E]/90 p-5"
                >
                  <div className="font-display text-3xl font-bold tracking-tight text-[#F4F5F7] tabular-nums sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-emerald-400">
                    {stat.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Previous Project Exposure Grid */}
            <div className="mt-8 border-t border-white/[0.07] pt-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase">
                  Previous Project Exposure
                </p>
                <span className="font-mono text-[10px] text-zinc-500">
                  9 Ecosystem Projects
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
                {experience.web3.projects.map((project) => (
                  <div
                    key={project}
                    className="flex items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-3 text-center text-xs font-medium text-zinc-300 transition-colors hover:border-white/[0.15] hover:text-white"
                  >
                    {project}
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-zinc-500">
                {experience.web3.projectsNote}
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
