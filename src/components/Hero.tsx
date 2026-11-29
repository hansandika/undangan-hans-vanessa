import { wedding } from '../data/wedding'
import { useI18n } from '../i18n/LocaleContext'
import { formatWeddingDate, trackingClass } from '../i18n/locale'
import { DoubleHappiness, MoonGate } from './Ornaments'

export function Hero() {
  const { locale, t } = useI18n()
  const nameStyle = locale === 'zh' ? 'font-semibold' : 'italic'

  return (
    <section id="awal" className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-20">
      <MoonGate className="pointer-events-none absolute inset-x-0 top-2 bottom-20 mx-auto w-full max-w-md text-cinnabar/80" />
      <div className="relative z-10 mx-auto max-w-sm text-center">
        <DoubleHappiness className="text-3xl text-cinnabar" />
        <p className={`mt-3 text-[11px] text-gold-deep ${trackingClass(locale, 'wide')}`}>{t.hero.kicker}</p>
        <h1 className={`mt-5 font-display text-6xl leading-none text-cinnabar-deep sm:text-7xl ${nameStyle}`}>
          <span className="block">{wedding.couple.groom.shortName}</span>
          <span className="my-3 block text-3xl text-gold-deep">&</span>
          <span className="block">{wedding.couple.bride.shortName}</span>
        </h1>
        <p className="mt-6 font-display text-lg text-ink-soft">
          {formatWeddingDate(wedding.weddingDate, locale)}
        </p>
        <p className="mx-auto mt-3 max-w-xs text-[10px] leading-relaxed text-ink-soft/70">{t.cover.dateNote}</p>
      </div>
    </section>
  )
}
