import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Phone,
  Send,
  X,
} from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { PORTFOLIO_DATA } from '../data/portfolio'

function PerforatedStamp({
  src,
  label,
  code,
  maskId,
}: {
  src: string
  label: string
  code: string
  maskId: string
}) {
  const holesX = [6, 14, 22, 30, 38, 46, 54, 62]
  const holesY = [8, 17, 26, 35, 44, 53, 62, 71]

  return (
    <svg viewBox="0 0 68 82" className="h-[78px] w-[66px] drop-shadow-sm">
      <defs>
        <mask id={maskId}>
          <rect x="2" y="2" width="64" height="78" rx="2" fill="white" />
          {holesX.map((cx) => (
            <g key={`tx-${cx}`}>
              <circle cx={cx} cy="2" r="2.2" fill="black" />
              <circle cx={cx} cy="80" r="2.2" fill="black" />
            </g>
          ))}
          {holesY.map((cy) => (
            <g key={`ly-${cy}`}>
              <circle cx="2" cy={cy} r="2.2" fill="black" />
              <circle cx="66" cy={cy} r="2.2" fill="black" />
            </g>
          ))}
        </mask>
      </defs>

      <rect
        x="2"
        y="2"
        width="64"
        height="78"
        fill="#fbfaf7"
        stroke="#d9d4ca"
        strokeWidth="0.8"
        mask={`url(#${maskId})`}
      />
      <image
        href={src}
        x="7"
        y="7"
        width="54"
        height="57"
        preserveAspectRatio="xMidYMid slice"
      />
      <text
        x="10"
        y="16"
        fill="#b4533c"
        fontSize="7.5"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        {code}
      </text>
      <text
        x="34"
        y="74"
        textAnchor="middle"
        fill="#4f4a43"
        fontSize="6.5"
        fontWeight="600"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="0.06em"
      >
        {label}
      </text>
    </svg>
  )
}

export function Contact({
  onOpenResume,
  onInteractSound,
}: {
  onOpenResume: () => void
  onInteractSound: () => void
}) {
  const { contact, identity } = PORTFOLIO_DATA
  const [copied, setCopied] = useState(false)
  const [selectedStampId, setSelectedStampId] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [senderName, setSenderName] = useState('')
  const [sentNotice, setSentNotice] = useState(false)

  const selectedStamp = contact.stamps.find((s) => s.id === selectedStampId)

  async function handleCopyEmail() {
    onInteractSound()
    try {
      await navigator.clipboard.writeText(identity.email)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = identity.email
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2400)
  }

  function handleSendPostcard(e: React.FormEvent) {
    e.preventDefault()
    if (!message.trim()) return
    onInteractSound()

    const subject = encodeURIComponent(
      `Postcard (${selectedStamp?.label ?? 'NOTE'}) from ${senderName.trim() || 'Portfolio Visitor'}`
    )
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${senderName.trim() || 'Portfolio Visitor'}`
    )
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`
    setSentNotice(true)
    window.setTimeout(() => setSentNotice(false), 3500)
  }

  return (
    <section id="contact" className="px-4 py-8 sm:px-7 sm:py-10">
      <SectionHeading
        index={contact.sectionIndex}
        eyebrow={contact.eyebrow}
        title={contact.title}
        subtitle={contact.subtitle}
      />

      {/* Direct Email + X Links + Copy Interaction */}
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={`mailto:${identity.email}`}
          onClick={() => onInteractSound()}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)] bg-[var(--ink)] px-4 py-2 font-mono text-[12px] text-[var(--paper)] transition-transform hover:-translate-y-0.5"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>{identity.email}</span>
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label="Copy email address"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[12px] text-[var(--ink)] transition-transform hover:-translate-y-0.5"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--emerald)]" />
              <span className="text-[var(--emerald)]">copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[var(--muted)]" />
              <span>copy email</span>
            </>
          )}
        </button>

        <a
          href={identity.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onInteractSound()}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[12px] text-[var(--ink)] transition-transform hover:-translate-y-0.5"
        >
          <span>x · {identity.xHandle}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)]" />
        </a>

        <button
          type="button"
          onClick={() => {
            onInteractSound()
            onOpenResume()
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[12px] text-[var(--ink)] transition-transform hover:-translate-y-0.5"
        >
          <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>view résumé</span>
        </button>
      </div>

      {/* Additional Resume Contact Details */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11.5px] text-[var(--muted)]">
        <a
          href={`tel:${identity.phone.replace(/\s+/g, '')}`}
          className="inline-flex items-center gap-1.5 hover:text-[var(--ink)]"
        >
          <Phone className="h-3 w-3 text-[var(--faint)]" />
          <span>{identity.phone}</span>
        </a>
        <span>·</span>
        <a
          href={`mailto:${identity.secondaryEmail}`}
          className="hover:text-[var(--ink)]"
        >
          {identity.secondaryEmail}
        </a>
      </div>

      {/* Professional Interests */}
      <div className="mt-5">
        <p className="mb-2 font-mono text-[10.5px] tracking-[0.08em] text-[var(--faint)] uppercase">
          professional interests
        </p>
        <div className="flex flex-wrap gap-1.5">
          {contact.interests.map((interest) => (
            <span
              key={interest}
              className="rounded-md border border-[var(--rule)] bg-[var(--surface)] px-2.5 py-1 text-[12px] text-[var(--muted)]"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>

      {/* Perforated Stamps Selector */}
      <div className="mt-7">
        <p className="font-mono text-[12px] text-[var(--ink)]">
          or pick a stamp and write me a postcard.
        </p>

        <div
          role="radiogroup"
          aria-label="Choose a postcard stamp"
          className="mt-3.5 flex flex-wrap gap-2.5"
        >
          {contact.stamps.map((stamp) => {
            const isSelected = stamp.id === selectedStampId
            return (
              <button
                key={stamp.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`Select ${stamp.label} stamp`}
                onClick={() => {
                  onInteractSound()
                  setSelectedStampId(isSelected ? null : stamp.id)
                }}
                className={`cursor-pointer rounded-md p-1 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  isSelected
                    ? '-translate-y-1 ring-2 ring-[var(--accent)]'
                    : 'opacity-90 hover:-translate-y-1 hover:opacity-100'
                }`}
              >
                <PerforatedStamp
                  src={stamp.src}
                  label={stamp.label}
                  code={stamp.code}
                  maskId={`stamp-mask-${stamp.id}`}
                />
              </button>
            )
          })}
        </div>
      </div>

      {/* Animated Lined-Paper Postcard Composer */}
      {selectedStamp && (
        <form
          onSubmit={handleSendPostcard}
          className="animate-postcard-open mt-6 rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow)] sm:p-6"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="flex flex-col justify-between sm:border-r sm:border-dashed sm:border-[var(--rule)] sm:pr-6">
              <div>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value.slice(0, 600))}
                  rows={5}
                  placeholder="dear manish, ..."
                  aria-label="Postcard message"
                  className="postcard-lines w-full resize-none bg-transparent font-serif text-[19px] text-[var(--ink)] placeholder:italic placeholder:text-[var(--faint)] focus:outline-none"
                />
              </div>

              <div className="mt-4 flex items-end justify-between gap-3 border-t border-[var(--rule)] pt-2">
                <div className="flex flex-1 items-baseline gap-2">
                  <span className="font-serif text-[16px] italic text-[var(--muted)]">
                    signed,
                  </span>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="your name (optional)"
                    aria-label="Your name"
                    className="w-full bg-transparent font-serif text-[17px] italic text-[var(--ink)] placeholder:text-[var(--faint)] focus:outline-none"
                  />
                </div>
                <span className="font-mono text-[10.5px] text-[var(--faint)] tabular-nums">
                  {message.length}/600
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div className="flex items-start justify-end gap-2">
                <div
                  aria-hidden="true"
                  className="animate-postmark-in mt-3 -mr-4 flex h-[62px] w-[62px] shrink-0 flex-col items-center justify-center rounded-full border border-[var(--ink)]/45 font-mono text-[7.5px] leading-tight text-[var(--ink)]/70 uppercase"
                >
                  <span>POSTED</span>
                  <span className="font-semibold">DEC &apos;26</span>
                  <span>IN</span>
                </div>

                <div key={selectedStamp.id} className="animate-stamp-in shrink-0">
                  <PerforatedStamp
                    src={selectedStamp.src}
                    label={selectedStamp.label}
                    code={selectedStamp.code}
                    maskId={`postcard-active-${selectedStamp.id}`}
                  />
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="border-b border-[var(--rule)] pb-1 font-serif text-[19px] italic text-[var(--ink)]">
                  {identity.lowercaseName}
                </div>
                <div className="border-b border-[var(--rule)] pb-1 font-serif text-[18px] italic text-[var(--muted)]">
                  {identity.cityLabel}
                </div>
                <div className="border-b border-[var(--rule)] pb-1 font-mono text-[11px] text-[var(--faint)]">
                  {identity.shortRole}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--rule)] pt-4">
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={!message.trim()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--ink)] px-3.5 py-2 font-mono text-[12px] text-[var(--paper)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-3.5 w-3.5" />
                <span>post it via email</span>
              </button>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                {sentNotice
                  ? 'opening email client...'
                  : message.trim()
                    ? 'ready to mail'
                    : 'write something first'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                onInteractSound()
                setSelectedStampId(null)
              }}
              className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11.5px] text-[var(--muted)] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              <X className="h-3 w-3" />
              <span>put it away</span>
            </button>
          </div>
        </form>
      )}
    </section>
  )
}
