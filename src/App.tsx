import { useEffect, useRef, useState } from 'react'
import { Boot } from './components/Boot'
import { BottomNav } from './components/BottomNav'
import { Couple } from './components/Couple'
import { Cover } from './components/Cover'
import { Events } from './components/Events'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Gift } from './components/Gift'
import { Hero } from './components/Hero'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { MusicToggle } from './components/MusicToggle'
import { Portrait } from './components/Portrait'
import { Reveal } from './components/Reveal'
import { Rsvp } from './components/Rsvp'
import { SaveTheDate } from './components/SaveTheDate'
import { wedding } from './data/wedding'
import { useI18n } from './i18n/LocaleContext'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function App() {
  const { t } = useI18n()
  const [bootDone, setBootDone] = useState(() => prefersReducedMotion())
  const [opened, setOpened] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (bootDone) return
    const id = window.setTimeout(() => setBootDone(true), 1500)
    return () => window.clearTimeout(id)
  }, [bootDone])

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [opened])

  function playMusic() {
    const audio = audioRef.current
    if (!audio) return
    void audio.play().then(
      () => setPlaying(true),
      () => setPlaying(false),
    )
  }

  function openInvitation() {
    if (leaving || opened) return
    playMusic()
    if (prefersReducedMotion()) {
      setOpened(true)
      window.scrollTo(0, 0)
      return
    }
    setLeaving(true)
    window.setTimeout(() => {
      setOpened(true)
      setLeaving(false)
      window.scrollTo(0, 0)
    }, 880)
  }

  function toggleMusic() {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    playMusic()
  }

  const barClass = opened
    ? 'sticky top-0 z-40 flex justify-end border-b border-gold/20 bg-ivory/95 px-3 py-2 backdrop-blur-md'
    : 'pointer-events-none absolute inset-x-0 top-0 z-40 flex justify-end px-3 py-3'

  return (
    <div className="relative min-h-dvh bg-ivory lg:bg-cinnabar-deep">
      <DesktopBackdrop />
      <div className="paper-bg relative z-10 mx-auto flex min-h-dvh w-full max-w-[440px] flex-col shadow-[0_30px_80px_-24px_rgb(20_8_12_/_0.65)] lg:ml-auto lg:mr-8 lg:ring-1 lg:ring-gold/50">
        <audio ref={audioRef} src={wedding.music.src} loop preload="auto" />
        {bootDone ? null : <Boot />}

        <div className={barClass}>
          <div className="pointer-events-auto">
            <LanguageSwitcher variant={opened ? 'light' : 'dark'} />
          </div>
        </div>

        <div className="relative min-w-0 flex-1">
          {opened ? (
            <main>
              <Hero />
              <SaveTheDate />
              <Couple />
              <Reveal>
                <Portrait
                  src={wedding.gallery[2]}
                  alt={t.gallery.items[2].alt}
                  position="center 32%"
                />
              </Reveal>
              <Events />
              <Rsvp />
              <Gallery />
              <Gift />
              <Footer />
              <BottomNav playing={playing} onToggleMusic={toggleMusic} />
            </main>
          ) : (
            <div className={leaving ? 'cover-leave' : undefined}>
              <Cover onOpen={openInvitation} />
            </div>
          )}
        </div>
      </div>

      {bootDone ? (
        <MusicToggle
          playing={playing}
          onToggle={toggleMusic}
          className={
            opened
              ? 'fixed bottom-8 left-8 z-40 hidden lg:flex'
              : 'fixed bottom-6 left-4 z-40 lg:bottom-8 lg:left-8'
          }
        />
      ) : null}
    </div>
  )
}

function DesktopBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 hidden lg:block" aria-hidden>
      <div className="absolute inset-y-0 left-0 right-[calc(440px+2rem)] overflow-hidden bg-cinnabar-deep">
        <img
          src={wedding.gallery[2]}
          alt=""
          className="h-full w-full object-cover object-[center_28%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cinnabar-deep/10 via-transparent to-cinnabar-deep/75" />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-cinnabar-deep/45 to-transparent" />
      </div>
    </div>
  )
}
