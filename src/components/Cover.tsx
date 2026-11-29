import { getGuestName, wedding } from '../data/wedding'
import { useI18n } from '../i18n/LocaleContext'
import { formatWeddingDate, trackingClass } from '../i18n/locale'
import { DoubleHappiness } from './Ornaments'

type CoverProps = {
  onOpen?: () => void
  variant?: 'invite' | 'atmosphere'
}

export function Cover({ onOpen, variant = 'invite' }: CoverProps) {
  const { locale, t } = useI18n()
  const atmosphere = variant === 'atmosphere'
  const guestName = getGuestName(t.cover.defaultGuest)
  const titleClass = locale === 'zh' ? 'font-semibold' : 'italic'

  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 py-16 text-center text-ivory">
      <img
        src={wedding.cover.photo}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/20 via-ink/28 to-ink/45" />
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-cinnabar-deep/40 to-transparent" />

      <div className={`relative z-10 flex w-full max-w-sm flex-col items-center ${atmosphere ? 'mt-10' : ''}`}>
        <DoubleHappiness className="text-3xl text-gold/90" />
        <p className={`mt-3 text-[11px] text-gold ${trackingClass(locale, 'wide')}`}>{t.cover.kicker}</p>
        {atmosphere ? (
          <p className={`mt-3 font-display text-5xl leading-tight text-ivory sm:text-6xl ${titleClass}`}>
            {wedding.couple.displayNames}
          </p>
        ) : (
          <h1 className={`mt-3 font-display text-5xl leading-tight text-ivory sm:text-6xl ${titleClass}`}>
            {wedding.couple.displayNames}
          </h1>
        )}
        <p className="mt-4 font-display text-lg text-cream/95">
          {formatWeddingDate(wedding.weddingDate, locale)}
        </p>

        {atmosphere ? null : (
          <>
            <p className={`mt-8 text-[11px] text-gold/90 ${trackingClass(locale)}`}>{t.cover.guestPrefix}</p>
            <p className="mt-1 font-display text-3xl text-ivory">{guestName}</p>
            <button
              type="button"
              onClick={onOpen}
              className="btn-cinnabar mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium"
            >
              <EnvelopeIcon />
              {t.cover.openLabel}
            </button>
            <p className="mt-4 max-w-xs text-[10px] leading-relaxed text-ivory/60">{t.cover.dateNote}</p>
          </>
        )}
      </div>
    </section>
  )
}

function EnvelopeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <rect x="3.5" y="6" width="17" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
