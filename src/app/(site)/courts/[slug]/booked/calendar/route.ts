// "Add to calendar" on the booking confirmation: /courts/<slug>/booked/calendar?ref=<booking>.<signature>.
// Like the confirmation page, it answers only when the link's signature is right
// (src/tasks/book-slot/receipt.ts) and the booking is for this court.
import { getPayload } from 'payload'
import config from '@/payload.config'
import { calendarFile } from '@/tasks/book-slot/calendar'
import { bookingIdFromRef } from '@/tasks/book-slot/receipt'

export const dynamic = 'force-dynamic'

const notFound = () => new Response('This booking could not be found.', { status: 404 })

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const id = bookingIdFromRef(new URL(request.url).searchParams.get('ref'))
  if (id === null) return notFound()

  const payload = await getPayload({ config })
  // Bookings are private: this server code reads only which hour it is for, never the name or e-mail.
  const booking = await payload.findByID({ collection: 'bookings', id, depth: 0, select: { timeSlot: true }, overrideAccess: true, disableErrors: true })
  if (typeof booking?.timeSlot !== 'number') return notFound()
  const slot = await payload.findByID({ collection: 'timeSlots', id: booking.timeSlot, depth: 1, joins: false, disableErrors: true })
  const court = typeof slot?.clinic === 'object' ? slot.clinic : null
  if (!slot || court?.slug !== (await params).slug) return notFound()

  const { place } = await payload.findGlobal({ slug: 'site-facts', depth: 0 })
  return new Response(calendarFile({ bookingId: id, court: court.name, startsAt: slot.startsAt, place }), {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="padel-booking.ics"',
      'Cache-Control': 'private, no-store',
    },
  })
}
