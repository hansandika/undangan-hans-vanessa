import { wedding } from '../data/wedding'
import { useCountdown } from '../hooks/useCountdown'
import { useI18n } from '../i18n/LocaleContext'
import { trackingClass } from '../i18n/locale'
import { calendarUrl } from '../lib/calendar'

function unit(value: number, padded: boolean) {
  return padded ? value.toString().padStart(2, '0') : String(value)
}

export function SaveTheDate() {
  const { locale, t } = useI18n()
  const countdown = useCountdown(wedding.weddingDate)
  const titleStyle = locale === 'zh' ? 'font-semibold tracking-wide' : 'italic'
  const units = [
    { label: t.hero.day, value: countdown.days, padded: false },
    { label: t.hero.hour, value: countdown.hours, padded: true },
    { label: t.hero.minute, value: countdown.minutes, padded: true },
    { label: t.hero.second, value: countdown.seconds, padded: true },
  ]

  return (
    <section className="relative overflow-hidden bg-cinnabar-deep px-6 py-16 text-center text-ivory">
      <div className="lattice-wash pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-md">
        {countdown.completed ? (
          <h2 className={`font-display text-4xl ${titleStyle}`}>{t.hero.completed}</h2>
        ) : (
          <>
            <h2 className={`font-display text-4xl sm:text-5xl ${titleStyle}`}>{t.hero.countdownLabel}</h2>
            <div className="mx-auto mt-8 grid max-w-sm grid-cols-4 gap-2">
              {units.map((item) => (
                <div key={item.label}>
                  <div className="font-display text-4xl tabular-nums text-ivory sm:text-5xl">
                    {unit(item.value, item.padded)}
                  </div>
                  <div className={`mt-1 text-[10px] text-gold ${trackingClass(locale)}`}>{item.label}</div>
                </div>
              ))}
            </div>
          </>
        )}

        <a
          href={calendarUrl(wedding.weddingDate, t.meta.title)}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-sm font-medium text-cinnabar-deep"
        >
          <CalendarIcon />
          {t.events.calendar}
        </a>

        <div className="mx-auto mt-10 h-px w-16 bg-gold/50" />
        <p className={`mt-8 font-display text-xl leading-relaxed text-cream sm:text-2xl ${titleStyle}`}>
          {t.verse.text}
        </p>
        <p className="mx-auto mt-4 max-w-sm text-xs leading-relaxed text-gold/90">{t.verse.source}</p>
      </div>
    </section>
  )
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <rect x="4" y="5.5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 10h16M8 4v3M16 4v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
