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
      <strong
        key={idx}
        className="ink-underline font-medium text-[var(--ink)]"
      >
        {part.highlight}
      </strong>
    )
  )
}

export function About() {
  const { about } = PORTFOLIO_DATA

  return (
    <section id="about" className="px-4 py-8 sm:px-7 sm:py-10">
      <SectionHeading
        index={about.sectionIndex}
        eyebrow={about.eyebrow}
        title={about.title}
      />

      <ul className="space-y-4">
        {about.paragraphs.map((paragraph, index) => (
          <li
            key={index}
            className="flex items-start gap-3 text-[15px] leading-[1.72] text-[var(--ink)]/90"
          >
            <span
              aria-hidden="true"
              className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--muted)]"
            />
            <span>{highlightKeyPhrases(paragraph)}</span>
          </li>
        ))}
      </ul>

      {/* Compact 2x2 Attribute Strip */}
      <div className="mt-7 grid grid-cols-1 overflow-hidden rounded-xl border border-dashed border-[var(--rule)] bg-[var(--surface)] sm:grid-cols-2">
        {about.attributes.map((attr, idx) => (
          <div
            key={attr.label}
            className={`px-4 py-3 ${
              idx < 2 ? 'border-b border-dashed border-[var(--rule)]' : ''
            } ${idx === 2 ? 'border-b border-dashed border-[var(--rule)] sm:border-b-0' : ''} ${
              idx % 2 === 0 ? 'sm:border-r sm:border-dashed sm:border-[var(--rule)]' : ''
            }`}
          >
            <p className="font-mono text-[10px] tracking-[0.1em] text-[var(--faint)] uppercase">
              {attr.label}
            </p>
            <p className="mt-0.5 text-[13.5px] font-medium text-[var(--ink)]">
              {attr.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
