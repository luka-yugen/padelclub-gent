For teams; a learner working alone can delete this file.

# Design rationale

Written by: Luka (first draft, for Luna and the team to review)

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

## Sketches

<table width="100%"><tr></tr><tr><td>

**Guidance.** Show your first sketches of the main pages, at phone width and at laptop width, and
say in a few lines what you changed between them. Photos of paper sketches are fine.

Upload each picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Home page sketched at phone width](sketch-home-phone.jpg)`. Give the file
a name without spaces, and write that name with the same capitals. Keep faces and names out of the
photos.

**Example:** In the first sketch the reservation form was on a page of its own. In the second it is
on the event's page, under the seats left, so that the user sees both at once.

</td></tr></table>

- **Our sketches:** a court's page, the page of our primary task, at both widths.

![A court's page sketched at phone width](sketch-court-phone.svg)

![A court's page sketched at laptop width](sketch-court-laptop.svg)
- **What we changed between them:** our first built version showed every hour of the next two weeks in one long list, one hour per line, with the name and e-mail fields below it. In the first test (see `docs/test-report.md`) that list was so long on a phone that the form was hard to find. The sketches show what we changed: the hours are grouped per day under a short day heading, several hours side by side, so the whole form is much shorter. At laptop width "At a glance" stays on the right of the form; on a phone it comes first, under the court's name.

## Palette and type

<table width="100%"><tr></tr><tr><td>

**Guidance.** Define each colour once, as a custom property (a CSS variable) in
`src/app/(site)/globals.css`, and write one row per colour. Then write one row per pair of text
colour and background colour, with the contrast ratio you measured. Normal text needs at least 4.5:1,
and large text at least 3:1. Add rows as you need them.

**Example:** Text `#1d3557` on the page background `#f8f5ee`: 11.35:1, measured with WebAIM's
Contrast Checker. We chose a warm background because the library's own posters use one.

</td></tr></table>

| Colour (its name and value) | What it is used for |
| --- | --- |
| ink `#0e2a33` (dark Leie-water teal) | all text, frames, the primary button |
| ink-soft `#4a6169` | hints and quieter text, such as "(optional)" |
| link and focus `#0b5fa5` (court blue) | links and the focus ring around whatever the keyboard is on |
| mint `#d4f03c` (padel-ball yellow-green), with tint `#ecf8a8` and wash `#f8fde0` | our signature colour: the offset behind framed items, the marker on the current menu item, the page titles' background |
| coral `#3d8fe0` (court blue), with tint `#bcd9f5` | the offset behind a court's booking form and its facts, the badge "Play this week" |
| purple `#2bb3a3` (river teal), with tint and wash | the offset behind the home page's photo |
| red `#d93a3a`, with wash `#fdecec` | errors only, always with a word such as "Error" |
| canvas `#ffffff` | the page background |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| ink `#0e2a33` | canvas `#ffffff` | 15.03:1 | WCAG 2 contrast formula, computed in a script on 1 December 2026 |
| ink-soft `#4a6169` | canvas `#ffffff` | 6.55:1 | the same |
| link `#0b5fa5` | canvas `#ffffff` | 6.57:1 | the same |
| ink `#0e2a33` | ball wash `#f8fde0` (page titles) | 14.39:1 | the same |
| ink-soft `#4a6169` | ball wash `#f8fde0` | 6.28:1 | the same |
| ink `#0e2a33` | ball `#d4f03c` (current menu item's marker) | 11.68:1 | the same |
| ink `#0e2a33` | court-blue tint `#bcd9f5` (badge) | 10.29:1 | the same |
| ink `#0e2a33` | red wash `#fdecec` (error box) | 13.15:1 | the same |
| canvas `#ffffff` | ink `#0e2a33` (primary button) | 15.03:1 | the same |

- **Our fonts and sizes:** headings in Barlow Condensed, bold, in capitals; running text in Hanken Grotesk at 17 px with a line height of 1.65. Page titles grow with the width of the window, so they stay on one or two lines on a phone. Lines of text stay under about 68 characters. Both fonts are free (SIL Open Font Licence) and served from our own site.
- **Why these colours and fonts fit our users:** our players know padel by its court: blue turf, glass, white lines and a yellow ball. The colours come from there and from the Leie next to the club, so the site looks like a padel club and not like a course example. The condensed capitals look like the numbers on a court and keep short headings such as "COURT 3" big on a phone. The text font stays calm and readable, because players often book on a phone on the way to the club.

## Layout at phone and laptop width

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per main page: how it is laid out at each width. The starter's checks
look at both widths.

**Example:** On a phone, the events are one column of cards and the filters open from a button. On a
laptop, the cards are three in a row and the filters stay visible on the left.

</td></tr></table>

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | One column: the title, the photo under it, then the list of courts with their facts and the pricing rule | The title and the photo side by side, the courts and the pricing rule under them |
| Courts | One card per court under each other, each with Indoor or Outdoor, the price and Book an hour | The same cards, wider, in one column of reading width |
| A court | Title, photo, then "At a glance", the court's description and features, and the booking form last | "At a glance" on the right of the description and the form, so the price stays in view while booking |
| A feature | Its description, then the courts that have it as links | The same, with more room around it |

## The principles we applied

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name three to five design principles, each with the place on your site where it shows.
Four principles to start from:
- **Visibility of system status** (Nielsen's first heuristic): the site shows what is happening.
- **Error prevention** (also one of Nielsen's ten heuristics): the design stops the most common
  mistake before a user makes it.
- **Fitts's Law:** a large target close to the finger or the pointer is easy to hit.
- **Signifiers:** a button looks like a button, and colour is never the only signal.

The course's module on user experience teaches more: visual perception, the other heuristics of
Nielsen's ten, and UX patterns with their trade-offs.

**Example:** Visibility of system status: each event says how many seats are left. It shows on the
events list and on each event's page.

</td></tr></table>

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status (Nielsen) | Every hour says Free or Booked, and an hour that is booked cannot be chosen | A court's booking form |
| Error prevention (Nielsen) | Only free hours can be chosen; the rackets field accepts only 1 to 4; the same form sent twice saves one booking | A court's booking form |
| Recognition rather than recall (Nielsen) | Each court card and each court's page repeat Indoor or Outdoor and the price, so a player never has to remember them from another page | Home, Courts, a court's page, a feature's page |
| Fitts's law | Every hour, every button and every menu link is at least 44 px high, so it is easy to tap on a phone | A court's booking form, the menu |
| Proximity (Gestalt) | The hours of one day sit together under their day; the price and the place sit together in "At a glance" | A court's page |

## Forms and feedback

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each form, write what the user sees in each of the seven states. Where a state
cannot happen on a form, say so. Copy the two parts below for each further form. The states:
- **Empty:** what is required and what is optional.
- **Pending:** the request is on its way.
- **Invalid:** an answer is missing or wrong.
- **Full:** a rule refused the request, for example because the last seat was taken.
- **Failed:** the request did not get through, or no answer came back.
- **Repeated:** the same request was sent twice.
- **Saved:** the confirmation, which says honestly what happened.

**Example:** Full: the last seat was taken while the user was typing. The message says that the
event is full, the event now shows "Full", and the name and e-mail address stay in the form.

</td></tr></table>

**Form:** the booking form, on each court's page (`/courts/<slug>`)

| State | What the user sees |
| --- | --- |
| Empty | Every coming hour, grouped per day, each Free or Booked; then Your name and Your e-mail address marked (required), Rackets to rent and Note marked (optional), and the line that this is a practice project with made-up details. Each field has a visible label. |
| Pending | The button says "Saving your booking…" and cannot be pressed again until the answer is back. |
| Invalid | A box at the top says the booking was not saved and links to each field with a problem; the message stands next to the field, for example "Enter a whole number from 1 to 4, or leave it empty." under Rackets to rent. What the player typed stays. |
| Full | The hour was booked by someone else while the player was typing: "Someone has just booked this hour. Choose another hour." The list now shows that hour as Booked, and the name, e-mail address and rackets stay. When every hour of a court is booked, the page says so and suggests another court. |
| Failed | "Your booking was not saved because of a problem on our side. Please try again in a minute." Everything typed stays. With no connection at all, the page says to check the connection and press Book this hour again, and that the player will not be booked twice. |
| Repeated | The same form sent twice, by a double click or a retry, saves one booking; a second send says "This form already saved a booking. Reload the page to make another booking." |
| Saved | The confirmation page "Booking saved": "Your booking is saved. This is a practice project: use made-up details; no one will contact you.", with the court, the hour, the rackets and the place. |

## What makes it our own

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what differs from the starter beyond its colours: layout, fonts, images, words.
For a choice you kept from the starter, say why it fits your users.

**Example:** Every event card starts with its date in large type, because users look for a day
first. We kept the starter's form layout, because most of our users reserve on a phone.

</td></tr></table>

- **What differs from the starter:** colours of our own (court blue, ball yellow-green, Leie teal); condensed capital headings; nearly square corners and a wider offset; our own photos of a padel court and of rackets, and a racket mark in the header instead of the bicycle; the court's page shows Indoor or Outdoor, the price and the features, with the hours grouped per day; all words speak of courts and hours, not of clinics and slots.
- **What we kept from the starter, and why it fits our users:** the framed cards with a solid offset, because they make each court and the booking form stand out as one thing to act on; the booking form's states and messages, because they already protect a player from double bookings and lost input; the four-item menu, because a small club needs no more.
