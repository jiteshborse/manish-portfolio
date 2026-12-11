interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  subtitle?: string
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-6">
      <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-[var(--faint)] uppercase">
        <span className="text-[var(--emerald)]">{index}</span>
        <span>/</span>
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-serif text-[32px] leading-[1.08] tracking-[-0.015em] text-[var(--ink)] sm:text-[36px]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[var(--muted)]">
          {subtitle}
        </p>
      )}
    </div>
  )
}
