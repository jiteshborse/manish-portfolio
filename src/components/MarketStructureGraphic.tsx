import { motion, useReducedMotion } from 'framer-motion'

export function HeroStructureGraphic() {
  const prefersReducedMotion = useReducedMotion()

  const candles = [
    { x: 46, high: 224, low: 274, open: 256, close: 236, bull: true },
    { x: 76, high: 204, low: 252, open: 236, close: 214, bull: true },
    { x: 106, high: 208, low: 248, open: 216, close: 240, bull: false },
    { x: 136, high: 228, low: 278, open: 240, close: 268, bull: false },
    { x: 166, high: 254, low: 306, open: 268, close: 294, bull: false }, // liquidity sweep below SSL
    { x: 196, high: 218, low: 292, open: 286, close: 228, bull: true }, // strong displacement
    { x: 226, high: 170, low: 232, open: 226, close: 178, bull: true }, // FVG + BOS
    { x: 256, high: 152, low: 196, open: 178, close: 162, bull: true },
    { x: 286, high: 160, low: 212, open: 166, close: 202, bull: false }, // retrace into FVG
    { x: 316, high: 134, low: 208, open: 198, close: 144, bull: true },
    { x: 346, high: 102, low: 152, open: 144, close: 112, bull: true },
    { x: 376, high: 88, low: 130, open: 112, close: 96, bull: true },
  ]

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A0C10]/90 p-5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md">
      {/* Top specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      {/* Schematic header (explicitly conceptual, zero fake prices) */}
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
          <span className="font-mono text-[11px] tracking-[0.12em] text-zinc-300 uppercase">
            SMC Structural Schematic
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.1em] text-zinc-500 uppercase">
          Conceptual Model • M15 / M5
        </span>
      </div>

      <svg
        viewBox="0 0 430 330"
        className="h-auto w-full select-none"
        role="img"
        aria-label="Conceptual Smart Money Concepts market structure diagram illustrating liquidity sweep, Break of Structure, and Fair Value Gap"
      >
        <defs>
          <linearGradient id="fvgGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id="obGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C9A86A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#C9A86A" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Subtle reference grid */}
        {[70, 130, 190, 250].map((y) => (
          <line
            key={y}
            x1="20"
            y1={y}
            x2="410"
            y2={y}
            stroke="rgba(255,255,255,0.04)"
            strokeDasharray="3 4"
          />
        ))}

        {/* FVG Imbalance Zone */}
        <rect
          x="196"
          y="186"
          width="176"
          height="32"
          rx="2"
          fill="url(#fvgGrad)"
          stroke="rgba(16,185,129,0.28)"
          strokeWidth="0.8"
        />
        <text
          x="366"
          y="205"
          textAnchor="end"
          fill="#6EE7B7"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.08em"
        >
          FVG ZONE
        </text>

        {/* Order Block / Sweep Origin */}
        <rect
          x="154"
          y="258"
          width="148"
          height="34"
          rx="2"
          fill="url(#obGrad)"
          stroke="rgba(201,168,106,0.25)"
          strokeWidth="0.8"
        />
        <text
          x="296"
          y="278"
          textAnchor="end"
          fill="#D9BC84"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.08em"
        >
          DEMAND / OB
        </text>

        {/* BOS Reference Line */}
        <line
          x1="76"
          y1="204"
          x2="310"
          y2="204"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <rect
          x="238"
          y="150"
          width="48"
          height="16"
          rx="3"
          fill="#0C0E13"
          stroke="rgba(16,185,129,0.4)"
          strokeWidth="0.8"
        />
        <text
          x="262"
          y="161"
          textAnchor="middle"
          fill="#34D399"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.08em"
        >
          BOS
        </text>

        {/* Liquidity Sweep Line (SSL) */}
        <line
          x1="36"
          y1="276"
          x2="210"
          y2="276"
          stroke="rgba(201,168,106,0.42)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <text
          x="42"
          y="293"
          fill="#C9A86A"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.08em"
        >
          SSL SWEEP
        </text>

        {/* Candlestick silhouettes */}
        {candles.map((c, idx) => {
          const top = Math.min(c.open, c.close)
          const height = Math.max(Math.abs(c.close - c.open), 6)
          const stroke = c.bull ? '#10B981' : '#525866'
          const fill = c.bull ? 'rgba(16, 185, 129, 0.24)' : 'rgba(82, 88, 102, 0.22)'

          return (
            <motion.g
              key={c.x}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : 0.25 + idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <line
                x1={c.x}
                y1={c.high}
                x2={c.x}
                y2={c.low}
                stroke={stroke}
                strokeWidth="1.2"
              />
              <rect
                x={c.x - 6}
                y={top}
                width="12"
                height={height}
                rx="1.5"
                fill={fill}
                stroke={stroke}
                strokeWidth="1.2"
              />
            </motion.g>
          )
        })}

        {/* Highlight circle on Liquidity Sweep */}
        <circle
          cx="166"
          cy="302"
          r="9"
          fill="none"
          stroke="#C9A86A"
          strokeWidth="1"
          strokeOpacity="0.65"
        />

        {/* Structural narrative path */}
        <motion.path
          d="M 46 246 L 76 212 L 166 296 L 226 178 L 286 198 L 376 96"
          fill="none"
          stroke="rgba(244, 245, 247, 0.22)"
          strokeWidth="1.2"
          strokeDasharray="2 3"
          initial={prefersReducedMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: 0.45, ease: 'easeOut' }}
        />
      </svg>

      {/* Bottom architectural legend */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 font-mono text-[10px] tracking-[0.08em] text-zinc-400">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C9A86A]" />
            LIQUIDITY SWEEP
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            BOS + FVG MITIGATION
          </span>
        </div>
        <span className="text-zinc-500">NON-LIVE ILLUSTRATION</span>
      </div>
    </div>
  )
}

export function MethodologyStageVisual({ stage }: { stage: 'A' | 'B' | 'C' }) {
  if (stage === 'A') {
    return (
      <svg
        viewBox="0 0 260 92"
        className="h-20 w-full"
        aria-hidden="true"
      >
        <line x1="12" y1="68" x2="180" y2="68" stroke="rgba(201,168,106,0.4)" strokeDasharray="3 3" />
        <text x="14" y="82" fill="#C9A86A" fontSize="8" fontFamily="JetBrains Mono, monospace">
          LIQUIDITY POOL
        </text>
        <rect x="132" y="34" width="110" height="16" rx="2" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.28)" strokeWidth="0.8" />
        <text x="236" y="45" textAnchor="end" fill="#6EE7B7" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          FVG / OB
        </text>
        <path
          d="M 18 52 L 58 34 L 94 74 L 146 22 L 194 38 L 238 14"
          fill="none"
          stroke="#E4E7EC"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="94" cy="74" r="3.5" fill="#060709" stroke="#C9A86A" strokeWidth="1.4" />
        <circle cx="146" cy="22" r="3.5" fill="#10B981" />
      </svg>
    )
  }

  if (stage === 'B') {
    return (
      <svg
        viewBox="0 0 260 92"
        className="h-20 w-full"
        aria-hidden="true"
      >
        {/* TP Target Zone */}
        <rect x="86" y="14" width="154" height="34" rx="2" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.25)" strokeWidth="0.8" />
        {/* SL Invalidation Zone */}
        <rect x="86" y="48" width="154" height="22" rx="2" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
        <line x1="86" y1="48" x2="240" y2="48" stroke="#34D399" strokeWidth="1.1" />
        <text x="234" y="25" textAnchor="end" fill="#6EE7B7" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          TP TARGET
        </text>
        <text x="234" y="62" textAnchor="end" fill="#9CA3AF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          DEFINED SL
        </text>
        <path
          d="M 18 66 L 56 44 L 86 52 L 122 48 L 210 20"
          fill="none"
          stroke="#E4E7EC"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="122" cy="48" r="3.5" fill="#10B981" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 260 92"
      className="h-20 w-full"
      aria-hidden="true"
    >
      {/* Equilibrium band */}
      <rect x="18" y="30" width="224" height="32" rx="3" fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
      <line x1="18" y1="46" x2="242" y2="46" stroke="rgba(16,185,129,0.35)" strokeWidth="1" />
      {/* Disciplined flat/selective equity preservation line */}
      <path
        d="M 24 54 L 68 54 L 96 42 L 146 42 L 178 28 L 236 28"
        fill="none"
        stroke="#C9A86A"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="24" y="22" fill="#9CA3AF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
        SELECTIVE PARTICIPATION • CAPITAL SHIELD
      </text>
    </svg>
  )
}
