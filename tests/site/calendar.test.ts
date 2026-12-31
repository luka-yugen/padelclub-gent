// "Add to calendar" on the booking confirmation: the file itself, and who can get it.
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import type { Payload } from 'payload'
import { GET } from '../../src/app/(site)/courts/[slug]/booked/calendar/route'
import { calendarFile } from '../../src/tasks/book-slot/calendar'
import { bookingRef } from '../../src/tasks/book-slot/receipt'
import { getTestPayload, resetCollections } from '../setup/payload'
import { refuseUnlessThrowAwayTestDatabase } from '../setup/safety'

refuseUnlessThrowAwayTestDatabase()
const COLLECTIONS = ['bookings', 'timeSlots', 'clinics']

describe('calendarFile', () => {
  it('holds one hour in UTC, escapes commas and keeps lines within 75 bytes', () => {
    const file = calendarFile({ bookingId: 7, court: 'Court 1', startsAt: '2026-12-28T17:00:00.000Z', place: 'The courts by the Leie, Leiekaai 999, 9000 Ghent, next to the bicycle bridge' })
    expect(file).toContain('DTSTART:20261228T170000Z\r\nDTEND:20261228T180000Z\r\n')
    expect(file).toContain('SUMMARY:Padel: Court 1')
    expect(file.replace(/\r\n /g, '')).toContain('LOCATION:The courts by the Leie\\, Leiekaai 999\\, 9000 Ghent\\, next to the bicycle bridge')
    for (const line of file.split('\r\n')) expect(Buffer.byteLength(line)).toBeLessThanOrEqual(75)
  })
})

describe('/courts/<slug>/booked/calendar', () => {
  let p: Payload
  let booking: number

  beforeAll(async () => {
    p = await getTestPayload()
    await resetCollections(COLLECTIONS)
    const court = await p.create({ collection: 'clinics', data: { name: 'Test court', slug: 'test-court', setting: 'indoor', summary: 'A test court.' } })
    const slot = await p.create({ collection: 'timeSlots', data: { clinic: court.id, startsAt: new Date(Date.now() + 86_400_000).toISOString(), places: 1 } })
    booking = (await p.create({ collection: 'bookings', data: { timeSlot: slot.id, name: 'Test Person', email: 'test@leiepadel.example' } })).id
  })
  afterAll(() => resetCollections(COLLECTIONS))

  const get = (ref: string, slug = 'test-court') =>
    GET(new Request(`http://localhost/courts/${slug}/booked/calendar?ref=${ref}`), { params: Promise.resolve({ slug }) })

  it('gives the file for a signed link, without the name or the e-mail address', async () => {
    const answer = await get(bookingRef(booking))
    const file = await answer.text()
    expect(answer.status).toBe(200)
    expect(answer.headers.get('Content-Type')).toContain('text/calendar')
    expect(file).toContain('SUMMARY:Padel: Test court')
    expect(file).not.toMatch(/Test Person|test@leiepadel/)
  })

  it('gives nothing for a made-up link or another court', async () => {
    expect((await get(`${booking}.${'0'.repeat(32)}`)).status).toBe(404)
    expect((await get(bookingRef(booking), 'other-court')).status).toBe(404)
  })
})
