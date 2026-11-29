import { useI18n } from '../i18n/LocaleContext'
import { trackingClass } from '../i18n/locale'

type IconProps = {
  className?: string
}

export function DoubleHappiness({ className = '' }: IconProps) {
  return (
    <span className={`font-display leading-none select-none ${className}`} aria-hidden>
      囍
    </span>
  )
}

export function HappinessDivider({ className = '' }: IconProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
      <span className="gold-rule w-14 sm:w-20" />
      <DoubleHappiness className="text-2xl text-cinnabar" />
      <span className="gold-rule w-14 sm:w-20" />
    </div>
  )
}

export function CloudMark({ className = 'h-8 w-16' }: IconProps) {
  return (
    <svg viewBox="0 0 128 52" className={className} fill="currentColor" aria-hidden>
      <path d="M20 40c-7.4 0-13-5-13-11.6 0-5.2 3.4-9.6 8.2-11.2C16.6 10 22.4 4 30 4c5.6 0 10.4 3.2 12.8 7.8 2-3.2 5.6-5.4 9.8-5.4 7 0 12.6 5.2 13.4 12 .8-.2 1.8-.3 2.8-.3 7.6 0 13.8 5.8 13.8 13.2S76.4 44 68.8 44H26.2C22.6 44 20 42.2 20 40Z" />
      <path d="M46 36c-5.2 0-9-3.4-9-8 0-3.6 2.4-6.6 5.6-7.6C43.4 16.2 47.2 12.4 52.2 12.4c3.6 0 6.8 2 8.4 5 1.4-2.2 3.8-3.6 6.6-3.6 4.6 0 8.2 3.4 8.8 7.8.6-.1 1.2-.2 1.8-.2 5 0 9 3.8 9 8.6S82 44 77 44H50.2C48 44 46 40.4 46 36Z" opacity="0.55" />
    </svg>
  )
}

export function HappinessSeal({ className = '', tone = 'cinnabar' }: IconProps & { tone?: 'cinnabar' | 'ivory' }) {
  const toneClass = tone === 'ivory' ? 'bg-ivory text-cinnabar' : 'bg-cinnabar text-ivory'
  return (
    <span className={`seal ${toneClass} ${className}`} aria-hidden>
      囍
    </span>
  )
}

export function SectionKicker({ children, tone = 'ink' }: { children: string; tone?: 'ink' | 'ivory' }) {
  const { locale } = useI18n()
  const color = tone === 'ivory' ? 'text-gold' : 'text-gold-deep'
  return (
    <p className={`text-center text-[11px] font-medium ${color} ${trackingClass(locale, 'wide')}`}>
      {children}
    </p>
  )
}

export function SectionHeading({
  kicker,
  title,
  tone = 'ink',
}: {
  kicker: string
  title: string
  tone?: 'ink' | 'ivory'
}) {
  const { locale } = useI18n()
  const titleColor = tone === 'ivory' ? 'text-ivory' : 'text-cinnabar-deep'
  const style = locale === 'zh' ? 'font-semibold tracking-wide' : 'italic'

  return (
    <header>
      <SectionKicker tone={tone}>{kicker}</SectionKicker>
      <h2 className={`mt-2 px-2 text-center font-display text-4xl leading-tight sm:text-5xl ${style} ${titleColor}`}>
        {title}
      </h2>
    </header>
  )
}

export function RingsIcon({ className = 'h-8 w-8' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden>
      <circle cx="20" cy="24" r="10" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="28" cy="24" r="10" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function GlassIcon({ className = 'h-8 w-8' }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden>
      <path
        d="M14 10h20l-3.2 16.4A8 8 0 0 1 23 34h-2a8 8 0 0 1-7.8-7.6L14 10Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M24 34v6M18 40h12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}
