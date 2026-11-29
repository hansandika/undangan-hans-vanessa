import { useEffect, useRef, useState } from 'react'
import { wedding } from '../data/wedding'
import { useI18n } from '../i18n/LocaleContext'
import { SectionHeading } from './Ornaments'
import { Reveal } from './Reveal'

const frames = ['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-[5/4]']
const positions = ['center 48%', 'center 42%', 'center 36%', 'center 42%', 'center 46%']

export function Gallery() {
  const { locale, t } = useI18n()
  const [active, setActive] = useState<number | null>(null)
  const touchX = useRef(0)
  const closingStyle = locale === 'zh' ? 'font-semibold' : 'italic'

  useEffect(() => {
    if (active === null) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') move(1)
      if (event.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  function move(step: number) {
    setActive((current) => {
      if (current === null) return current
      return (current + step + wedding.gallery.length) % wedding.gallery.length
    })
  }

  return (
    <section id="galeri" className="scroll-mt-20 bg-cinnabar px-3 pb-8 pt-16 text-ivory">
      <Reveal>
        <SectionHeading kicker={t.gallery.kicker} title={t.gallery.title} tone="ivory" />
      </Reveal>

      <div className="mx-auto mt-8 columns-2 gap-2">
        {wedding.gallery.map((src, index) => {
          const item = t.gallery.items[index]
          return (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index)}
              className="mb-2 block w-full break-inside-avoid overflow-hidden rounded-2xl"
            >
              <img
                src={src}
                alt={item.alt}
                style={{ objectPosition: positions[index] ?? 'center' }}
                className={`w-full object-cover ${frames[index] ?? 'aspect-[3/4]'}`}
              />
            </button>
          )
        })}
      </div>

      <p className={`mx-auto mt-8 max-w-sm text-center font-display text-xl leading-snug text-cream ${closingStyle}`}>
        {t.gallery.closing}
      </p>

      {active !== null ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1a1412] p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.dialog}
          onClick={() => setActive(null)}
        >
          <p className="absolute left-4 top-4 text-sm text-ivory/80">
            {active + 1} / {wedding.gallery.length}
          </p>
          <button
            type="button"
            onClick={() => setActive(null)}
            className="absolute right-4 top-4 text-sm text-ivory"
          >
            {t.gallery.close}
          </button>
          <button
            type="button"
            aria-label={t.gallery.previous}
            onClick={(event) => {
              event.stopPropagation()
              move(-1)
            }}
            className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-3xl text-ivory"
          >
            ‹
          </button>
          <figure
            className="w-full max-w-lg"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={(event) => {
              touchX.current = event.touches[0]?.clientX ?? 0
            }}
            onTouchEnd={(event) => {
              const end = event.changedTouches[0]?.clientX ?? touchX.current
              const delta = end - touchX.current
              if (delta > 48) move(-1)
              if (delta < -48) move(1)
            }}
          >
            <img
              src={wedding.gallery[active]}
              alt={t.gallery.items[active].alt}
              className="max-h-[78vh] w-full rounded-2xl object-contain"
            />
            <figcaption className="mt-3 text-center font-display text-lg text-ivory">
              {t.gallery.items[active].caption}
            </figcaption>
          </figure>
          <button
            type="button"
            aria-label={t.gallery.next}
            onClick={(event) => {
              event.stopPropagation()
              move(1)
            }}
            className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-3xl text-ivory"
          >
            ›
          </button>
        </div>
      ) : null}
    </section>
  )
}
