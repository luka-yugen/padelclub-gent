// Small helpers that turn stored values into the words users read. Every page uses these, so a price
// or a time looks the same everywhere on the site (and you change the format here, once).
import type { Media } from '@/payload-types'

// The time zone every time on the site is shown in: the club's own. The database keeps UTC.
export const SITE_TIME_ZONE = 'Europe/Brussels'

/** 15 -> "EUR 15". */
export function formatPrice(euros: number): string {
  return `EUR ${euros}`
}

type CourtFacts = { setting?: string | null; pricePerHour?: number | null }

/** A court's two facts in one line: "Indoor · EUR 32 an hour", or only what the record has. */
export function courtFacts({ setting, pricePerHour }: CourtFacts): string {
  const where = setting === 'outdoor' ? 'Outdoor' : setting === 'indoor' ? 'Indoor' : null
  const price = pricePerHour == null ? null : `${formatPrice(pricePerHour)} an hour`
  return [where, price].filter(Boolean).join(' · ')
}

/**
 * When a court hour starts, as people in Brussels read it: "Saturday 10 October, 15:00".
 * The database keeps every time in UTC (world time), which is 1 hour behind Brussels in winter and 2 in
 * summer, so the stored value is always turned into Brussels time first. The list, the form and the
 * confirmation all use this, so a slot reads the same everywhere.
 */
export function formatSlotTime(startsAt: string | Date): string {
  return `${formatSlotDay(startsAt)}, ${formatSlotHour(startsAt)}`
}

/** The day of a court hour in Brussels: "Friday 4 December". */
export function formatSlotDay(startsAt: string | Date): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone: SITE_TIME_ZONE, weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(startsAt))
}

/** The start of a court hour in Brussels: "20:00". */
export function formatSlotHour(startsAt: string | Date): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone: SITE_TIME_ZONE, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(startsAt))
}

/** Whether a court hour can still be booked, in words: "Available" or "Booked". One group books a whole hour. */
export function placesLabel(placesLeft: number): string {
  return placesLeft <= 0 ? 'Booked' : 'Available'
}

/**
 * An image record from the media library, ready for next/image: its address, its description (alt)
 * and its size. Returns null when there is no image, or it was only stored as a number (depth 0).
 */
export function imageFrom(media: number | Media | null | undefined) {
  if (!media || typeof media !== 'object' || !media.url) return null
  return { src: media.url, alt: media.alt, width: media.width ?? 1200, height: media.height ?? 800 }
}
