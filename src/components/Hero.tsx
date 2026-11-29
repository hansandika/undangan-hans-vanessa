import { wedding } from '../data/wedding'
import { useI18n } from '../i18n/LocaleContext'
import { formatWeddingDate, trackingClass } from '../i18n/locale'
import { CloudMark, HappinessSeal } from './Ornaments'

export function Hero() {
  const { locale, t } = useI18n()
  const nameStyle = locale === 'zh' ? 'font-semibold' : 'italic'

  return (
    <section
      id="awal"
      className="hero-wash relative flex min-h-[calc(100dvh-3.25rem)] flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-8"
    >
      <CloudMark className="pointer-events-none absolute left-1 top-3 h-9 w-[4.5rem] text-gold-deep/80" />
      <CloudMark className="pointer-events-none absolute right-1 top-3 h-9 w-[4.5rem] -scale-x-100 text-gold-deep/80" />

      <figure className="moon-frame relative z-10">
        <img
          src={wedding.gallery[1]}
          alt=""
          className="object-[center_18%]"
        />
      </figure>

      <div className="relative z-10 mt-6 flex max-w-sm flex-col items-center text-center">
        <HappinessSeal />
        <p className={`mt-4 text-[11px] text-gold-deep ${trackingClass(locale, 'wide')}`}>{t.hero.kicker}</p>
        <h1 className={`mt-2 font-display text-[3.25rem] leading-[0.92] text-cinnabar-deep ${nameStyle}`}>
          <span className="block">{wedding.couple.groom.shortName}</span>
          <span className="my-1 block text-2xl text-gold-deep">&</span>
          <span className="block">{wedding.couple.bride.shortName}</span>
        </h1>
        <span className="gold-rule mt-4 w-28" aria-hidden />
        <p className="mt-3 font-display text-lg text-ink">{formatWeddingDate(wedding.weddingDate, locale)}</p>
      </div>
    </section>
  )
}
