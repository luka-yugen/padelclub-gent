// The court's hours are grouped per day in the booking form (src/components/site/SlotPicker.tsx).
import { describe, expect, it } from 'vitest'
import { groupByDay } from '../../src/components/site/SlotPicker'

describe('groupByDay', () => {
  it('keeps the order and puts each hour under its own day', () => {
    const hour = (id: number, day: string) => ({ id, day, hour: `${17 + id}:00`, placesLeft: 1 })
    const groups = groupByDay([hour(1, 'Friday 4 December'), hour(2, 'Friday 4 December'), hour(3, 'Saturday 5 December')])
    expect(groups.map(([day, hours]) => [day, hours.map((h) => h.id)])).toEqual([
      ['Friday 4 December', [1, 2]],
      ['Saturday 5 December', [3]],
    ])
  })
})
