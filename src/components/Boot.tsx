import { wedding } from '../data/wedding'
import { useI18n } from '../i18n/LocaleContext'
import { trackingClass } from '../i18n/locale'

export function Boot() {
  const { locale, t } = useI18n()

  return (
    <div className="boot-screen fixed inset-0 z-50 flex items-center justify-center bg-ivory px-6">
      <div className="text-center">
        <p className={`text-[11px] text-gold-deep ${trackingClass(locale, 'wide')}`}>{t.cover.kicker}</p>
        <p className="mt-3 font-display text-4xl italic text-cinnabar-deep sm:text-5xl">
          {wedding.couple.displayNames}
        </p>
        <div className="boot-line mx-auto mt-6 h-px w-16 bg-gold" />
      </div>
    </div>
  )
}
