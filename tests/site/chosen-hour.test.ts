// The courts page links each free hour to the court's page with ?hour=<slot id>: that hour starts chosen
// in the booking form, but only while it is still free.
import { renderToString } from 'react-dom/server'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import type { Payload } from 'payload'
import ClinicPage from '../../src/app/(site)/courts/[slug]/page'
import { getTestPayload, resetCollections } from '../setup/payload'
import { refuseUnlessThrowAwayTestDatabase } from '../setup/safety'

refuseUnlessThrowAwayTestDatabase()
const COLLECTIONS = ['bookings', 'timeSlots', 'clinics']
const GONE = 'The hour you chose is no longer available.'

describe('an hour chosen on the courts page', () => {
  let p: Payload
  let free: number
  let taken: number

  beforeAll(async () => {
    p = await getTestPayload()
    await resetCollections(COLLECTIONS)
    const court = await p.create({ collection: 'clinics', data: { name: 'Test court', slug: 'test-court', setting: 'indoor', pricePerHour: 32, summary: 'A test court.' } })
    const slot = async (days: number) =>
      (await p.create({ collection: 'timeSlots', data: { clinic: court.id, startsAt: new Date(Date.now() + days * 86_400_000).toISOString(), places: 1 } })).id
    free = await slot(2)
    taken = await slot(3)
    await p.create({ collection: 'bookings', data: { timeSlot: taken, name: 'Test Person', email: 'test@leiepadel.example' } })
  })
  afterAll(() => resetCollections(COLLECTIONS))

  const page = async (hour?: string) =>
    renderToString(await ClinicPage({ params: Promise.resolve({ slug: 'test-court' }), searchParams: Promise.resolve({ hour }) })).replace(/<!-- -->/g, '')
  const checkedRadios = (html: string) => (html.match(/<input[^>]*type="radio"[^>]*>/g) ?? []).filter((input) => / checked=/.test(input))

  it('is chosen in the form, with the price above the button', async () => {
    const html = await page(String(free))
    expect(checkedRadios(html)).toHaveLength(1)
    expect(checkedRadios(html)[0]).toContain(`value="${free}"`)
    expect(html).toContain('EUR 32 for the court. You pay at the bar.')
    expect(html).not.toContain(GONE)
  })

  it('is not chosen once someone else booked it, and the form says so', async () => {
    const html = await page(String(taken))
    expect(checkedRadios(html)).toHaveLength(0)
    expect(html).toContain(GONE)
  })

  it('changes nothing when the address names no hour', async () => {
    const html = await page()
    expect(checkedRadios(html)).toHaveLength(0)
    expect(html).not.toContain(GONE)
  })
})
