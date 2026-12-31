// The courts' list page, where the menu's "Courts" link goes. It lists every court with a link to its
// own page. Until an editor adds a court in /admin, it says so honestly instead of showing an empty page.
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { courtFacts, formatSlotTime, imageFrom } from '@/lib/format'
import config from '@/payload.config'
import { keepHoursOpen } from '@/tasks/book-slot/openHours'

export const dynamic = 'force-dynamic'

// The clinic's picture, from the media library (the seed uploads it). To use another one, upload it
// in /admin and put its file name here.
const CLINIC_IMAGE = 'padel-rackets'

export const metadata: Metadata = {
  title: 'Courts',
  description: 'Book a padel court at Leie Padel Club in Ghent for an hour, indoor or outdoor.',
}

// The choices above the list. Each one is a plain link, so a narrowed list can be shared.
const FILTERS = [
  { label: 'All courts', setting: undefined, href: '/courts' },
  { label: 'Indoor', setting: 'indoor', href: '/courts?setting=indoor' },
  { label: 'Outdoor', setting: 'outdoor', href: '/courts?setting=outdoor' },
] as const

type Props = { searchParams: Promise<{ setting?: string | string[] }> }

export default async function ClinicsPage({ searchParams }: Props) {
  // Only 'indoor' and 'outdoor' narrow the list; anything else in the address shows all courts.
  const asked = (await searchParams).setting
  const setting = asked === 'indoor' || asked === 'outdoor' ? asked : undefined
  const payload = await getPayload({ config })
  // In the order of their names: Court 1, Court 2, and so on.
  const clinics = (
    await payload.find({ collection: 'clinics', sort: 'name', depth: 1, limit: 20, joins: false })
  ).docs
  const shown = setting ? clinics.filter((clinic) => clinic.setting === setting) : clinics

  // First make sure that the coming two weeks are open.
  await keepHoursOpen(payload)
  // The hours that have not started yet, on all courts, earliest first.
  const upcoming = await payload.find({
    collection: 'timeSlots',
    where: { startsAt: { greater_than: new Date().toISOString() } },
    sort: 'startsAt',
    depth: 0,
    pagination: false,
    joins: false,
  })
  // Which of those hours are booked. `select` fetches only the hour: never a name or an e-mail address.
  const booked =
    upcoming.docs.length === 0
      ? { docs: [] }
      : await payload.find({
          collection: 'bookings',
          where: { timeSlot: { in: upcoming.docs.map((slot) => slot.id) } },
          select: { timeSlot: true },
          depth: 0,
          pagination: false,
          overrideAccess: true,
        })
  // How many bookings each hour has: slot id -> number of bookings.
  const taken = new Map<number, number>()
  for (const booking of booked.docs) {
    const slotId = booking.timeSlot as number
    taken.set(slotId, (taken.get(slotId) ?? 0) + 1)
  }
  // The first three free hours of one court.
  const nextFreeHours = (clinicId: number) =>
    upcoming.docs
      .filter((slot) => slot.clinic === clinicId && (taken.get(slot.id) ?? 0) < slot.places)
      .slice(0, 3)
  const picture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: CLINIC_IMAGE } },
      limit: 1,
    })
  ).docs[0]

  return (
    <div className="pb-6">
      <PageTitle
        title="Courts"
        intro="Choose a court and book it for an hour. Bring three friends, and rent rackets and balls if you need them."
        image={imageFrom(picture)}
      />
      {clinics.length === 0 ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">No courts to book yet</p>
          <p>
            The club is adding its courts. Soon you can choose a court on this page and book it for
            an hour.
          </p>
        </Notice>
      ) : (
        <>
          <nav aria-label="Filter courts" className="mb-6">
            <ul className="flex flex-wrap gap-2">
              {FILTERS.map((filter) => (
                <li key={filter.label}>
                  <Link
                    href={filter.href}
                    aria-current={filter.setting === setting ? 'page' : undefined}
                    className="inline-flex min-h-11 items-center rounded-control border-[1.5px] border-ink px-4 font-semibold aria-[current=page]:bg-ink aria-[current=page]:text-white"
                  >
                    {filter.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {shown.length === 0 && <p>There are no {setting} courts yet. Choose All courts.</p>}
          <ul className="grid max-w-3xl gap-block">
            {shown.map((clinic) => (
              <li key={clinic.id} className="grid">
                <FramedCard
                  title={clinic.name}
                  href={`/courts/${clinic.slug}`}
                  accent="coral"
                  headingLevel="h2"
                >
                  <p className="font-semibold">{courtFacts(clinic)}</p>
                  <p>{clinic.summary}</p>
                  {(clinic.features ?? []).some((feature) => typeof feature === 'object') && (
                    <p>
                      <span className="font-semibold">This court has: </span>
                      {(clinic.features ?? [])
                        .flatMap((feature) => (typeof feature === 'object' ? [feature.name] : []))
                        .join(', ')}
                    </p>
                  )}
                  {nextFreeHours(clinic.id).length === 0 ? (
                    <p>No free hours at the moment.</p>
                  ) : (
                    <div>
                      <p className="font-semibold">Next free hours</p>
                      <ul>
                        {nextFreeHours(clinic.id).map((slot) => (
                          <li key={slot.id}>
                            {/* Opens the court's booking form with this hour already chosen. */}
                            <Link
                              href={`/courts/${clinic.slug}?hour=${slot.id}#book`}
                              className="inline-flex min-h-11 items-center"
                            >
                              {formatSlotTime(slot.startsAt)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <ButtonLink href={`/courts/${clinic.slug}`} className="w-fit">
                    Book an hour
                  </ButtonLink>
                </FramedCard>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
