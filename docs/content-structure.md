# Content and structure

Written by: Luka (for Driss and the team to review)

The collection our transactional task saves into is named in `src/course-check.config.ts`: `bookings`, with the field `name`.

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Courts: indoor or outdoor, price per hour, short text | Which court do I want, and what does it cost? | The club's price list (made up) | Club manager, in /admin | Home, Courts, each court | written |
| Hours per court, free or booked | When can we play? | Opening hours, one group per hour | Opened by the site itself, two weeks ahead; the club manager removes hours in /admin | Each court | written |
| Features (floodlights, roof...) | Can we play in the evening or in the rain? | What each court has | Club manager, in /admin | Each court, each feature | written |
| Privacy text | What happens to my name and e-mail? | The fields of the booking form | The team, checked by the manager | Privacy | written |

## Content model

| Collection | Its fields |
| --- | --- |
| Courts | name, slug, indoor or outdoor, price per hour, summary, features |
| Features | name, slug, description |
| Time slots | court, starts at, places (1) |
| Bookings | time slot, name, e-mail, note, rackets to rent |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Courts and time slots | one-to-many |
| Time slots and bookings | one-to-many |
| Courts and features | many-to-many |

- **Our many-to-many:** courts and features. A court's page lists its features as links, and a feature's page lists the courts that have it.
- **Our drawing:**

![Our content model](content-model.svg)

## Sitemap

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | What the club offers, the four courts | Courts, each court |
| Courts | `/courts` | All courts with indoor or outdoor and price | Each court |
| A court | `/courts/<slug>` | Facts, features, hours and the booking form | Its features, the confirmation |
| A feature | `/features/<slug>` | Which courts have it | Those courts |
| About | `/about` | Who runs the club | Courts |
| Contact | `/contact` | Where the club is | Home |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/courts/<slug>/booked` |
| The privacy page | `/privacy` |
| The not-found page | any wrong address, such as `/courts/court-9`: "Page not found" with links back |

## Navigation labels

- **The words in our main menu:** Home, Courts, About, Contact
- **Why users will understand these words:** players say "book a court", and Playtomic uses the same word.

## Each user task, step by step

**Task 1:** Book a free court for one hour

1. On the home page, choose **Courts** in the menu.
2. Under Court 1, choose **Book an hour**, or choose one of the **Next free hours** to open the court with that hour already chosen.
3. Under **Choose an hour**, choose an hour that says Available.
4. Fill in **Your name** and **Your e-mail address** (made up). **Rackets to rent** is optional. Choose **Book this hour**.
5. The page says "Booking saved", with the court, the hour and the price, an **Add to calendar** link and how to cancel by e-mail.

**Task 2:** Find the courts that suit you

1. On the home page, choose **Courts** in the menu.
2. Choose **Indoor**: only Court 1 and Court 2 are left, and the address ends in `?setting=indoor`.
3. Open Court 2: it shows the price, its features and its available hours. Choosing one of the next free hours in the list opens the booking form with that hour chosen.
