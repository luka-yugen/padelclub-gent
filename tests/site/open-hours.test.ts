// The courts always have two weeks of hours to book, without anybody adding them in /admin.
import { afterAll, beforeEach, describe, expect, it } from 'vitest'
import type { Payload } from 'payload'
import { keepHoursOpen } from '../../src/tasks/book-slot/openHours'
import { getTestPayload, resetCollections } from '../setup/payload'
import { refuseUnlessThrowAwayTestDatabase } from '../setup/safety'

refuseUnlessThrowAwayTestDatabase()
const COLLECTIONS = ['bookings', 'timeSlots', 'clinics']
// Wednesday 30 December 2026, 19:30 in Ghent: today only 20:00 and 21:00 are still to come.
const NOW = new Date('2026-12-30T18:30:00Z')

describe('keepHoursOpen', () => {
  let p: Payload
  let court: number

  beforeEach(async () => {
    p = await getTestPayload()
    await resetCollections(COLLECTIONS)
    court = (await p.create({ collection: 'clinics', data: { name: 'Test court', slug: 'test-court', setting: 'indoor', summary: 'A test court.' } })).id
  })
  afterAll(() => resetCollections(COLLECTIONS))

  const add = (startsAt: string) => p.create({ collection: 'timeSlots', data: { clinic: court, startsAt, places: 1 } })
  const starts = async () =>
    (await p.find({ collection: 'timeSlots', sort: 'startsAt', depth: 0, pagination: false })).docs.map((slot) => slot.startsAt)

  it('opens the hours of today that are still to come, and fourteen days more', async () => {
    await keepHoursOpen(p, NOW)
    const hours = await starts()
    expect(hours).toHaveLength(2 + 14 * 4)
    expect(hours[0]).toBe('2026-12-30T19:00:00.000Z')
    expect(hours.at(-1)).toBe('2027-01-13T20:00:00.000Z')
  })

  it('starts again when the last hour has passed', async () => {
    await add('2026-12-15T20:00:00.000Z')
    await keepHoursOpen(p, NOW)
    expect(await starts()).toHaveLength(1 + 2 + 14 * 4)
  })

  it('adds nothing twice, also when two visits come at the same moment', async () => {
    await Promise.all([keepHoursOpen(p, NOW), keepHoursOpen(p, NOW), keepHoursOpen(p, NOW)])
    await keepHoursOpen(p, NOW)
    const hours = await starts()
    expect(hours).toHaveLength(2 + 14 * 4)
    expect(new Set(hours).size).toBe(hours.length)
  })

  it('does not bring back an hour that an editor deleted', async () => {
    await keepHoursOpen(p, NOW)
    await p.delete({ collection: 'timeSlots', where: { startsAt: { equals: '2027-01-05T17:00:00.000Z' } } })
    await keepHoursOpen(p, new Date('2026-12-31T18:30:00Z'))
    const hours = await starts()
    expect(hours).not.toContain('2027-01-05T17:00:00.000Z')
    expect(hours.at(-1)).toBe('2027-01-14T20:00:00.000Z')
  })

  it('keeps 18:00 at 18:00 when the clocks change', async () => {
    await keepHoursOpen(p, new Date('2027-03-27T06:00:00Z'))
    const hours = await starts()
    expect(hours[0]).toBe('2027-03-27T17:00:00.000Z')
    expect(hours[4]).toBe('2027-03-28T16:00:00.000Z')
  })
})
