import { ArrowUpRight } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#050608]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.07] pb-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/12 bg-white/[0.04] font-display text-[11px] font-bold text-white">
                {PORTFOLIO_DATA.identity.monogram}
              </span>
              <span className="font-display text-sm font-semibold tracking-[0.06em] text-white uppercase">
                {PORTFOLIO_DATA.identity.name}
              </span>
            </div>
            <p className="mt-2 font-mono text-xs tracking-[0.08em] text-zinc-500 uppercase">
              {PORTFOLIO_DATA.identity.shortRole}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {PORTFOLIO_DATA.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs text-zinc-400 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PORTFOLIO_DATA.identity.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-emerald-400"
            >
              <span>X ({PORTFOLIO_DATA.identity.xHandle})</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </nav>
        </div>

        <div className="mt-8 space-y-4">
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 sm:p-5">
            <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-400 uppercase">
              Risk &amp; Performance Disclaimer
            </p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-500">
              {PORTFOLIO_DATA.contact.disclaimer}
            </p>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 pt-2 text-xs text-zinc-500 sm:flex-row sm:items-center">
            <p>{PORTFOLIO_DATA.contact.copyright}</p>
            <p className="font-mono text-[11px] text-zinc-600">
              Discretionary Trading • Risk-First Execution
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
