# Leie Padel Club

A website to book one of four padel courts in Ghent by the hour. Team 20's project for the course "Building better websites" at UGent. The club is made up and every booking is test data.

- Live site: https://padelclub-gent.vercel.app/
- Admin screen: https://padelclub-gent.vercel.app/admin

## What you can do

- Book a free court for one hour with a name and an e-mail address, without an account.
- Show only indoor or only outdoor courts, and share that list with a link.
- See per court the price, what it has and which hours are free.

## Run it on your own computer

You need Node 22.

1. `npm ci`
2. Copy `.env.example` to `.env.local`, remove the `#` in front of `DATABASE_URL` and fill in the other three values. Never use the live database.
3. `npm run migrate`, `npm run seed`, `npm run dev`, then open <http://localhost:3000>.

A new database has no courts yet: add them in `/admin`.

`npm run lint`, `npm run typecheck` and `npm test` check the code.

## Project documents

| Document | What is in it |
| --- | --- |
| [Brief](docs/brief.md) | Who the site is for and the two user tasks |
| [Requirements](docs/requirements.md) | What the site must do and how to check it |
| [Content and structure](docs/content-structure.md) | Content model, sitemap, task steps |
| [Design rationale](docs/design-rationale.md) | Colours, type, layout and principles |
| [Decisions](docs/decisions) | Analytics and the map |
| [Test report](docs/test-report.md) | What was tested and changed |
| [Hand-over](docs/handover.md) | What the next owner needs |
| [Team agreement](docs/team-agreement.md) | How the team works |

## Built on

The course's starter (Next.js, Payload CMS, Postgres, Tailwind CSS), which explains itself in [the guides](docs/guides). The code in the source still uses the starter's name `clinics` for courts.

## Licence and credits

Code: [MIT licence](LICENSE). Photos from Wikimedia Commons, see [sources](src/seed/images/SOURCES.md).
