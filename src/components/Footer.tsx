import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { scrollToSection } from '../hooks/useLenisScroll'

interface DeskItem {
  id: string
  label: string
  x: number
  y: number
  rot: number
}

const INITIAL_ITEMS: DeskItem[] = [
  { id: 'lamp', label: 'desk lamp', x: 162, y: 12, rot: 4 },
  { id: 'plant', label: 'desk plant', x: 96, y: 16, rot: -5 },
  { id: 'chart', label: 'xauusd setup', x: 108, y: 88, rot: 4 },
  { id: 'keyboard', label: 'execution keyboard', x: 82, y: 162, rot: -2 },
  { id: 'chai', label: 'chai mug', x: 204, y: 132, rot: 6 },
  { id: 'headphones', label: 'session headphones', x: 18, y: 120, rot: -8 },
  { id: 'notebook', label: 'risk rules', x: 22, y: 42, rot: -6 },
]

const HURT_LINES = [
  "hey! don't risk too much on one setup.",
  'easy — wait for bos confirmation first.',
  'careful! protect the downside.',
  'discipline beats impulse.',
]

export function Footer({ onInteractSound }: { onInteractSound: () => void }) {
  const { identity, contact } = PORTFOLIO_DATA
  const [items, setItems] = useState<DeskItem[]>(INITIAL_ITEMS)
  const [lampOn, setLampOn] = useState(false)
  const [plantBloomed, setPlantBloomed] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [keyBubble, setKeyBubble] = useState(false)
  const [charBubble, setCharBubble] = useState<string | null>(null)
  const [hurtSide, setHurtSide] = useState<'left' | 'right' | null>(null)
  const [istClock, setIstClock] = useState('')
  const boxRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef<{
    id: string
    startX: number
    startY: number
    origX: number
    origY: number
    moved: boolean
  } | null>(null)

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date()
        const t = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
          .format(now)
          .toLowerCase()
        const d = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          weekday: 'long',
        })
          .format(now)
          .toLowerCase()
        setIstClock(`${t} · ${d} ist`)
      } catch {
        setIstClock('ist')
      }
    }
    updateClock()
    const id = window.setInterval(updateClock, 30000)
    return () => window.clearInterval(id)
  }, [])

  function triggerCharacterQuote(quote: string, side: 'left' | 'right' = 'left') {
    setCharBubble(quote)
    setHurtSide(side)
    window.setTimeout(() => setHurtSide(null), 380)
  }

  function handlePointerDown(
    e: React.PointerEvent<HTMLDivElement>,
    item: DeskItem
  ) {
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = {
      id: item.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: item.x,
      origY: item.y,
      moved: false,
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = dragRef.current
    if (!d) return
    const dx = e.clientX - d.startX
    const dy = e.clientY - d.startY
    if (Math.hypot(dx, dy) > 4) d.moved = true

    const box = boxRef.current
    const maxW = box ? box.clientWidth - 78 : 260
    const maxH = box ? box.clientHeight - 54 : 185
    const nx = Math.max(4, Math.min(maxW, d.origX + dx))
    const ny = Math.max(4, Math.min(maxH, d.origY + dy))

    setItems((prev) =>
      prev.map((it) => (it.id === d.id ? { ...it, x: nx, y: ny } : it))
    )
  }

  function handlePointerUp(item: DeskItem) {
    const d = dragRef.current
    dragRef.current = null
    if (!d) return

    if (d.moved) {
      if (item.x > 220) {
        onInteractSound()
        const line =
          HURT_LINES[Math.floor(Math.random() * HURT_LINES.length)] ??
          HURT_LINES[0]!
        triggerCharacterQuote(line, item.x > 420 ? 'right' : 'left')
      }
      return
    }

    onInteractSound()
    if (item.id === 'lamp') setLampOn((p) => !p)
    if (item.id === 'plant') setPlantBloomed((p) => !p)
    if (item.id === 'headphones') setMusicOn((p) => !p)
    if (item.id === 'keyboard') {
      setKeyBubble(true)
      window.setTimeout(() => setKeyBubble(false), 1800)
    }
    if (item.id === 'chai') {
      triggerCharacterQuote('session prep: mark htf liquidity, then wait.', 'left')
    }
    if (item.id === 'notebook') {
      triggerCharacterQuote(
        'rule #1: structured setups & controlled exposure only.',
        'left'
      )
    }
    if (item.id === 'chart') {
      triggerCharacterQuote('xauusd: liquidity sweep + fvg confirmation.', 'right')
    }
  }

  function handleTidyUp() {
    onInteractSound()
    setItems(INITIAL_ITEMS)
    setCharBubble(null)
    setLampOn(false)
    setPlantBloomed(false)
    setMusicOn(false)
  }

  return (
    <footer className="px-4 pt-8 pb-8 sm:px-7 sm:pt-10">
      <p className="font-serif text-[25px] leading-snug italic text-[var(--ink)] sm:text-[28px]">
        patience pays. protect the downside :)
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11.5px] text-[var(--muted)]">
        <span>stuff on my desk, roughly</span>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">drag it, click it,</span>
          <button
            type="button"
            onClick={handleTidyUp}
            className="cursor-pointer underline decoration-[var(--faint)] underline-offset-4 hover:text-[var(--ink)]"
          >
            tidy up
          </button>
        </div>
      </div>

      <div
        ref={boxRef}
        className="relative mt-4 h-[235px] w-full overflow-hidden rounded-xl border border-dashed border-[var(--rule)] bg-[var(--surface)] select-none"
      >
        {lampOn && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 left-[135px] h-40 w-44 -rotate-12 bg-gradient-to-b from-amber-300/35 via-amber-200/12 to-transparent blur-sm"
          />
        )}

        <div className="pointer-events-none absolute right-2 bottom-0 flex items-end gap-1 sm:right-4 sm:gap-3">
          <div
            className={`relative transition-transform ${
              hurtSide === 'left' ? 'animate-hurt' : ''
            }`}
          >
            {charBubble && (
              <div className="bubble-in absolute -top-2 right-0 z-20 w-[190px] -translate-y-full rounded-xl border-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5 font-hand text-[14px] leading-snug text-[var(--ink)] shadow-sm sm:right-auto sm:left-0 sm:w-[235px]">
                {charBubble}
              </div>
            )}
            <img
              src={identity.footerLeftCharacter}
              alt="Desk character illustration left"
              loading="lazy"
              className="manga-blend h-[145px] w-auto object-contain sm:h-[185px]"
            />
          </div>
          <div
            className={`hidden transition-transform sm:block ${
              hurtSide === 'right' ? 'animate-hurt' : ''
            }`}
          >
            <img
              src={identity.footerRightCharacter}
              alt="Desk character illustration right"
              loading="lazy"
              className="manga-blend h-[180px] w-auto object-contain"
            />
          </div>
        </div>

        {items.map((item) => (
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            aria-label={item.label}
            title={item.label}
            onPointerDown={(e) => handlePointerDown(e, item)}
            onPointerMove={handlePointerMove}
            onPointerUp={() => handlePointerUp(item)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handlePointerUp(item)
              }
            }}
            style={{
              transform: `translate3d(${item.x}px, ${item.y}px, 0) rotate(${item.rot}deg)`,
            }}
            className="absolute top-0 left-0 z-10 cursor-grab touch-none transition-shadow active:cursor-grabbing"
          >
            {item.id === 'lamp' && (
              <svg width="54" height="62" viewBox="0 0 54 62" fill="none">
                <path
                  d="M16 56H38M27 56V30L14 14L26 8L34 18"
                  stroke="var(--ink)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polygon
                  points="28,16 42,10 46,22 32,24"
                  fill={lampOn ? '#fcd34d' : 'var(--paper)'}
                  stroke="var(--ink)"
                  strokeWidth="1.5"
                />
              </svg>
            )}

            {item.id === 'plant' && (
              <svg width="46" height="62" viewBox="0 0 46 62" fill="none">
                <path
                  d="M14 40H32L29 56H17L14 40Z"
                  fill="var(--paper)"
                  stroke="var(--ink)"
                  strokeWidth="1.5"
                />
                <path
                  d="M23 40V22M23 32C15 30 12 23 16 19C20 20 23 26 23 32ZM23 28C31 26 34 19 30 15C26 16 23 22 23 28Z"
                  stroke="var(--ink)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {plantBloomed && (
                  <g>
                    <circle
                      cx="23"
                      cy="12"
                      r="5"
                      fill="#f472b6"
                      stroke="var(--ink)"
                      strokeWidth="1.2"
                    />
                    <circle cx="23" cy="12" r="2" fill="#fcd34d" />
                  </g>
                )}
              </svg>
            )}

            {item.id === 'chart' && (
              <div className="rounded-md border border-[var(--ink)] bg-[var(--paper)] px-2 py-1.5 shadow-sm">
                <div className="font-mono text-[8px] font-semibold text-[var(--gold)]">
                  XAUUSD · BOS
                </div>
                <svg width="56" height="22" viewBox="0 0 56 22" fill="none">
                  <path
                    d="M2 18L14 11L24 16L36 6L46 10L54 3"
                    stroke="var(--emerald)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            )}

            {item.id === 'keyboard' && (
              <div className="relative">
                {keyBubble && (
                  <span className="bubble-in absolute -top-7 left-2 rounded border border-[var(--ink)] bg-[var(--paper)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink)]">
                    mt5 · execute
                  </span>
                )}
                <svg width="96" height="36" viewBox="0 0 96 36" fill="none">
                  <rect
                    x="2"
                    y="4"
                    width="92"
                    height="28"
                    rx="4"
                    fill="var(--paper)"
                    stroke="var(--ink)"
                    strokeWidth="1.5"
                  />
                  {[10, 22, 34, 46, 58, 70, 82].map((kx) => (
                    <rect
                      key={kx}
                      x={kx}
                      y="10"
                      width="8"
                      height="6"
                      rx="1"
                      stroke="var(--ink)"
                      strokeWidth="1.1"
                    />
                  ))}
                  <rect
                    x="24"
                    y="20"
                    width="48"
                    height="6"
                    rx="1"
                    stroke="var(--ink)"
                    strokeWidth="1.1"
                  />
                </svg>
              </div>
            )}

            {item.id === 'chai' && (
              <svg width="42" height="44" viewBox="0 0 42 44" fill="none">
                <path
                  d="M14 6C14 8 16 9 16 11M22 5C22 7 24 8 24 10"
                  stroke="var(--muted)"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <rect
                  x="8"
                  y="14"
                  width="20"
                  height="22"
                  rx="3"
                  fill="var(--paper)"
                  stroke="var(--ink)"
                  strokeWidth="1.5"
                />
                <path
                  d="M28 18H32C34 18 35 20 35 22C35 24 34 26 32 26H28"
                  stroke="var(--ink)"
                  strokeWidth="1.5"
                />
              </svg>
            )}

            {item.id === 'headphones' && (
              <div className="relative">
                {musicOn && (
                  <span className="animate-note absolute -top-4 left-6 font-mono text-xs text-[var(--emerald)]">
                    ♪
                  </span>
                )}
                <svg width="52" height="48" viewBox="0 0 52 48" fill="none">
                  <path
                    d="M10 28V22C10 13 17 6 26 6C35 6 42 13 42 22V28"
                    stroke="var(--ink)"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="6"
                    y="24"
                    width="8"
                    height="14"
                    rx="3"
                    fill="var(--paper)"
                    stroke="var(--ink)"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="38"
                    y="24"
                    width="8"
                    height="14"
                    rx="3"
                    fill="var(--paper)"
                    stroke="var(--ink)"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            )}

            {item.id === 'notebook' && (
              <div className="rounded border border-[var(--ink)] bg-[var(--paper)] px-2 py-1.5 font-mono text-[8.5px] leading-tight text-[var(--ink)] shadow-sm">
                <div>1. liquidity</div>
                <div>2. fvg / ob</div>
                <div>3. risk first</div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--rule)] pt-4 font-mono text-[11.5px] text-[var(--muted)]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>{contact.copyright}</span>
          <span>·</span>
          <span>{identity.cityLabel}</span>
          <span>·</span>
          <span>{istClock}</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={identity.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--ink)]"
          >
            <span>{identity.xHandle}</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>

          <button
            type="button"
            onClick={() => {
              onInteractSound()
              scrollToSection('hero')
            }}
            className="inline-flex cursor-pointer items-center gap-1 underline decoration-[var(--faint)] underline-offset-4 hover:text-[var(--ink)]"
          >
            <span>back to top</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-dashed border-[var(--rule)] bg-[var(--surface)] p-3.5">
        <p className="font-mono text-[10px] tracking-[0.1em] text-[var(--muted)] uppercase">
          trading risk disclaimer
        </p>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--muted)]">
          {contact.disclaimer}
        </p>
      </div>
    </footer>
  )
}
