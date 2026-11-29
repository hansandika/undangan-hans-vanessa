import { useI18n } from '../i18n/LocaleContext'

type MusicToggleProps = {
  playing: boolean
  onToggle: () => void
  className?: string
}

export function MusicToggle({ playing, onToggle, className = '' }: MusicToggleProps) {
  const { t } = useI18n()

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? t.music.pause : t.music.play}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-gold/70 bg-cinnabar text-ivory shadow-[0_10px_24px_-12px_rgb(111_18_32_/_0.9)] ${
        playing ? 'disc-spin' : ''
      } ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
        <path d="M9 17.5V6.8L18.5 5v10.2" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="7.2" cy="17.5" r="2" fill="currentColor" />
        <circle cx="16.6" cy="15.2" r="2" fill="currentColor" />
      </svg>
      <span className="sr-only">{t.footer.musicCredit}</span>
    </button>
  )
}
