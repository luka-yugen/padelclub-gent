# Design rationale

Written by: Luka, reviewed and extended by Luna

## Sketches

- **Our sketches:**

![A court's page at phone width](sketch-court-phone.svg)

![A court's page at laptop width](sketch-court-laptop.svg)

- **What we changed between them:** at first all hours stood in one long list. After our test we grouped them per day, as in the sketches.

## Palette and type

| Colour (its name and value) | What it is used for |
| --- | --- |
| ink `#0e2a33` (dark teal) | text, frames, buttons |
| ink-soft `#4a6169` | hints such as "(optional)" |
| link `#0b5fa5` (court blue) | links and the focus ring |
| mint `#d4f03c` (padel-ball yellow) | offsets, the current menu item |
| light red `#fdecec` | background of form errors, always with the word "Error" |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| ink `#0e2a33` | white | 15.0:1 | WCAG contrast formula |
| ink-soft `#4a6169` | white | 6.6:1 | WCAG contrast formula |
| link `#0b5fa5` | white | 6.6:1 | WCAG contrast formula |
| ink `#0e2a33` | ball yellow `#d4f03c` | 11.7:1 | WCAG contrast formula |
| white | ink `#0e2a33` (button) | 15.0:1 | WCAG contrast formula |
| ink `#0e2a33` | light red `#fdecec` (error) | 13.1:1 | WCAG contrast formula |

- **Our fonts and sizes:** Barlow Condensed in capitals for headings, Hanken Grotesk at 17 px for text.
- **Why these colours and fonts fit our users:** the colours come from a padel court (blue turf, yellow ball) and the Leie. The narrow capitals look like the numbers on a court.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | Title, photo, then the courts | Title and photo side by side |
| A court | "At a glance" first, then the form | "At a glance" on the right of the form |
| The hours on a court's page | Two hours side by side | Four hours side by side |

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | Every hour says Available or Booked | Booking form |
| Error prevention | A booked hour cannot be chosen | Booking form |
| Fitts's law | Hours and buttons are at least 44 px high | Booking form, menu |
| Not by colour alone | A booked hour also says "Booked" and has a dashed frame | Booking form |
| Keyboard access | A 3 px blue focus ring and a "Skip to main content" link | Every page |
| Progressive disclosure | Seven days show first, the rest is behind "Show later days" | Booking form |

## Forms and feedback

**Form:** the booking form, on each court's page

| State | What the user sees |
| --- | --- |
| Empty | The hours, and name and e-mail marked (required) |
| Pending | The button says "Saving your booking…" |
| Invalid | A message next to the field, what you typed stays |
| Full | "Someone has just booked this hour. Choose another hour." |
| Chosen hour gone | Coming from a link to an hour that is booked by now: "The hour you chose is no longer available. Choose another hour." and no hour is chosen |
| Failed | "Your booking was not saved… Please try again in a minute." |
| Repeated | Sending the same form twice saves one booking |
| Saved | "Booking saved", with the court and the hour |

## What makes it our own

- **What differs from the starter:** our colours and heading font, square corners, padel photos, a racket logo, and the hours grouped per day.
- **What we kept from the starter, and why it fits our users:** the framed cards and the booking form's messages, because they already work well.
