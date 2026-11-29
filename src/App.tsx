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

  return (
    <div className="paper-bg min-h-dvh lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(320px,480px)]">
      <audio ref={audioRef} src={wedding.music.src} loop preload="auto" />
      {bootDone ? null : <Boot />}

      <aside className="relative hidden lg:sticky lg:top-0 lg:z-10 lg:block lg:h-dvh lg:self-start">
        <Cover variant="atmosphere" />
      </aside>

      <div className="relative min-w-0">
        {opened ? (
          <main>
            <Hero />
            <Reveal>
              <Portrait
                src={wedding.gallery[1]}
                alt={t.gallery.items[1].alt}
                position="center 28%"
              />
            </Reveal>
            <SaveTheDate />
            <Couple />
            <Reveal>
              <Portrait
                src={wedding.gallery[2]}
                alt={t.gallery.items[2].alt}
                position="center 35%"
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

      {bootDone ? (
        <>
          <div className="fixed right-4 top-4 z-40">
            <LanguageSwitcher variant={opened ? 'light' : 'dark'} />
          </div>
          <MusicToggle
            playing={playing}
            onToggle={toggleMusic}
            className={
              opened
                ? 'fixed bottom-6 left-6 z-40 hidden lg:flex'
                : 'fixed bottom-6 left-4 z-40'
            }
          />
        </>
      ) : null}
    </div>
  )
}
