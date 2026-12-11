export function MarketCardVisual({ accent }: { accent: 'emerald' | 'gold' | 'neutral' }) {
  const strokeColor =
    accent === 'gold'
      ? '#d4af37'
      : accent === 'emerald'
        ? '#22c55e'
        : '#9db4e0'

  const zoneFill =
    accent === 'gold'
      ? 'rgba(212, 175, 55, 0.16)'
      : accent === 'emerald'
        ? 'rgba(34, 197, 94, 0.16)'
        : 'rgba(157, 180, 224, 0.16)'

  return (
    <svg
      viewBox="0 0 240 132"
      className="h-full w-full select-none"
      aria-hidden="true"
    >
      {/* Subtle terminal grid */}
      {[28, 58, 88, 114].map((y) => (
        <line
          key={y}
          x1="12"
          y1={y}
          x2="228"
          y2={y}
          stroke="rgba(255,255,255,0.08)"
          strokeDasharray="3 4"
        />
      ))}

      {/* FVG / Order Block structural band */}
      <rect
        x="112"
        y="68"
        width="108"
        height="20"
        rx="2"
        fill={zoneFill}
        stroke={strokeColor}
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />
      <text
        x="214"
        y="81"
        textAnchor="end"
        fill={strokeColor}
        fontSize="7.5"
        fontFamily="JetBrains Mono, monospace"
      >
        FVG / OB
      </text>

      {/* BOS line */}
      <line
        x1="44"
        y1="56"
        x2="178"
        y2="56"
        stroke="rgba(255,255,255,0.3)"
        strokeDasharray="3 3"
        strokeWidth="0.9"
      />
      <text
        x="48"
        y="50"
        fill="rgba(255,255,255,0.62)"
        fontSize="7"
        fontFamily="JetBrains Mono, monospace"
      >
        BOS
      </text>

      {/* Conceptual candlesticks */}
      {[
        { x: 30, h: 74, l: 108, o: 96, c: 80, bull: true },
        { x: 52, h: 56, l: 88, o: 80, c: 62, bull: true },
        { x: 74, h: 66, l: 102, o: 68, c: 96, bull: false },
        { x: 96, h: 86, l: 120, o: 96, c: 112, bull: false },
        { x: 118, h: 52, l: 112, o: 108, c: 60, bull: true },
        { x: 140, h: 36, l: 74, o: 60, c: 42, bull: true },
        { x: 162, h: 42, l: 82, o: 48, c: 76, bull: false },
        { x: 184, h: 24, l: 78, o: 72, c: 30, bull: true },
        { x: 206, h: 16, l: 46, o: 30, c: 22, bull: true },
      ].map((c) => {
        const top = Math.min(c.o, c.c)
        const h = Math.max(Math.abs(c.c - c.o), 5)
        const col = c.bull ? strokeColor : 'rgba(255,255,255,0.38)'
        return (
          <g key={c.x}>
            <line x1={c.x} y1={c.h} x2={c.x} y2={c.l} stroke={col} strokeWidth="1.2" />
            <rect
              x={c.x - 5}
              y={top}
              width="10"
              height={h}
              rx="1.5"
              fill={c.bull ? zoneFill : 'rgba(255,255,255,0.1)'}
              stroke={col}
              strokeWidth="1.1"
            />
          </g>
        )
      })}
    </svg>
  )
}

export function MethodologyStageVisual({ stage }: { stage: 'A' | 'B' | 'C' }) {
  if (stage === 'A') {
    return (
      <svg viewBox="0 0 260 88" className="h-20 w-full" aria-hidden="true">
        <line
          x1="12"
          y1="66"
          x2="180"
          y2="66"
          stroke="var(--gold)"
          strokeOpacity="0.6"
          strokeDasharray="3 3"
        />
        <text
          x="14"
          y="79"
          fill="var(--gold)"
          fontSize="7.5"
          fontFamily="JetBrains Mono, monospace"
        >
          LIQUIDITY POOL
        </text>
        <rect
          x="132"
          y="32"
          width="110"
          height="16"
          rx="2"
          fill="var(--emerald-soft)"
          stroke="var(--emerald)"
          strokeOpacity="0.4"
          strokeWidth="0.8"
        />
        <text
          x="236"
          y="43"
          textAnchor="end"
          fill="var(--emerald)"
          fontSize="7.5"
          fontFamily="JetBrains Mono, monospace"
        >
          FVG / OB
        </text>
        <path
          d="M 18 50 L 58 32 L 94 72 L 146 20 L 194 36 L 238 12"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="94"
          cy="72"
          r="3.5"
          fill="var(--paper)"
          stroke="var(--gold)"
          strokeWidth="1.5"
        />
        <circle cx="146" cy="20" r="3.5" fill="var(--emerald)" />
      </svg>
    )
  }

  if (stage === 'B') {
    return (
      <svg viewBox="0 0 260 88" className="h-20 w-full" aria-hidden="true">
        <rect
          x="86"
          y="12"
          width="154"
          height="34"
          rx="2"
          fill="var(--emerald-soft)"
          stroke="var(--emerald)"
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />
        <rect
          x="86"
          y="46"
          width="154"
          height="22"
          rx="2"
          fill="var(--surface-muted)"
          stroke="var(--rule)"
          strokeWidth="0.8"
        />
        <line
          x1="86"
          y1="46"
          x2="240"
          y2="46"
          stroke="var(--emerald)"
          strokeWidth="1.2"
        />
        <text
          x="234"
          y="24"
          textAnchor="end"
          fill="var(--emerald)"
          fontSize="7.5"
          fontFamily="JetBrains Mono, monospace"
        >
          TP TARGET
        </text>
        <text
          x="234"
          y="60"
          textAnchor="end"
          fill="var(--muted)"
          fontSize="7.5"
          fontFamily="JetBrains Mono, monospace"
        >
          DEFINED SL
        </text>
        <path
          d="M 18 64 L 56 42 L 86 50 L 122 46 L 210 18"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="122" cy="46" r="3.5" fill="var(--emerald)" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 260 88" className="h-20 w-full" aria-hidden="true">
      <rect
        x="18"
        y="28"
        width="224"
        height="32"
        rx="3"
        fill="var(--surface-muted)"
        stroke="var(--rule)"
        strokeDasharray="3 3"
      />
      <line
        x1="18"
        y1="44"
        x2="242"
        y2="44"
        stroke="var(--emerald)"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <path
        d="M 24 52 L 68 52 L 96 40 L 146 40 L 178 26 L 236 26"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="24"
        y="20"
        fill="var(--muted)"
        fontSize="7.5"
        fontFamily="JetBrains Mono, monospace"
      >
        SELECTIVE PARTICIPATION · CAPITAL SHIELD
      </text>
    </svg>
  )
}
