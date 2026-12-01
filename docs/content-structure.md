For teams; a learner working alone can delete this file.

# Content and structure

Written by: Luka (first draft, for Driss and the team to review)

What content your site holds and how it is organised. It is read by everyone who adds a page or a
field, so the site keeps one structure.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

The collection your transactional task saves into is also named in `src/course-check.config.ts`,
with the text field that names a record: the course's checks read them there. Fill it in when your
own task replaces the booking example.

## Content inventory

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per piece of content the site needs, and add a row for each further
piece. Start with the content each user task needs. The columns:
- **Content:** the piece of content, with anything you do not know about it yet.
- **User question:** what the user needs to decide or do.
- **Source:** the evidence you can check the content against.
- **Kept up to date by:** the role you propose for it.
- **Pages:** the pages that show it.
- **Status:** to write, written or checked.

**Example:** Event dates, times and seats. User question: when is it, and is there room? Source: the
library's events calendar. Kept up to date by: the events coordinator, in `/admin`. Pages: the events
list and each event's page. Status: checked.

</td></tr></table>

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| The courts: name, indoor or outdoor, price per hour, a short description | Which court do I want, and what does it cost? | The club's list of courts and its price list (made up for this project) | Club manager, in `/admin`, Courts | Home, courts list, each court's page | written |
| The bookable hours of each court, free or booked | When can we play? | The club's opening hours; one group per court per hour | Club manager, in `/admin`, Time Slots, two weeks ahead | Each court's page | written |
| Features: floodlights, panoramic glass, heated hall, roof against the rain | Can we play in the evening, in the cold, in the rain? | What each court really has, checked on site by the manager | Club manager, in `/admin`, Features and on each court | Each court's page, each feature's page | written |
| The pricing rule: one price per court per hour, rackets and balls paid at the bar | Do I pay now, and what about rackets? | The club's price list | Club manager, in `/admin`, Site facts | Home | written |
| Place and e-mail address of the club | Where is it, and whom do I ask? | The club's details (made up) | Club manager, in `/admin`, Site facts | Each court's page, contact | written |
| Privacy text: what a booking keeps and for how long | What happens to my name and e-mail address? | The booking form's fields | The team writes it, the club manager checks it | Privacy | written |
| About the club: who runs it and how to play there | Is this a club for me, as a beginner too? | The club's own story (made up) | Club manager, in `/admin`, Pages | About | written |

## Content model

<table width="100%"><tr></tr><tr><td>

**Guidance.** Draw the model before you build it. Then write here:
- each collection with its fields. Your model has at least four collections of your own topic;
  users, media and pages do not count;
- each relation between two collections: one-to-many or many-to-many;
- your one many-to-many relation, and the page that shows it from each side;
- a picture of your drawing. A photo of a paper drawing is fine.

Upload the picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Our content model](content-model.jpg)`. Give the file a name without
spaces, and write that name with the same capitals. Keep faces and names out of the photo.

**Example:** Events: title, date, start time, seats, age group. Speakers: name, short biography.
Rooms: name, floor. Reservations: name, e-mail address. Each event takes place in one room, and
each reservation is for one event (both one-to-many). Events and speakers are many-to-many: each
event's page lists its speakers, and each speaker's page lists their events.

</td></tr></table>

| Collection | Its fields |
| --- | --- |
| Courts (the starter's clinics, renamed) | name, slug, indoor or outdoor, price per hour, summary, features |
| Features | name, slug, description, and the courts that have it (read back with a join) |
| Time slots (the court's hours) | court, starts at, places (1: one group per hour) |
| Bookings (private: only editors read them) | time slot, name, e-mail address, note, rackets to rent (1 to 4, optional) |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Courts and time slots | one-to-many: a court has many hours, each hour belongs to one court |
| Time slots and bookings | one-to-many: an hour has its booking, each booking is for one hour |
| Courts and features | many-to-many: a court has several features, a feature is on several courts |

- **Our many-to-many:** courts and features. Each court's page (`/courts/<slug>`) lists its features under "What this court has", each as a link; each feature's page (`/features/<slug>`) lists the courts that have it, each as a link back.
- **Our drawing:**

![Our content model: courts, features, time slots and bookings](content-model.svg)

## Sitemap

<table width="100%"><tr></tr><tr><td>

**Guidance.** List your 6 to 9 pages in the first table, one row each. A page counts when a user can
reach it from the home page through links. A page that shows one record, such as each event's own
page, counts once. The three pages in the second table do not count towards the 6 to 9: give their
addresses.

**Example:** Events (`/events`): the list of coming events, with its filters. It leads to each
event's page (`/events/<slug>`), which shows the seats left and the reservation form.

</td></tr></table>

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Says what the club offers and lists the four courts with their two facts | Courts, each court, About, Contact |
| Courts | `/courts` | All courts with indoor or outdoor and the price; from the final hand-in on, a filter for indoor or outdoor (task 2) | Each court |
| A court | `/courts/<slug>` | The court's facts, its features and its hours, with the booking form (task 1) | Each of its features, the confirmation |
| A feature | `/features/<slug>` | What the feature is and which courts have it | Each of those courts |
| About | `/about` | Who runs the club and how a visit works | Courts |
| Contact | `/contact` | Where the club is and how to reach the manager | Home |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/courts/<slug>/booked` |
| The privacy page | `/privacy` |
| The not-found page | any address that does not exist, such as `/courts/court-9`: "Page not found", with links to the courts and the home page |

## Navigation labels

<table width="100%"><tr></tr><tr><td>

**Guidance.** List the words in your main menu, in the order they appear. Choose the words your
users use, and give your reason where a choice was not obvious.

**Example:** "Home", "What's on", "Speakers", "Visit us", "About". We chose "What's on" over
"Events" because users ask the library's desk "what's on this week?".

</td></tr></table>

- **The words in our main menu:** "Home", "Courts", "About", "Contact"
- **Why users will understand these words:** players say "book a court", never "book a slot" or "facilities", and Playtomic and the City of Ghent's padel page both use "court" (see the brief). The features are not in the menu: a player meets them on a court's page, where they help to choose.

## Each user task, step by step

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write a numbered list per task, and add a line for each step. Each step names the
page, what the user does and what they see next. The last step is the outcome of the task. Use the
words your buttons and links show: someone who has never seen your site must be able to follow the
steps on the live site without asking you.

**Example:** Task 1: reserve a seat.
1. On the home page, the user chooses "What's on" in the menu.
2. The events list shows the coming events. The user opens "Meet the author".
3. The event's page shows "12 seats left" and the reservation form.
4. The user fills in a name and an e-mail address, and chooses **Reserve my seat**.
5. The confirmation says: "Your seat is reserved. This is a practice project: use made-up details."

</td></tr></table>

**Task 1:** Book a free court for one hour (transactional)

1. On the home page, the user chooses **Courts** in the menu.
2. The courts page lists Court 1 to Court 4, each with Indoor or Outdoor and its price per hour. The user chooses **Book an hour** under Court 1.
3. Court 1's page shows, under "At a glance", Indoor and EUR 32 an hour. Under **Book an hour**, the list **Choose an hour** shows the coming hours, each marked Free or Booked.
4. The user chooses an hour marked Free, fills in **Your name** and **Your e-mail address** with made-up details, and may fill in **Rackets to rent**. Then the user chooses **Book this hour**.
5. The confirmation page says "Booking saved" and "Your booking is saved. This is a practice project: use made-up details; no one will contact you.", with the court and the hour. Back on the court's page, that hour now says Booked.

**Task 2:** Find the courts that suit you (informational; the filter is built for the final hand-in)

1. On the home page, the user chooses **Courts** in the menu.
2. On the courts page, the user chooses **Indoor**. The list now shows only Court 1 and Court 2, and the address ends in `?setting=indoor`, so the user can share it.
3. The user opens Court 2. Its page shows Indoor, EUR 32 an hour, its features and its free hours: the user knows which court to book.
