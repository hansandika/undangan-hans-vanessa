import { wedding } from '../data/wedding'
import { useI18n } from '../i18n/LocaleContext'
import { formatWeddingDate } from '../i18n/locale'
import { HappinessSeal } from './Ornaments'

export function Footer() {
  const { locale, t } = useI18n()
  const nameStyle = locale === 'zh' ? 'font-semibold' : 'italic'

  return (
    <footer className="bg-cinnabar px-6 pb-28 pt-16 text-center text-ivory lg:pb-16">
      <HappinessSeal tone="ivory" className="mx-auto" />
      <p className={`mt-5 font-display text-4xl text-ivory ${nameStyle}`}>{wedding.couple.displayNames}</p>
      <span className="gold-rule mx-auto mt-4 block w-24" aria-hidden />
      <p className="mt-4 font-display text-lg text-cream">{formatWeddingDate(wedding.weddingDate, locale)}</p>
      <p className="mx-auto mt-8 max-w-sm text-sm leading-relaxed text-cream/95">{t.footer.thankYou}</p>
      <p className="mt-4 text-sm text-gold">{t.footer.closing}</p>
      <p className={`mt-2 font-display text-2xl ${nameStyle}`}>{t.footer.farewell}</p>
      <p className="mt-10 text-[11px] text-ivory/60">{t.footer.musicCredit}</p>
    </footer>
  )
}
