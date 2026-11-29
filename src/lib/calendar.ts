function stamp(date: Date): string {
  const pad = (value: number) => value.toString().padStart(2, '0')
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  )
}

export function calendarUrl(iso: string, title: string): string {
  const start = new Date(iso)
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000)
  const text = encodeURIComponent(title)
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${stamp(start)}/${stamp(end)}`
}
