// Keeps two weeks of hours open on every court, so a user can always book.
//
// WHY: hours were added by hand in /admin. When nobody did that, every court said "No free hours" and
// our primary task stopped working. Now the courts pages call keepHoursOpen() before they show the
// hours. Most visits only ask the database one short question; about once a day a visit adds one day.
//
// It only adds days AFTER a court's last hour. So an editor can still add hours further ahead, or
// delete an hour in between (a tournament, a repair): a deleted hour does not come back.
import { sql, type PostgresAdapter } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'
import { SITE_TIME_ZONE } from '@/lib/format'

// The hours a court opens each day, on the clock in Ghent, and how many days ahead they open.
const OPENING_HOURS = [18, 19, 20, 21]
const DAYS_AHEAD = 14

// Any fixed number will do: it only has to be the same one every time (see the lock below).
const LOCK = 20_1812

/** Adds the hours that are missing at the end of each court's list. Safe to call on every visit. */
export async function keepHoursOpen(payload: Payload, now = new Date()): Promise<void> {
  try {
    const { drizzle } = payload.db as unknown as PostgresAdapter
    const moment = sql`${now.toISOString()}::timestamptz`
    const today = sql`(${moment} at time zone ${SITE_TIME_ZONE}::text)::date`
    // The day of each court's last hour; nothing for a court without hours.
    const lastDay = sql`(select (max(t.starts_at) at time zone ${SITE_TIME_ZONE}::text)::date from time_slots t where t.clinic_id = c.id)`

    const behind = await drizzle.execute(
      sql`select c.id from clinics c where coalesce(${lastDay}, ${today}) < ${today} + ${DAYS_AHEAD}::int limit 1`,
    )
    if (behind.rows.length === 0) return

    await drizzle.transaction(async (tx) => {
      // Two visits at the same moment must not both add the same hours: the second one waits here until
      // the first has finished, and then finds nothing left to add.
      await tx.execute(sql`select pg_advisory_xact_lock(${LOCK}::bigint)`)
      // Each day and hour is turned from the clock in Ghent into world time by the database, so 18:00
      // stays 18:00 when the clocks change.
      await tx.execute(sql`
        insert into time_slots (clinic_id, starts_at, places)
        select c.id, slot.starts_at, 1
        from clinics c
        cross join generate_series(0, ${DAYS_AHEAD}::int) as ahead(days)
        cross join unnest(array[${sql.join(OPENING_HOURS.map((hour) => sql`${hour}::int`), sql`, `)}]) as opening(hour)
        cross join lateral (
          select (${today} + ahead.days + make_time(opening.hour, 0, 0)) at time zone ${SITE_TIME_ZONE}::text as starts_at
        ) as slot
        where slot.starts_at > ${moment}
          and ${today} + ahead.days > coalesce(${lastDay}, ${today} - 1)
        order by slot.starts_at, c.id`)
    })
  } catch (error) {
    // The page still works with the hours that are there, so a problem here must not take it down.
    payload.logger.error({ err: error }, 'Could not open new hours on the courts.')
  }
}
