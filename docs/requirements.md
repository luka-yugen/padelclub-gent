# Requirements

What the site must do, written so that someone else can check it. Each requirement expresses a need of
your users, and has a check that passes or fails on the live site. Add a row per requirement.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

Written by: Luka (first draft, for the whole team to review)

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A player can book a free court for one hour with a name and an e-mail address, without an account, and then sees a confirmation that the booking is saved. | Booking a court. A player: "I want to know for sure that we have a court before I tell my three friends." Evidence: to collect, by asking five padel players. | On a court's page, choose a free hour, fill in a made-up name and an e-mail address ending in .example, and choose Book. The confirmation page shows the court and the hour and says the booking is saved; the booking is listed in /admin. | passed 1 December 2026: Court 3, Friday 4 December 20:00, saved and listed in /admin |
| R2 | When a court hour is already booked, the form saves no second booking and tells the player to choose another hour, keeping what they typed. | The club manager: "A court booked twice costs a whole evening for eight people." Evidence: to collect, by asking a real club manager how often this happened. | Book one hour of a court. Then try to book the same court and hour again: no second booking appears in /admin, and the form says the hour is taken and keeps the name and e-mail address. | passed 1 December 2026: the booked hour says Booked and cannot be chosen, so no second booking is saved; two players at the same moment not yet tried on the live site |
| R3 | The confirmation appears only after the booking is stored. | Players must be able to trust the confirmation; same need as R1. | Open a court's address with /booked behind it, without booking: the page does not say that anything was saved. | passed 1 December 2026: /courts/court-3/booked without a booking says it cannot show this booking confirmation |
| R4 | A player can say, when booking, how many rackets to rent, and the manager sees per booking how many to have ready. | The manager needs to know before an hour starts how many rackets to put out. Evidence: to collect, by asking a club manager. | Book an hour with 2 under Rackets to rent: the confirmation says "2 to rent", and in /admin the booking shows Rackets to rent 2. Type 9: the form says to enter a number from 1 to 4. | passed 1 December 2026: the confirmation said "2 to rent" and /admin shows Rackets to rent 2 |
| R5 | A player can narrow the list of courts to indoor or outdoor courts, and can share that narrowed list with a link. | Finding a court. A player: "When it rains I only want to see the indoor courts." Evidence: to collect, by asking five padel players (see the brief). | On /courts choose Indoor: only indoor courts are listed. Copy the address, open it in a private window: the same narrowed list shows. | passed 27 December 2026: Indoor shows only indoor courts, and the copied link shows the same list in a private window |
| R6 | Each court's page shows whether it is indoor or outdoor, its price per hour, what the court has (its features), and which of its coming hours are free. | Players choose a court on these facts. Evidence: on Playtomic's club pages (see the brief) these come first. | Open each court's page: Indoor or Outdoor and the price are under "At a glance", its features are links, and every coming hour says Available or Booked, matching the time slots and bookings in /admin. Open a feature: it lists the courts that have it. | passed 1 December 2026, on all four courts |
| R7 | A player can book a court using only a keyboard, and at a phone width of 390 px without scrolling sideways. | Every player must be able to book, also on a phone at the court or without a mouse. | In a private window, book a court using only Tab, Space and Enter, with the focus always visible. Then repeat at 390 px wide: no sideways scrolling, every field has a visible label. | passed 1 December 2026: booked on Court 3 with Tab, the arrow keys and Enter at 390 px, the focus ring always visible, no sideways scrolling |
| R8 | Only the club's editors can see a booking's name and e-mail address, and the privacy page says what is kept and for how long. | Players share personal data when they book; the club must keep it safe. | Open /api/bookings in a private window: no booking is shown. Open /privacy: it names the data kept with a booking and how long it is kept. | passed 27 December 2026: /api/bookings shows no booking in a private window, and /privacy names the data kept and how long |
| R9 | A court's page is usable quickly on a phone. | Players often book on the way to the club, on mobile data. | Run PageSpeed Insights on a court's page with Mobile: Largest Contentful Paint is 2.5 s or less. | passed 30 December 2026: checked by Luna with PageSpeed Insights, Mobile, on /courts/court-3 (18:43): Largest Contentful Paint 1.6 s (lab data: emulated Moto G Power, slow 4G, Lighthouse 13.9.0; no field data yet) |
