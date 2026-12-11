import {
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { PORTFOLIO_DATA } from '../data/portfolio'

export function Experience() {
  const { experience } = PORTFOLIO_DATA

  return (
    <section id="experience" className="px-4 py-8 sm:px-7 sm:py-10">
      <SectionHeading
        index={experience.sectionIndex}
        eyebrow={experience.eyebrow}
        title={experience.title}
        subtitle={experience.subtitle}
      />

      {/* 1. Verified Payout Highlight Card */}
      <div className="relative overflow-hidden rounded-xl border border-[var(--gold)]/45 bg-[var(--surface)] p-5 shadow-[var(--card-shadow)]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold)]/40 bg-[var(--gold-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--gold)] uppercase">
          <Award className="h-3 w-3" />
          <span>{experience.payoutHighlight.badge}</span>
        </span>

        <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-serif text-[40px] leading-none tracking-tight text-[var(--ink)] tabular-nums">
              {experience.payoutHighlight.amount}
            </span>
            <span className="text-[16px] font-semibold text-[var(--ink)]">
              Payout — {experience.payoutHighlight.firm}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--emerald)]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Confirmation on request</span>
          </span>
        </div>

        <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--muted)]">
          <strong className="font-medium text-[var(--ink)]">
            {experience.payoutHighlight.note}
          </strong>{' '}
          {experience.payoutHighlight.disclaimerNote}
        </p>
      </div>

      {/* 2. Risk Management + Prop-Firm Exposure + Professional Highlights */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="rounded-xl border border-dashed border-[var(--rule)] bg-[var(--surface)] p-4 sm:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--muted)] uppercase">
              risk management focus
            </h3>
            <ShieldCheck className="h-4 w-4 text-[var(--emerald)]" />
          </div>
          <ul className="mt-3.5 space-y-2">
            {experience.riskManagement.map((rule) => (
              <li
                key={rule}
                className="flex items-center gap-2 text-[13.5px] text-[var(--ink)]/90"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--emerald)]" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 sm:col-span-7">
          <div className="rounded-xl border border-dashed border-[var(--rule)] bg-[var(--surface)] p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--muted)] uppercase">
                prop-firm exposure
              </h3>
              <Building2 className="h-4 w-4 text-[var(--gold)]" />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {experience.propFirms.map((firm) => {
                const isMffu = firm.includes('MFFU')
                return (
                  <span
                    key={firm}
                    className={`rounded-md border px-2.5 py-1 font-mono text-[11.5px] ${
                      isMffu
                        ? 'border-[var(--gold)]/45 bg-[var(--gold-soft)] font-medium text-[var(--ink)]'
                        : 'border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)]/85'
                    }`}
                  >
                    {firm}
                  </span>
                )
              })}
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-dashed border-[var(--rule)] bg-[var(--surface)] p-4">
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--muted)] uppercase">
              professional trading highlights
            </h3>
            <ul className="mt-3 space-y-2">
              {experience.professionalHighlights.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[var(--ink)]/90"
                >
                  <span className="font-mono text-[11px] text-[var(--faint)]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 3. Web3 & Community Stats Strip (Includes unique 1,000+ queries resolved) */}
      <div className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-[26px] leading-none text-[var(--ink)]">
            web3 &amp; community work history
          </h3>
          <span className="font-mono text-[11px] text-[var(--muted)]">
            4+ years ecosystem experience
          </span>
        </div>

        <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">
          {experience.web3.summary}
        </p>

        <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-xl border border-dashed border-[var(--rule)] bg-[var(--surface)] sm:grid-cols-4">
          {experience.web3.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-3.5 ${
                idx < 2 ? 'border-b border-dashed border-[var(--rule)] sm:border-b-0' : ''
              } ${
                idx % 2 === 0
                  ? 'border-r border-dashed border-[var(--rule)]'
                  : ''
              } ${idx < 3 ? 'sm:border-r sm:border-dashed sm:border-[var(--rule)]' : ''}`}
            >
              <div className="font-serif text-[28px] leading-none text-[var(--ink)] tabular-nums">
                {stat.value}
              </div>
              <div className="mt-1.5 font-mono text-[10.5px] font-medium text-[var(--emerald)]">
                {stat.label}
              </div>
              <p className="mt-1 text-[11.5px] leading-snug text-[var(--muted)]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Chronological Work History Feed (Unique PDF Data, Dashed-Divider Editorial Style) */}
      <div className="mt-6 divide-y divide-dashed divide-[var(--rule)] border-y border-dashed border-[var(--rule)]">
        {experience.web3.workHistory.map((job) => (
          <div key={`${job.company}-${job.period}`} className="py-4.5">
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div className="flex items-center gap-2">
                <Briefcase className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]" />
                <h4 className="text-[15.5px] font-semibold text-[var(--ink)]">
                  {job.company}
                </h4>
              </div>
              <span className="font-mono text-[11.5px] text-[var(--muted)] tabular-nums">
                {job.period}
              </span>
            </div>

            <p className="mt-0.5 pl-5.5 font-mono text-[11.5px] italic text-[var(--accent)]">
              {job.role}
            </p>

            <ul className="mt-2.5 space-y-1.5 pl-5.5">
              {job.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2 text-[13.5px] leading-relaxed text-[var(--ink)]/85"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-[var(--faint)]"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 5. Additional Ecosystem Project Exposure */}
      <div className="mt-6 rounded-xl border border-dashed border-[var(--rule)] bg-[var(--surface)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--muted)] uppercase">
            additional ecosystem &amp; project exposure
          </span>
          <div className="flex flex-wrap gap-1.5">
            {experience.web3.capabilities.map((cap) => (
              <span
                key={cap}
                className="font-mono text-[10px] text-[var(--faint)]"
              >
                #{cap.toLowerCase().replace(/\s+/g, '-')}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {experience.web3.additionalProjects.map((project) => (
            <span
              key={project}
              className="rounded-md border border-[var(--rule)] bg-[var(--paper)] px-2.5 py-1 font-mono text-[11.5px] text-[var(--ink)]"
            >
              {project}
            </span>
          ))}
        </div>

        <p className="mt-3 text-[12px] leading-relaxed text-[var(--muted)]">
          {experience.web3.projectsNote}
        </p>
      </div>
    </section>
  )
}
