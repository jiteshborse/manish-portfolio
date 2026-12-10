import { AnimatedSection } from './AnimatedSection'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  return (
    <AnimatedSection
      className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : ''}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-zinc-400 uppercase ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="text-emerald-400">{index}</span>
        <span className="h-3 w-[1px] bg-white/15" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F4F5F7] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-[15px] leading-relaxed text-zinc-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </AnimatedSection>
  )
}
