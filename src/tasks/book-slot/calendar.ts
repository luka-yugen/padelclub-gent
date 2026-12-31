// The "Add to calendar" file of a booking (.ics, the format every calendar app reads). It holds only the
// court, the hour and the place: never the booking's name, e-mail address or note.

const HOUR = 60 * 60 * 1000

// 2026-12-28T17:00:00.000Z -> 20261228T170000Z. In UTC, so every calendar shows the right local time.
const stamp = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, '')

// In this format a backslash, a comma, a semicolon and a new line need a backslash.
const escape = (text: string) => text.replace(/[\\,;]/g, '\\$&').replace(/\r?\n/g, '\\n')

// A line may be at most 75 bytes: a longer one goes on in the next line, after a space.
function fold(line: string): string {
  const parts: string[] = []
  let part = ''
  for (const letter of line) {
    if (Buffer.byteLength(part + letter) > 74) {
      parts.push(part)
      part = ''
    }
    part += letter
  }
  return [...parts, part].join('\r\n ')
}

type CourtHour = { bookingId: number; court: string; startsAt: string; place?: string | null; now?: Date }

/** The calendar file for one booked hour. */
export function calendarFile({ bookingId, court, startsAt, place, now = new Date() }: CourtHour): string {
  const start = new Date(startsAt)
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Leie Padel Club//Court booking//EN',
    'BEGIN:VEVENT',
    // The same booking always has the same UID, so adding it twice does not make two entries.
    `UID:booking-${bookingId}@leiepadel.example`,
    `DTSTAMP:${stamp(now)}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(new Date(start.getTime() + HOUR))}`,
    `SUMMARY:${escape(`Padel: ${court}`)}`,
    ...(place ? [`LOCATION:${escape(place)}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].map(fold).join('\r\n')
}
