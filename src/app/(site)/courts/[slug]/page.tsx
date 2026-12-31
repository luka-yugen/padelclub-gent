// One court's page, /courts/<slug>: our primary task, "book a court for an hour". It shows the court,
// its features (one side of the many-to-many) and the booking form with the hours that have not
// started yet, each free or booked.
// The checks and the save are in src/tasks/book-slot/ (see its README.md).
//
// Bookings are private: this page reads only HOW MANY bookings each slot has, never a name or an
// e-mail address.
import { randomUUID } from 'node:crypto'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { BookingForm } from '@/components/site/BookingForm'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { formatPrice, formatSlotDay, formatSlotHour, imageFrom } from '@/lib/format'
import { membersAreaOn, signedInMember } from '@/lib/membersArea'
import config from '@/payload.config'
import { keepHoursOpen } from '@/tasks/book-slot/openHours'

export const dynamic = 'force-dynamic'

// The clinic's picture, from the media library (the seed uploads it). To use another one, upload it
// in /admin and put its file name here.
const CLINIC_IMAGE = 'padel-rackets'

type Props = { params: Promise<{ slug: string }>; searchParams?: Promise<{ hour?: string | string[] }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findClinic = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'clinics', where: { slug: { equals: slug } }, depth: 1, limit: 1, joins: false })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const clinic = await findClinic((await params).slug)
  if (!clinic) return {}
  return { title: clinic.name, description: clinic.summary }
}

export default async function ClinicPage({ params, searchParams }: Props) {
  const clinic = await findClinic((await params).slug)
  // No clinic with this slug: the "not found" page, which explains and offers a way on.
  if (!clinic) notFound()
  const payload = await getPayload({ config })

  // First make sure that the coming two weeks are open.
  await keepHoursOpen(payload)
  // The clinic's time slots that have not started yet, earliest first. At most the next 100: the
  // later ones appear here as the earlier ones pass.
  const upcoming = await payload.find({
    collection: 'timeSlots',
    where: { clinic: { equals: clinic.id }, startsAt: { greater_than: new Date().toISOString() } },
    sort: 'startsAt',
    depth: 0,
    limit: 100,
    joins: false,
  })
  // The bookings of those slots, in one question to the database. Bookings are private, so this
  // server code reads them with overrideAccess: true, and `select` fetches only which slot each one is
  // for: never a name or an e-mail address. (No slots: nothing to ask.)
  const booked = upcoming.docs.length === 0 ? { docs: [] } : await payload.find({
    collection: 'bookings',
    where: { timeSlot: { in: upcoming.docs.map((slot) => slot.id) } },
    select: { timeSlot: true },
    depth: 0,
    pagination: false,
    overrideAccess: true,
  })
  // How many bookings each slot has: slot id -> number of bookings.
  const taken = new Map<number, number>()
  for (const booking of booked.docs) {
    const slotId = booking.timeSlot as number
    taken.set(slotId, (taken.get(slotId) ?? 0) + 1)
  }
  // For each slot: its time in words and how many places are left.
  const slots = upcoming.docs.map((slot) => ({
    id: slot.id,
    day: formatSlotDay(slot.startsAt),
    hour: formatSlotHour(slot.startsAt),
    placesLeft: Math.max(0, slot.places - (taken.get(slot.id) ?? 0)),
  }))
  // The courts page links each free hour as ?hour=<slot id>: that hour starts chosen in the form, but only
  // while it is still free. Anything else in the address chooses nothing.
  const asked = (await searchParams)?.hour
  const hour = typeof asked === 'string' ? asked : undefined
  const chosen = slots.find((slot) => String(slot.id) === hour && slot.placesLeft > 0)
  const allFull = slots.length > 0 && slots.every((slot) => slot.placesLeft === 0)

  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: CLINIC_IMAGE } }, limit: 1 })).docs[0]
  // The place, from the Site facts global (src/globals/SiteFacts.ts).
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })
  // The court's features, read at depth 1 as whole records (a deleted one comes back as a bare id).
  const features = (clinic.features ?? []).filter((feature) => typeof feature === 'object')

  // The optional members' area (src/lib/membersArea.ts): who is logged in, so the form can say that
  // this booking will be saved to their account and fill in their name and e-mail address. While the
  // area is off this asks for nothing at all - not the request's headers, and not the members
  // collection - and the form below is exactly the one everyone else sees.
  const member = membersAreaOn() ? await signedInMember(payload, await headers()) : null

  return (
    <article className="pb-6">
      <ParentLink href="/courts" label="Courts" current={clinic.name} />
      <PageTitle
        title={clinic.name}
        intro="Choose an available hour and book this court for it."
        image={imageFrom(picture)}
        className="mt-3 sm:mt-4"
      />

      <div className="grid gap-block lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        {/* First in the page (a phone shows it first), on the right on wide screens. */}
        <section aria-labelledby="facts" className="framed grid gap-4 p-6 offset-coral lg:col-start-2 lg:row-start-1">
          <h2 id="facts" className="text-xl">At a glance</h2>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
            <dt className="text-ink-soft">Court</dt>
            <dd className="font-semibold">{clinic.setting === 'outdoor' ? 'Outdoor' : 'Indoor'}</dd>
            {clinic.pricePerHour != null && (
              <>
                <dt className="text-ink-soft">Price</dt>
                <dd className="font-semibold">{formatPrice(clinic.pricePerHour)} an hour, for up to four players</dd>
              </>
            )}
            {facts.place && (
              <>
                <dt className="text-ink-soft">Place</dt>
                <dd className="min-w-0 font-semibold [overflow-wrap:anywhere]">{facts.place}</dd>
              </>
            )}
          </dl>
        </section>

        <div className="grid content-start gap-block lg:col-start-1 lg:row-start-1">
          <section aria-labelledby="about" className="grid gap-3">
            <h2 id="about" className="text-2xl">About this court</h2>
            <p className="max-w-(--container-reading)">{clinic.summary}</p>
          </section>

          {features.length > 0 && (
            <section aria-labelledby="features" className="grid gap-3">
              <h2 id="features" className="text-2xl">What this court has</h2>
              <ul className="flex flex-wrap gap-2">
                {features.map((feature) => (
                  <li key={feature.id}>
                    <Link href={`/features/${feature.slug}`} className="inline-flex min-h-11 items-center rounded-control border-[1.5px] border-ink px-4 font-semibold">
                      {feature.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="book" className="framed grid gap-5 p-5 offset-coral sm:p-8">
            <h2 id="book" className="text-2xl">Book an hour</h2>
            {slots.length === 0 ? (
              <Notice tone="warning" label="No hours yet">
                <p>The club has not opened any hours on this court yet. Check back soon, or choose another court.</p>
              </Notice>
            ) : allFull ? (
              <Notice tone="warning" label="Fully booked">
                <p className="font-semibold">Every hour on this court is booked.</p>
                <p>Choose another court, or check this page again later: an hour frees up when someone cancels.</p>
              </Notice>
            ) : (
              // The time slots are shown inside the form, by SlotPicker (src/components/site/SlotPicker.tsx).
              // requestId: a new random code for each form, so the same form sent twice saves one booking.
              // key: another ?hour= starts a new form, so its hour is the one that is chosen.
              <BookingForm
                key={hour}
                clinic={clinic.slug}
                slots={slots}
                chosenHour={chosen && String(chosen.id)}
                hourGone={hour !== undefined && !chosen}
                price={clinic.pricePerHour == null ? undefined : formatPrice(clinic.pricePerHour)}
                requestId={randomUUID()}
                member={member && { name: member.name ?? '', email: member.email }}
              />
            )}
          </section>
        </div>
      </div>
    </article>
  )
}
