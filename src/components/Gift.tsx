import { useState } from 'react'
import { wedding } from '../data/wedding'
import { useI18n } from '../i18n/LocaleContext'
import { SectionHeading } from './Ornaments'
import { Reveal } from './Reveal'

export function Gift() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  async function copyNumber(number: string) {
    try {
      await navigator.clipboard.writeText(number)
      setCopied(number)
      window.setTimeout(() => setCopied(null), 2200)
    } catch {
      setCopied('error')
      window.setTimeout(() => setCopied(null), 2200)
    }
  }

  return (
    <section id="hadiah" className="scroll-mt-20 bg-cinnabar px-3 pb-8">
      <Reveal>
        <div className="mx-auto max-w-lg rounded-[2rem] bg-paper px-6 py-10 text-center shadow-[0_24px_50px_-36px_rgb(42_34_28_/_0.45)]">
          <SectionHeading kicker={t.gift.kicker} title={t.gift.title} />
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">{t.gift.intro}</p>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="btn-cinnabar mt-6 rounded-full px-6 py-2.5 text-sm font-medium"
          >
            {open ? t.gift.hide : t.gift.show}
          </button>

          {open ? (
            <div className="mt-6 grid gap-3 text-left">
              {wedding.gift.accounts.map((account) => (
                <article
                  key={`${account.bankKey}-${account.number}`}
                  className="relative overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-ivory via-paper to-cream px-5 py-5"
                >
                  <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-gold/15" />
                  <div className="relative flex items-start justify-between gap-3">
                    <CardChip />
                    <p className="max-w-[11rem] text-right text-xs leading-snug text-cinnabar">
                      {t.gift.banks[account.bankKey]}
                    </p>
                  </div>
                  <p className="relative mt-6 font-display text-2xl tracking-[0.12em] text-ink">
                    {account.number}
                  </p>
                  <div className="relative mt-4 flex items-end justify-between gap-3">
                    <p className="text-sm text-ink-soft">
                      {t.gift.accountOf} {account.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => void copyNumber(account.number)}
                      className="shrink-0 rounded-full bg-ivory px-3 py-1.5 text-xs font-medium text-cinnabar-deep shadow-sm"
                    >
                      {copied === account.number ? t.gift.copied : t.gift.copy}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : null}

          {copied === 'error' ? <p className="mt-3 text-sm text-ink-soft">{t.gift.copyError}</p> : null}
        </div>
      </Reveal>
    </section>
  )
}

function CardChip() {
  return (
    <svg viewBox="0 0 36 28" className="h-7 w-9 text-gold-deep" fill="none" aria-hidden>
      <rect x="1" y="1" width="34" height="26" rx="4" stroke="currentColor" strokeWidth="1.2" />
      <path d="M1 10.5h34M13 1v26M24 1v26" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  )
}
