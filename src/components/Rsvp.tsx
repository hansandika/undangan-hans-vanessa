import { useState, type FormEvent } from 'react'
import { guestFromQuery, type Attendance } from '../data/wedding'
import { useGuestbook } from '../hooks/useGuestbook'
import { useI18n } from '../i18n/LocaleContext'
import { dateLocale, trackingClass } from '../i18n/locale'
import { SectionHeading } from './Ornaments'
import { Reveal } from './Reveal'

const attendanceTone: Record<Attendance, string> = {
  hadir: 'text-cinnabar',
  'tidak-hadir': 'text-ink-soft',
  ragu: 'text-gold-deep',
}

export function Rsvp() {
  const { locale, t } = useI18n()
  const { entries, addEntry, ready } = useGuestbook()
  const [name, setName] = useState(() => guestFromQuery() ?? '')
  const [attendance, setAttendance] = useState<Attendance>('hadir')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [justSent, setJustSent] = useState(false)
  const [clock, setClock] = useState(() => Date.now())

  const attendanceOptions: { value: Attendance; label: string }[] = [
    { value: 'hadir', label: t.rsvp.hadir },
    { value: 'tidak-hadir', label: t.rsvp.tidakHadir },
    { value: 'ragu', label: t.rsvp.ragu },
  ]

  const attendanceLabel: Record<Attendance, string> = {
    hadir: t.rsvp.hadir,
    'tidak-hadir': t.rsvp.tidakHadir,
    ragu: t.rsvp.ragu,
  }

  function formatWhen(iso: string) {
    const diff = clock - new Date(iso).getTime()
    const minutes = Math.round(diff / 60000)
    const relative = new Intl.RelativeTimeFormat(dateLocale(locale), { numeric: 'auto' })
    if (Math.abs(minutes) < 60) return relative.format(-Math.max(minutes, 0), 'minute')
    const hours = Math.round(minutes / 60)
    if (Math.abs(hours) < 24) return relative.format(-hours, 'hour')
    const days = Math.round(hours / 24)
    if (Math.abs(days) < 30) return relative.format(-days, 'day')
    return relative.format(-Math.round(days / 30), 'month')
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedMessage = message.trim()
    if (!trimmedName) {
      setError(t.rsvp.errorName)
      return
    }
    if (!trimmedMessage) {
      setError(t.rsvp.errorMessage)
      return
    }
    addEntry({ name: trimmedName, attendance, message: trimmedMessage })
    setName('')
    setAttendance('hadir')
    setMessage('')
    setError('')
    setJustSent(true)
    setClock(Date.now())
  }

  const wishCount =
    entries.length === 1 ? t.rsvp.wishOne : t.rsvp.wishMany.replace('{count}', String(entries.length))

  return (
    <section id="rsvp" className="scroll-mt-20 px-3 py-16 sm:px-5">
      <Reveal>
        <div className="mx-auto max-w-lg rounded-[2rem] border border-gold/30 bg-paper px-5 py-10 shadow-[0_28px_60px_-40px_rgb(111_18_32_/_0.5)] sm:px-8">
          <SectionHeading kicker={t.rsvp.kicker} title={t.rsvp.title} />
          <p className="mx-auto mt-4 max-w-md text-center text-sm leading-relaxed text-ink-soft">
            {t.rsvp.intro}
          </p>

          <form onSubmit={onSubmit} className="mt-8 text-left">
            <label className={`block text-[11px] text-ink-soft ${trackingClass(locale)}`}>
              {t.rsvp.name}
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full rounded-xl border border-sand bg-ivory px-4 py-3 text-base tracking-normal text-ink outline-none focus:border-gold-deep"
                placeholder={t.rsvp.namePlaceholder}
                autoComplete="name"
              />
            </label>

            <fieldset className="mt-5">
              <legend className={`text-[11px] text-ink-soft ${trackingClass(locale)}`}>
                {t.rsvp.attendance}
              </legend>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {attendanceOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-full border px-2 py-2.5 text-center text-xs font-medium transition ${
                      attendance === option.value
                        ? 'border-cinnabar bg-cinnabar text-ivory'
                        : 'border-sand bg-ivory text-ink-soft'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value={option.value}
                      checked={attendance === option.value}
                      onChange={() => setAttendance(option.value)}
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className={`mt-5 block text-[11px] text-ink-soft ${trackingClass(locale)}`}>
              {t.rsvp.message}
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={4}
                className="mt-2 w-full resize-none rounded-xl border border-sand bg-ivory px-4 py-3 text-base tracking-normal text-ink outline-none focus:border-gold-deep"
                placeholder={t.rsvp.messagePlaceholder}
              />
            </label>

            {error ? <p className="mt-3 text-sm text-cinnabar">{error}</p> : null}
            {justSent ? <p className="mt-3 text-sm text-cinnabar-deep">{t.rsvp.success}</p> : null}

            <button
              type="submit"
              className="btn-cinnabar mt-6 rounded-full px-6 py-3 text-sm font-medium"
            >
              {t.rsvp.submit}
            </button>
            <p className="mt-3 text-[11px] leading-relaxed text-ink-soft/75">{t.rsvp.demo}</p>
          </form>
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-12 max-w-lg">
        <h3
          className={`text-center font-display text-3xl text-cinnabar-deep ${
            locale === 'zh' ? 'font-semibold' : 'italic'
          }`}
        >
          {t.rsvp.book}
        </h3>
        {!ready ? (
          <p className="mt-4 text-center text-sm text-ink-soft">{t.rsvp.loading}</p>
        ) : entries.length === 0 ? (
          <p className="mt-4 text-center text-sm leading-relaxed text-ink-soft">{t.rsvp.empty}</p>
        ) : (
          <>
            <p className="mt-2 text-center text-sm text-gold-deep">{wishCount}</p>
            <ul className="mt-4 divide-y divide-gold/35">
              {entries.map((entry) => (
                <li key={entry.id} className="py-4 text-left">
                  <p className="font-display text-xl text-cinnabar">{entry.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink">{entry.message}</p>
                  <p className="mt-2 text-[11px] text-ink-soft">
                    {formatWhen(entry.createdAt)}
                    <span className={attendanceTone[entry.attendance]}>
                      {' '}
                      · {attendanceLabel[entry.attendance]}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
      </Reveal>
    </section>
  )
}
