import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/LocaleContext'
import { MusicToggle } from './MusicToggle'

const items = [
  { id: 'awal', key: 'home' },
  { id: 'acara', key: 'events' },
  { id: 'galeri', key: 'gallery' },
  { id: 'rsvp', key: 'wishes' },
  { id: 'hadiah', key: 'gift' },
] as const

type BottomNavProps = {
  playing: boolean
  onToggleMusic: () => void
}

export function BottomNav({ playing, onToggleMusic }: BottomNavProps) {
  const { t } = useI18n()
  const [active, setActive] = useState<(typeof items)[number]['id']>('awal')

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) {
          setActive(visible.target.id as (typeof items)[number]['id'])
        }
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: [0, 0.15, 0.4] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      aria-label={t.nav.label}
      className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-1 border-t border-gold/30 bg-ivory/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <MusicToggle playing={playing} onToggle={onToggleMusic} className="my-1 shrink-0" />
      <ul className="flex min-w-0 flex-1 items-stretch">
        {items.map((item) => {
          const selected = active === item.id
          return (
            <li key={item.id} className="flex-1">
              <a
                href={`#${item.id}`}
                aria-current={selected ? 'true' : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[10px] ${
                  selected ? 'text-cinnabar' : 'text-ink-soft'
                }`}
              >
                <NavIcon name={item.key} />
                {t.nav[item.key]}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function NavIcon({ name }: { name: (typeof items)[number]['key'] }) {
  const common = 'h-5 w-5'
  if (name === 'home') {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
        <path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    )
  }
  if (name === 'events') {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
        <rect x="4" y="5.5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M4 10h16M8 4v3M16 4v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    )
  }
  if (name === 'gallery') {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
        <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
        <path d="m7 15 3.2-3.2a1 1 0 0 1 1.4 0L16 16" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="9" cy="9" r="1" fill="currentColor" />
      </svg>
    )
  }
  if (name === 'wishes') {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
        <path d="M6 6.5h12v9.2L15.2 14H6v-7.5Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8.5 9.2h7M8.5 11.5h4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
      <rect x="4" y="7" width="16" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="m4 8 8 6 8-6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}
