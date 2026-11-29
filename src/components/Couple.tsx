import { wedding } from '../data/wedding'
import { useI18n } from '../i18n/LocaleContext'
import { trackingClass } from '../i18n/locale'
import { DoubleHappiness, SectionHeading } from './Ornaments'
import { Reveal } from './Reveal'

export function Couple() {
  const { locale, t } = useI18n()
  const people = [
    { person: wedding.couple.groom, copy: t.couple.groom },
    { person: wedding.couple.bride, copy: t.couple.bride },
  ]
  const nameStyle = locale === 'zh' ? 'font-semibold' : 'italic'

  return (
    <section id="mempelai" className="px-5 py-20">
      <Reveal>
        <SectionHeading kicker={t.couple.kicker} title={t.couple.title} />
        <p
          className={`mx-auto mt-5 max-w-md text-center text-lg leading-relaxed text-ink-soft ${
            locale === 'zh' ? 'font-sans' : 'font-display italic'
          }`}
        >
          {t.hero.poetic}
        </p>
      </Reveal>

      <div className="mx-auto mt-14 flex max-w-md flex-col items-center gap-14">
        {people.map(({ person, copy }, index) => (
          <Reveal key={person.name} delayMs={index * 90} className="w-full">
            {index === 1 ? (
              <DoubleHappiness className="mb-12 block text-center text-3xl text-cinnabar/80" />
            ) : null}
            <article className="flex flex-col items-center text-center">
              <div className="arch-frame aspect-[3/4] w-[min(78%,280px)]">
                <img
                  src={person.photo}
                  alt={person.name}
                  style={{ objectPosition: person.photoPosition }}
                />
              </div>
              <p className={`mt-6 text-[11px] text-gold-deep ${trackingClass(locale, 'wide')}`}>{copy.role}</p>
              <h3 className={`mt-2 font-display text-4xl text-cinnabar-deep sm:text-5xl ${nameStyle}`}>
                {person.name}
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">{copy.parents}</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink">{copy.bio}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
