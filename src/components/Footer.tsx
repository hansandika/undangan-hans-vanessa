import { wedding } from '../data/wedding'
import { useI18n } from '../i18n/LocaleContext'
import { formatWeddingDate } from '../i18n/locale'
import { MoonGate } from './Ornaments'

export function Footer() {
  const { locale, t } = useI18n()
  const nameStyle = locale === 'zh' ? 'font-semibold' : 'italic'

  return (
    <footer className="bg-cinnabar px-4 pb-28 pt-4 text-ivory lg:pb-12">
      <div className="mx-auto max-w-lg overflow-hidden rounded-[1.8rem] bg-paper px-6 py-8 text-center text-ink">
        <MoonGate className="mx-auto h-44 w-full text-cinnabar/80" />
        <p className={`-mt-6 font-display text-4xl text-cinnabar-deep ${nameStyle}`}>
          {wedding.couple.displayNames}
        </p>
        <p className="mt-2 text-sm text-ink-soft">{formatWeddingDate(wedding.weddingDate, locale)}</p>
      </div>
      <p className="mx-auto mt-8 max-w-sm text-center text-sm leading-relaxed text-cream/95">
        {t.footer.thankYou}
      </p>
      <p className="mt-3 text-center text-sm text-gold">{t.footer.closing}</p>
      <p className={`mt-2 text-center font-display text-2xl ${nameStyle}`}>{t.footer.farewell}</p>
      <p className="mt-8 text-center text-[11px] text-ivory/60">{t.footer.musicCredit}</p>
    </footer>
  )
}
