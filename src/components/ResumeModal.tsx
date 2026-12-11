import { useEffect } from 'react'
import { Download, ExternalLink, FileText, X } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
  onInteractSound: () => void
}

export function ResumeModal({
  open,
  onClose,
  onInteractSound,
}: ResumeModalProps) {
  const { identity, experience, resume } = PORTFOLIO_DATA

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onInteractSound()
          onClose()
        }
      }}
    >
      <div className="animate-postcard-open flex max-h-[90svh] w-full max-w-[760px] flex-col overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--paper)] text-[var(--ink)] shadow-2xl">
        {/* Sticky Modal Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--rule)] bg-[var(--surface)] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-[var(--emerald)]" />
            <span
              id="resume-modal-title"
              className="font-mono text-[12px] font-medium text-[var(--ink)]"
            >
              Manish_Borse_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={identity.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onInteractSound()}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--rule)] bg-[var(--paper)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
            >
              <ExternalLink className="h-3 w-3" />
              <span className="hidden sm:inline">open pdf</span>
            </a>

            <a
              href={identity.resumePdfUrl}
              download="Manish_Borse_Resume.pdf"
              onClick={() => onInteractSound()}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--ink)] bg-[var(--ink)] px-3 py-1.5 font-mono text-[11px] text-[var(--paper)] transition-opacity hover:opacity-90"
            >
              <Download className="h-3 w-3" />
              <span>download pdf</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onInteractSound()
                onClose()
              }}
              aria-label="Close resume viewer"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--rule)] bg-[var(--paper)] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Formatted Resume Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          {/* Header */}
          <div className="text-center">
            <h2 className="font-serif text-[28px] font-bold tracking-[0.04em] text-[var(--ink)] sm:text-[32px]">
              {identity.name}
            </h2>
            <p className="mt-1 font-mono text-[11.5px] text-[var(--muted)]">
              {identity.phone} · {identity.cityLabel}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
              {identity.secondaryEmail} · {identity.email} · {resume.subtitle}
            </p>
          </div>

          {/* Summary */}
          <div className="mt-6">
            <h3 className="border-b border-[var(--ink)]/50 pb-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink)] uppercase">
              Summary
            </h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--ink)]/90">
              {resume.summary}
            </p>
          </div>

          {/* Skills */}
          <div className="mt-5">
            <h3 className="border-b border-[var(--ink)]/50 pb-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink)] uppercase">
              Skills
            </h3>
            <div className="mt-2.5 space-y-1.5 text-[13px]">
              {resume.skillsTable.map((row) => (
                <div
                  key={row.category}
                  className="grid grid-cols-1 gap-0.5 sm:grid-cols-[92px_1fr] sm:gap-3"
                >
                  <span className="font-semibold text-[var(--ink)]">
                    {row.category}
                  </span>
                  <span className="text-[var(--ink)]/85">{row.items}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="mt-5">
            <h3 className="border-b border-[var(--ink)]/50 pb-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink)] uppercase">
              Experience
            </h3>
            <div className="mt-3 space-y-3.5">
              {experience.web3.workHistory.map((job) => (
                <div key={`${job.company}-${job.period}`}>
                  <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                    <span className="text-[13.5px] font-semibold text-[var(--ink)]">
                      {job.role.replace(' · Remote', '')}, {job.company}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-[12px] italic text-[var(--muted)]">
                    Remote
                  </p>
                  <ul className="mt-1 space-y-1 pl-4">
                    {job.bullets.map((b) => (
                      <li
                        key={b}
                        className="list-disc text-[13px] leading-snug text-[var(--ink)]/85"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Trading Experience */}
          <div className="mt-5">
            <h3 className="border-b border-[var(--ink)]/50 pb-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink)] uppercase">
              Trading Experience
            </h3>
            <div className="mt-2.5">
              <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                <span className="text-[13.5px] font-semibold text-[var(--ink)]">
                  {resume.tradingExperience.role}
                </span>
                <span className="font-mono text-[11px] text-[var(--muted)]">
                  {resume.tradingExperience.context}
                </span>
              </div>
              <p className="text-[12px] italic text-[var(--muted)]">
                {resume.tradingExperience.propFirms}
              </p>
              <ul className="mt-1 space-y-1 pl-4">
                {resume.tradingExperience.bullets.map((b) => (
                  <li
                    key={b}
                    className="list-disc text-[13px] leading-snug text-[var(--ink)]/85"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Achievements */}
          <div className="mt-5">
            <h3 className="border-b border-[var(--ink)]/50 pb-1 font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ink)] uppercase">
              Achievements
            </h3>
            <ul className="mt-2 space-y-1.5 pl-4">
              {resume.achievements.map((item) => (
                <li
                  key={item.label}
                  className="list-disc text-[13px] leading-snug text-[var(--ink)]/85"
                >
                  <strong className="font-semibold text-[var(--ink)]">
                    {item.label}:
                  </strong>{' '}
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
