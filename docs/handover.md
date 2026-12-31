# Hand-over
Written by: Luna (first draft, for the whole team to review)

Everything the next owner of this site needs. Never write a
password, a secret or a connection string in this file.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## Who owns what

<table width="100%"><tr></tr><tr><td>

**Guidance.** Start with where everything is. Then fill in the first table: for each service, the
name of the account that owns it. Secrets stay in Vercel's settings and in `.env.local` on your own
computer; this file says who holds them.

**Example:** GitHub: the account `millbrook-events`, which belongs to one team member. Gap: the
repository must be transferred to the library before that member leaves.

</td></tr></table>

- **Live site:** https://padelclub-gent.vercel.app/
- **Repository:** https://github.com/luka-yugen/padelclub-gent
- **Admin screen:** https://padelclub-gent.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | the code |Luka|
| Vercel | the live site and its settings |Luka|
| Neon | the database (connected through Vercel) |Luka|
| Vercel Blob | the images |Luka|

<table width="100%"><tr></tr><tr><td>

**Guidance.** The second table has one row for each of the six responsibilities. Keep the six names
in the first column as they are:
- **Content:** the pages and the records stay right.
- **Access:** someone decides who gets an account, and removes an account that is no longer needed.
- **Updates:** someone applies security fixes to the software the site is built from.
- **Monitoring:** someone notices when the site or a form stops working.
- **Backup and restore:** a copy of the database exists, and someone has tried to put it back.
- **Ownership:** the accounts that hold the code, the live site and the database belong to the
  organisation.

In each row, write the owner as a role, who can log in to do it, and the date it was last tested, or
"never". When nobody owns it yet, write "No role yet" and name the gap. "A copy of the database
exists" is done. "The copy was restored on test data on 3 May 2026" is tested.

**Example of the row Content:** owner: the events coordinator. Who can log in: the coordinator and
one librarian, as editors in `/admin`. Last tested: 12 May 2026, when the coordinator added an event
without help.

</td></tr></table>

| Responsibility | Owner (a role) | Who can log in |
| --- | --- | --- |
| Content |Luna|everyone|
| Access |Youssef|everyone|
| Updates |Nore|everyone|
| Monitoring |Driss|everyone|
| Backup and restore |Maxim|everyone|
| Ownership |Luka|everyone|

<table width="100%"><tr></tr><tr><td>

**Guidance.** One line for each of the three points below is enough.

**Example:** The events coordinator and one librarian add and change events and speakers in
`/admin`. The coordinator makes the account of a new editor. A new field or a new page needs a
developer.

</td></tr></table>

- **Who edits which content in `/admin`:** the club manager keeps the courts, their features, the pages (home, about, contact, privacy) and the site facts (price rule, place, e-mail address) right, and looks up and moves or deletes bookings. Bookings are only made through the form on the site.
- **How a new editor gets an account:** an existing editor opens Users in `/admin`, creates an account with the new editor's e-mail address and a password, and passes the password on outside the site. The site sends no e-mail, so "Forgot password" does not reach anyone. Delete the account when the person leaves.
- **What needs a developer:** a new field or collection (with its migration), a new kind of page, other opening hours (`OPENING_HOURS` in `src/tasks/book-slot/openHours.ts`), moving the map on the contact page, and software updates.

## Left out, and in which order

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list of everything that is not built: your ideas, the findings in
`docs/test-report.md` that are still open, and the requirements that still say "not yet" in
`docs/requirements.md`. Put first what users and the organisation lose most without, and add a line
for each item. Under the list, say what does not work yet, was never tested or could break, and what
to do about it.

**Example:** 1. A waiting list for full events: today a user who meets a full event cannot hear that
a seat came free. Not tested: nobody has tried the reservation form with a screen reader on a phone.
Test it before the library announces the site.

</td></tr></table>

1. Cancelling a booking yourself: today a player cannot see or cancel a booking on the site without the club's help.
2. A waiting list for full hours: a player who finds an hour booked cannot hear that it came free.
3. Paying online: players pay at the bar, so the club carries the cost of a no-show.
4. Analytics: Vercel Web Analytics is chosen (`docs/decisions/analytics.md`) but not installed, so page views are not counted.
5. A retest with someone outside the team, and the release check (`docs/test-report.md`).

## How you will know it works

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write two or three measures, one list item each. Each measure says what is counted,
where it is read, and the number that would make the owner act. Write that number in figures.

**Example:** Seats reserved per event, read in `/admin` every week. With 0 reservations 3 days
before an event, do the reservation task yourself on the live site.

</td></tr></table>

- Bookings per week, counted in Bookings in `/admin` every Monday. With fewer than 5 in a week, the club manager does the booking task on the live site to see whether it still works.
- Courts without a free hour in the coming week, read on `/courts` every Monday. With 1 or more courts showing no free hours at all, the manager checks in `/admin` whether that court is really fully booked or its hours are missing.

How to run, change and deploy the site safely:

<table width="100%"><tr></tr><tr><td>

**Guidance.** The lines below hold the starter's own rules and the course's default steps. Keep the
two steps "How a change goes live" and "How we go back", or change them to your own steps: who
merges, the checks that must pass, and how you go back to the version before. Vercel's **Instant
Rollback** runs no build, so go back with **Revert**.

**Example of a step of your own:** A change to the reservation form is merged only after a second
member has tried it on the preview.

</td></tr></table>

- On your own computer: `docs/guides/local-setup.md`.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use
  Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request
  with its preview and its AI note. Its author waits for the starter's checks, reads what they say,
  and merges it into `main`.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on
  GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its
  build runs. A revert leaves the database as it is: a migration that has already run stays.

- **What does not work yet, or could break:** the site opens the hours 18:00 to 21:00 by itself, two weeks ahead, when someone visits a courts page (`src/tasks/book-slot/openHours.ts`). If that fails, the page still shows the hours that exist and the error is only written to the server log. Before this was built, courts ran out of hours (30 December 2026). A database made from scratch has no courts: add them in `/admin`. Not tested: a screen reader.
- **What to do about it:** when a court shows no free hours, check Time slots in `/admin` and the logs in Vercel. To close an hour (a tournament, a repair), delete that time slot. It does not come back, unless you delete all the hours of the court's last open day.
