import { wedding } from '../data/wedding'
import { useI18n } from '../i18n/LocaleContext'
import { formatWeddingDate, trackingClass } from '../i18n/locale'
import { SectionHeading } from './Ornaments'
import { Reveal } from './Reveal'

export function Events() {
  const { locale, t } = useI18n()
  const titleStyle = locale === 'zh' ? 'font-semibold' : 'italic'

  return (
    <section id="acara" className="scroll-mt-20 -mt-8 px-3 pb-8 pt-0 sm:px-5">
      <Reveal>
        <article className="rounded-t-[2rem] rounded-b-[5.5rem] border border-gold/30 bg-paper px-6 py-12 text-center shadow-[0_30px_60px_-40px_rgb(111_18_32_/_0.55)]">
          <SectionHeading kicker={t.events.kicker} title={t.events.title} />
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">{t.events.note}</p>

          <div className="mt-10 space-y-12">
            {wedding.events.map((event) => {
              const copy = t.events[event.id]
              return (
                <div key={event.id}>
                  <h3 className={`font-display text-4xl text-cinnabar ${titleStyle}`}>{copy.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{copy.subtitle}</p>
                  <div className="mt-5 flex items-center gap-3 text-cinnabar-deep">
                    <span className="h-px flex-1 bg-gold/70" />
                    <p className={`text-[11px] ${trackingClass(locale, 'wide')}`}>
                      {formatWeddingDate(wedding.weddingDate, locale)}
                    </p>
                    <span className="h-px flex-1 bg-gold/70" />
                  </div>
                  <p className="mt-4 text-sm text-ink">{copy.time}</p>
                  <p className={`mt-5 text-[11px] text-gold-deep ${trackingClass(locale)}`}>{t.events.place}</p>
                  <p className="mt-1 font-medium text-ink">{copy.venue}</p>
                  <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-ink-soft">{copy.address}</p>
                  <a
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-cinnabar mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
                  >
                    <PinIcon />
                    {t.events.maps}
                  </a>
                </div>
              )
            })}
          </div>
        </article>
      </Reveal>
    </section>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
      <path
        d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="11" r="1.8" fill="currentColor" />
    </svg>
  )
}
