import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { AnimatedSection } from '../components/AnimatedSection'
import { Button } from '../components/Button'
import { SectionHeading } from '../components/SectionHeading'
import { PORTFOLIO_DATA } from '../data/portfolio'

export function Contact() {
  const { contact, identity } = PORTFOLIO_DATA
  const [copied, setCopied] = useState(false)

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(identity.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea')
      textarea.value = identity.email
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    }
  }

  return (
    <section id="contact" className="relative pt-10 pb-24 sm:pt-12 sm:pb-28">
      <div
        className="section-divider pointer-events-none absolute top-0 right-0 left-0"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Closing Headline & Direct Actions */}
          <div className="lg:col-span-7">
            <SectionHeading
              index={contact.sectionIndex}
              eyebrow={contact.eyebrow}
              title={contact.title}
              subtitle={contact.subtitle}
            />

            <AnimatedSection delay={0.1} className="mt-8 flex flex-wrap gap-3.5">
              <Button
                href={`mailto:${identity.email}`}
                variant="primary"
                size="lg"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </Button>

              <Button
                onClick={handleCopyEmail}
                variant="secondary"
                size="lg"
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </Button>

              <Button
                href={identity.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                <span>Connect on X</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" />
              </Button>
            </AnimatedSection>

            <p className="sr-only" aria-live="polite">
              {copied ? `${identity.email} copied to clipboard.` : ''}
            </p>
          </div>

          {/* Right Column: Structured Contact Card & Interests */}
          <AnimatedSection delay={0.12} className="lg:col-span-5">
            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="border-b border-white/[0.07] pb-5">
                <p className="font-display text-lg font-bold tracking-[0.04em] text-[#F4F5F7] uppercase">
                  {identity.name}
                </p>
                <p className="mt-1 font-mono text-xs tracking-[0.06em] text-emerald-400">
                  {identity.shortRole}
                </p>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${identity.email}`}
                    className="mt-1 inline-flex items-center gap-2 font-mono text-sm text-zinc-200 transition-colors hover:text-emerald-400"
                  >
                    <span>{identity.email}</span>
                  </a>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                    X / Twitter
                  </p>
                  <a
                    href={identity.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm text-zinc-200 transition-colors hover:text-white"
                  >
                    <span>{identity.xHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                  </a>
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-500 uppercase">
                  Professional Interests
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {contact.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
