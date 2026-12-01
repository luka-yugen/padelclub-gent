// The home page. It shows what a user comes to do: book a court. Everything on it comes from
// the records editors keep in /admin (the home page's title and intro, the courts, and the pricing rule
// in the Site facts global), never from a copy typed here, so a fact changed in /admin is right on
// every page at once.
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Hero } from '@/components/site/Hero'
import { Notice } from '@/components/site/Notice'
import { Badge } from '@/components/ui/badge'
import { SITE_NAME } from '@/content/campus-cycle'
import Link from 'next/link'
import { courtFacts, imageFrom } from '@/lib/format'
import config from '@/payload.config'

// Read the database on every visit, never once while the site is built: editors' changes then show
// at once, and the build needs no database.
export const dynamic = 'force-dynamic'

// The home page's picture, from the media library. To use another one, upload it in /admin and put
// its file name here.
const HOME_IMAGE = 'padel-court'

export default async function HomePage() {
  const payload = await getPayload({ config })
  // One after the other, not all at once: simple to read, and quick enough for a page this small.
  const home = (await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })).docs[0]
  const picture = (await payload.find({ collection: 'media', where: { filename: { contains: HOME_IMAGE } }, limit: 1 })).docs[0]
  // Every court, in the order of their names.
  const courts = (await payload.find({ collection: 'clinics', sort: 'name', depth: 0, limit: 20, joins: false })).docs
  // The facts several pages share, such as the pricing rule (src/globals/SiteFacts.ts).
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  return (
    <div className="grid gap-section pt-6 sm:pt-10">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        image={imageFrom(picture)}
        actions={
          <ButtonLink href="/courts" size="lg">
            Book a court
          </ButtonLink>
        }
      />

      <section aria-labelledby="clinic" className="grid gap-block">
        <div className="framed grid content-start gap-4 p-6 offset-coral sm:p-8">
          <Badge tone="coral">Play this week</Badge>
          <h2 id="clinic" className="text-2xl">Our courts</h2>
          {courts.length > 0 ? (
            <>
              <ul className="grid gap-2">
                {courts.map((court) => (
                  <li key={court.id}>
                    <Link href={`/courts/${court.slug}`} className="font-semibold">{court.name}</Link>
                    <span className="text-ink-soft"> · {courtFacts(court)}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink href="/courts" className="w-fit">See all courts</ButtonLink>
            </>
          ) : (
            <>
              <p className="font-semibold">No courts to book yet</p>
              <p>The club is adding its courts. Soon you can choose a court here and book it for an hour.</p>
            </>
          )}
        </div>
        {facts.pricingRule && (
          <Notice>
            <p>{facts.pricingRule}</p>
          </Notice>
        )}
      </section>
    </div>
  )
}
