// One feature, /features/<slug>: the other side of the many-to-many. It lists every court that has
// it, read through the join on features (src/collections/Features.ts).
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { courtFacts } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findFeature = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'features', where: { slug: { equals: slug } }, depth: 1, limit: 1, joins: { courts: { limit: 100, sort: 'name' } } })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const feature = await findFeature((await params).slug)
  return feature ? { title: feature.name, description: feature.description ?? undefined } : {}
}

export default async function FeaturePage({ params }: Props) {
  const feature = await findFeature((await params).slug)
  if (!feature) notFound()
  const courts = (feature.courts?.docs ?? []).filter((court) => typeof court === 'object')

  return (
    <div className="grid gap-block pb-6">
      <ParentLink href="/courts" label="Courts" current={feature.name} />
      <PageTitle title={feature.name} intro={feature.description} />
      <section aria-labelledby="courts" className="grid gap-3">
        <h2 id="courts" className="text-2xl">{courts.length === 0 ? 'No court has this yet' : `Courts with ${feature.name.toLowerCase()}`}</h2>
        <ul className="grid gap-2">
          {courts.map((court) => (
            <li key={court.id}>
              <Link href={`/courts/${court.slug}`} className="font-semibold">{court.name}</Link>
              <span className="text-ink-soft"> · {courtFacts(court)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
