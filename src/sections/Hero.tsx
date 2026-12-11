import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  FileText,
  HelpCircle,
  Mail,
  MapPin,
} from 'lucide-react'
import { ParticlePortrait } from '../components/ParticlePortrait'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { scrollToSection } from '../hooks/useLenisScroll'

interface HeroProps {
  bubbleVisible: boolean
  bubbleText: string
  bouncing: boolean
  onTriggerSpeech: (text: string) => void
  onOpenResume: () => void
  onInteractSound: () => void
}

const STICKERS = [
  { label: 'FX', rotate: '-6deg', delay: '0s', tone: 'emerald' },
  { label: 'XAU', rotate: '5deg', delay: '0.4s', tone: 'gold' },
  { label: 'FUT', rotate: '-4deg', delay: '0.8s', tone: 'ink' },
  { label: 'SMC', rotate: '7deg', delay: '1.1s', tone: 'emerald' },
  { label: 'FVG', rotate: '-5deg', delay: '0.3s', tone: 'ink' },
  { label: 'MT5', rotate: '4deg', delay: '0.7s', tone: 'ink' },
  { label: 'M1/M5', rotate: '-7deg', delay: '1.3s', tone: 'gold' },
  { label: 'WEB3', rotate: '6deg', delay: '0.5s', tone: 'ink' },
] as const

function formatIstNow() {
  try {
    const now = new Date()
    const time = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
      .format(now)
      .toLowerCase()
    const weekday = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'long',
    })
      .format(now)
      .toLowerCase()
    return `${time} · ${weekday}`
  } catch {
    return 'ist · global sessions'
  }
}

export function Hero({
  bubbleVisible,
  bubbleText,
  bouncing,
  onTriggerSpeech,
  onOpenResume,
  onInteractSound,
}: HeroProps) {
  const { identity, ama } = PORTFOLIO_DATA
  const [istTime, setIstTime] = useState(formatIstNow)
  const [amaOpen, setAmaOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatIstNow()), 30000)
    return () => window.clearInterval(id)
  }, [])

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
    onTriggerSpeech(`copied ${identity.email} to clipboard.`)
    window.setTimeout(() => setCopied(false), 2400)
  }

  return (
    <section id="hero" className="relative px-4 pt-4 pb-8 sm:px-7 sm:pt-5 sm:pb-10">
      {/* Animated Reference Video Banner */}
      <div className="relative h-[160px] w-full overflow-hidden rounded-[10px] border border-[var(--rule)] bg-[#0b0b0c] sm:h-[224px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster={identity.bannerPoster}
          aria-label="Animated monochrome banner visual"
          className="h-full w-full object-cover object-center"
        >
          <source src={identity.bannerVideoWebm} type="video/webm" />
          <source src={identity.bannerVideoMp4} type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
        />
        <span className="pointer-events-none absolute top-2.5 left-3 rounded border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-zinc-200 uppercase backdrop-blur-sm">
          {identity.title}
        </span>
      </div>

      {/* Overlapping Particle Avatar + Name + Floating Glyphs */}
      <div className="relative -mt-[50px] flex flex-col gap-4 sm:-mt-[58px] sm:flex-row sm:items-end sm:justify-between">
        <div className="relative flex items-end gap-4">
          <div className="relative shrink-0">
            {bubbleVisible && (
              <div
                role="status"
                aria-live="polite"
                className="bubble-in absolute -top-3 left-0 z-20 w-[min(255px,calc(100vw-2.5rem))] -translate-y-full rounded-xl border-[1.5px] border-[var(--ink)] bg-[var(--surface)] px-3.5 py-2 font-hand text-[16px] leading-snug text-[var(--ink)] shadow-md sm:left-[116px] sm:w-[290px] sm:text-[17px]"
              >
                <span>{bubbleText}</span>
                <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-[var(--ink)] align-middle" />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[7px] left-8 h-3 w-3 rotate-45 border-r-[1.5px] border-b-[1.5px] border-[var(--ink)] bg-[var(--surface)] sm:left-5"
                />
              </div>
            )}

            <ParticlePortrait
              src={identity.particleAvatar}
              alt={`${identity.displayName} interactive particle portrait`}
              bouncing={bouncing}
              onClick={() => {
                onInteractSound()
                onTriggerSpeech(
                  'hey — discretionary trader focused on forex, gold (xauusd), futures & smc.'
                )
              }}
            />
          </div>

          <div className="pb-1">
            <h1 className="font-serif text-[34px] leading-[1.02] tracking-[-0.02em] text-[var(--ink)] sm:text-[44px]">
              {identity.lowercaseName}
            </h1>
            <p className="mt-1 font-mono text-[11.5px] text-[var(--muted)] sm:text-[12.5px]">
              {identity.shortRole}
            </p>
          </div>
        </div>

        {/* Floating Sticker Cluster */}
        <div
          aria-hidden="true"
          className="hidden max-w-[205px] flex-wrap justify-end gap-1.5 pb-1 md:flex"
        >
          {STICKERS.map((s) => (
            <span
              key={s.label}
              style={{
                transform: `rotate(${s.rotate})`,
                animationDelay: s.delay,
              }}
              className={`glyph-float inline-flex cursor-default items-center rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.06em] shadow-sm transition-transform duration-200 hover:scale-110 hover:rotate-0 ${
                s.tone === 'emerald'
                  ? 'border-[var(--emerald)]/40 bg-[var(--surface)] text-[var(--emerald)]'
                  : s.tone === 'gold'
                    ? 'border-[var(--gold)]/40 bg-[var(--surface)] text-[var(--gold)]'
                    : 'border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)]'
              }`}
            >
              {s.label}
            </span>
          ))}
        </div>
      </div>

      {/* Introduction */}
      <p className="mt-5 text-[15px] leading-[1.7] text-[var(--ink)]/90">
        {identity.intro}
      </p>

      {/* Specialization Tags */}
      <div
        className="mt-4 flex flex-wrap gap-1.5"
        aria-label="Trading specializations"
      >
        {identity.tags.map((tag) => {
          const isGold = tag.includes('Gold')
          return (
            <span
              key={tag}
              className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                isGold
                  ? 'border-[var(--gold)]/40 bg-[var(--gold-soft)] text-[var(--gold)]'
                  : 'border-[var(--rule)] bg-[var(--surface)] text-[var(--muted)]'
              }`}
            >
              {tag}
            </span>
          )
        })}
      </div>

      {/* 2-Column Metadata Row */}
      <div className="mt-5 grid grid-cols-1 gap-2 border-y border-dashed border-[var(--rule)] py-3 font-mono text-[12px] text-[var(--muted)] sm:grid-cols-2">
        <div className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--faint)]" />
          <span>{istTime} ist</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--faint)]" />
          <span>{identity.location}</span>
        </div>
      </div>

      {/* Action Pills Row */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <a
          href={`mailto:${identity.email}`}
          onClick={() => onInteractSound()}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[12px] text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--ink)]/40"
        >
          <Mail className="h-3.5 w-3.5 text-[var(--emerald)]" />
          <span>{identity.email}</span>
        </a>

        <a
          href={identity.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onInteractSound()}
          className="group relative inline-flex items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[12px] text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--ink)]/40"
        >
          <span>x · {identity.xHandle}</span>
          <ArrowUpRight className="h-3 w-3 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[12px] text-[var(--muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--ink)]/40 hover:text-[var(--ink)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--emerald)]" />
              <span className="text-[var(--emerald)]">copied email</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>copy email</span>
            </>
          )}
        </button>

        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault()
            onInteractSound()
            scrollToSection('about')
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ink)] bg-[var(--ink)] px-3.5 py-1.5 font-mono text-[12px] text-[var(--paper)] transition-all hover:-translate-y-0.5 hover:opacity-90"
        >
          <span>explore my profile</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>

        <button
          type="button"
          onClick={() => {
            onInteractSound()
            onOpenResume()
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--rule)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[12px] text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--ink)]/40"
        >
          <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>résumé</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onInteractSound()
            setAmaOpen((prev) => !prev)
          }}
          aria-expanded={amaOpen}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[12px] transition-all hover:-translate-y-0.5 ${
            amaOpen
              ? 'border-[var(--accent)] bg-[var(--surface-muted)] text-[var(--ink)]'
              : 'border-[var(--rule)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]'
          }`}
        >
          <HelpCircle className="h-3.5 w-3.5" />
          <span>ask me anything</span>
        </button>
      </div>

      {/* Expandable AMA Chips */}
      {amaOpen && (
        <div className="mt-4 rounded-xl border border-dashed border-[var(--rule)] bg-[var(--surface)] p-3.5">
          <p className="font-mono text-[11px] text-[var(--muted)]">
            pick a question. i&apos;ll answer from the portrait up there.
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {ama.map((item) => (
              <button
                key={item.question}
                type="button"
                onClick={() => {
                  onInteractSound()
                  onTriggerSpeech(item.answer)
                }}
                className="cursor-pointer rounded-full border border-[var(--rule)] bg-[var(--paper)] px-3 py-1 font-mono text-[11.5px] text-[var(--ink)] transition-colors hover:border-[var(--ink)]/50 hover:bg-[var(--surface-muted)]"
              >
                {item.question}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
