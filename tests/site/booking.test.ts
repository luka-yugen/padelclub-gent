// Our primary task, "book a court for an hour", on the test database: what is saved, and what is refused.
// The starter's own booking tests stopped running when the site got its own name (tsconfig.site.json).
import { randomUUID } from 'node:crypto'
import { beforeAll, beforeEach, afterAll, describe, expect, it } from 'vitest'
import type { Payload } from 'payload'
import { createBooking } from '../../src/tasks/book-slot/createBooking'
import { bookingIdFromRef, bookingRef } from '../../src/tasks/book-slot/receipt'
import { getTestPayload, resetCollections } from '../setup/payload'
import { refuseUnlessThrowAwayTestDatabase } from '../setup/safety'

refuseUnlessThrowAwayTestDatabase()
const COLLECTIONS = ['bookings', 'timeSlots', 'clinics', 'throttle']
const TAKEN = 'Someone has just booked this hour. Choose another hour.'

describe('book a court for an hour', () => {
  let p: Payload
  let hour: number
  let pastHour: number
  let device = 0

  beforeAll(async () => {
    p = await getTestPayload()
  })
  beforeEach(async () => {
    await resetCollections(COLLECTIONS)
    const court = await p.create({ collection: 'clinics', data: { name: 'Test court', slug: 'test-court', setting: 'indoor', summary: 'A test court.' } })
    const slot = async (days: number) =>
      (await p.create({ collection: 'timeSlots', data: { clinic: court.id, startsAt: new Date(Date.now() + days * 86_400_000).toISOString(), places: 1 } })).id
    hour = await slot(2)
    pastHour = await slot(-1)
  })
  afterAll(() => resetCollections(COLLECTIONS))

  // The form as the browser sends it. Every send comes from another device, unless a test says otherwise.
  function book(fields: Record<string, string> = {}, ip = `198.51.100.${++device}`) {
    const form = new FormData()
    const all = { clinic: 'test-court', timeSlot: String(hour), name: 'Test Person', email: 'test@leiepadel.example', note: '', rackets: '', requestId: randomUUID(), ...fields }
    for (const [name, value] of Object.entries(all)) form.append(name, value)
    return createBooking(form, { payload: p, ip, now: new Date() })
  }
  const saved = async () => (await p.find({ collection: 'bookings', depth: 0, pagination: false })).docs

  it('saves a booking for a free hour, with the rackets to rent', async () => {
    expect(await book({ rackets: '2' })).toMatchObject({ ok: true })
    expect(await saved()).toMatchObject([{ timeSlot: hour, name: 'Test Person', rackets: 2 }])
  })

  it('refuses an hour that is already booked, and keeps what the player typed', async () => {
    await book()
    expect(await book({ name: 'Second Player' })).toMatchObject({ ok: false, errors: { timeSlot: TAKEN }, values: { name: 'Second Player' } })
    expect(await saved()).toHaveLength(1)
  })

  it.each([
    ['no hour', { timeSlot: '' }, 'timeSlot'],
    ['no name', { name: '' }, 'name'],
    ['a wrong e-mail address', { email: 'not-an-address' }, 'email'],
    ['nine rackets', { rackets: '9' }, 'rackets'],
  ])('saves nothing with %s, and says which field is wrong', async (_, fields, field) => {
    expect(await book(fields)).toMatchObject({ ok: false, field })
    expect(await saved()).toHaveLength(0)
  })

  it('refuses an hour that has already started', async () => {
    expect(await book({ timeSlot: String(pastHour) })).toMatchObject({ ok: false, field: 'timeSlot' })
    expect(await saved()).toHaveLength(0)
  })

  it('saves one booking when the same form is sent twice', async () => {
    const requestId = randomUUID()
    const first = await book({ requestId })
    expect(await book({ requestId })).toEqual(first)
    expect(await saved()).toHaveLength(1)
  })

  it('never shows a booking to someone who is not logged in', async () => {
    await book()
    await expect(p.find({ collection: 'bookings', overrideAccess: false })).rejects.toThrow()
  })

  it('accepts only a confirmation link the site signed itself', () => {
    expect(bookingIdFromRef(bookingRef(42))).toBe(42)
    expect(bookingIdFromRef(bookingRef(42).replace('42.', '43.'))).toBeNull()
  })
})
