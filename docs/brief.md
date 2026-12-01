# Project brief

The short description of your site: who it is for and what it does. Its reader has never seen your
site, so write what a stranger needs to understand it. Keep the brief
to one page; the details belong in `docs/requirements.md`.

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

## What the site is for

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the promise the site makes as one sentence, in the form given below. The
sentence names no feature and no product. Then describe the organisation or topic the site is about.
Choose a real organisation only if it knows about the project and agrees.

**Example:** Millbrook Library's events help people in the city to reserve a seat at a free event,
so that the library knows before each event how many people are coming. Millbrook Library is a
made-up city library. It runs author talks, a reading group and story hours for children.

</td></tr></table>

- **The promise:** Leie Padel Club's website helps padel players in Ghent to book a court for an hour, so that the club knows in advance which courts are taken and no court is booked twice.
- **Who runs it:** a small club with one part-time club manager and a few volunteers who keep the courts and the bar running.
- **What it offers:** four padel courts along the Leie in Ghent, two indoor and two outdoor, that anyone can book per hour, with rackets and balls to rent at the court.
- **Real or made up:** made up. Leie Padel Club, its courts, its address and its people do not exist; every booking on the site is test data.

## Its users

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per kind of user. Two or three kinds are enough.

A team fills in the two other tables too: two comparable sites that serve similar users, and the
questions the team cannot answer yet. Working alone, you may delete those two tables.

**Example:** A parent looks for a story hour and reserves two seats, so that the family knows it has
a place. The events coordinator opens the reservations of an event, so that she knows how many chairs
to set out. Not known yet: how many people come without a reservation. We will ask the coordinator to
count them at two events.

</td></tr></table>

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| A player who wants to play this week | Book a free court for one hour, for themselves and three friends | A saved booking for a court and an hour, and an honest confirmation |
| A player who prefers a certain court | Find the courts that suit them, for example only the indoor courts when it rains, or a court with floodlights for the evening | A short list of courts they can book, that they can share with their friends |
| The club manager | Open the bookings of a day in the admin screen | Knows which courts are taken and how many rackets to have ready |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| GARRINCHA Gent on Playtomic (https://playtomic.com/clubs/garrincha-gent) | 29 November 2026 | Its rules are short and visible before you book: how many days ahead you can book and until when you can cancel. |
| Blaarmeersen padel, City of Ghent (https://stad.gent/nl/sport/aanbod/sportlocaties/blaarmeersen-padel) | 29 November 2026 | You need a sports account before you can reserve. We want a player to book without making an account first. |

| What we do not know yet | How and when we will find out |
| --- | --- |
| Whether players care more about indoor or outdoor, or about the time of day, when they choose a court | We ask five padel players we know, before we build the court list for hand-in 2 |
| How often a booked court stays empty because nobody turns up | We ask the manager of a real Ghent padel club, before the final hand-in |

## The two tasks, ranked

<table width="100%"><tr></tr><tr><td>

**Guidance.** Task 1 is the primary task: the task that must work before anything else. Write each
task as an action, with its type. The four types:
- **Informational:** the user finds and understands something.
- **Transactional:** the user sends something that the site saves, such as a reservation.
- **Application:** the user does ongoing work on information that changes.
- **Platform:** users create content and interact with each other.

Your two tasks have different types, and at least one is transactional. For each task, say what users
lose when it fails. Then say in two or three sentences why task 1 must work first.

**Example:** 1. Reserve a seat at an event (transactional). Outcome: the reservation is saved for an
event that still had a seat, and the user sees an honest confirmation. When it fails, the library
does not know how many people are coming. 2. Find the events of this month that suit you
(informational). Outcome: the user knows the date, the place and the age group of each event. When it
fails, a user can still ask at the library's desk. Reserving must work first, because nothing else
tells the library how many people are coming.

</td></tr></table>

1. **Task 1 (the primary task):** Book a free court for one hour
   - **Type:** transactional
   - **Outcome:** the booking is saved for a court and an hour that were still free, and the player sees an honest confirmation
   - **When it fails:** a group of four arrives to a court that someone else has, or the club does not know who is coming
2. **Task 2:** Find the courts that suit you
   - **Type:** informational
   - **Outcome:** the player sees only the courts that match what they chose (indoor or outdoor), with the price per hour and the next free hours
   - **When it fails:** the player has to open every court page one by one, which takes longer but still works

**Why task 1 must work first:** a booking is the promise the club makes: a court booked twice costs a whole evening for eight people. Finding a court only saves a player some time, and a player can still open each court page. So booking is built and tested first and most.

## Constraints

<table width="100%"><tr></tr><tr><td>

**Guidance.** A constraint must hold whatever is built. The first three lines below are the
project's own limits: keep them. In the last line, add what the organisation can and cannot do, in
people, time and budget. If you have nothing to add, write "None".

**Example:** Millbrook Library has one events coordinator and no budget for paid software this year.

</td></tr></table>

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- Leie Padel Club has one part-time club manager and no budget for paid software, so the site must run on free plans and be easy to keep up by one person.

## Not in this version

<table width="100%"><tr></tr><tr><td>

**Guidance.** List what you decided to leave out, so that nobody mistakes it for something
forgotten. Give each item its reason, and the condition under which you would look at it again. Two
or three rows are usual.

**Example:** No waiting list for full events: we found no need for one yet. We look at it again if
events are full more than a week before they take place.

</td></tr></table>

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Paying for a court online | The project takes no payments; players pay at the bar | The club wants fewer unpaid no-shows |
| Player accounts and a list of your own bookings | Booking works with a name and an e-mail address, and an account would ask more of a first-time player | Players ask to see or cancel their bookings themselves |
| A waiting list for full hours | We found no need for it yet | Evening hours are full more than a week ahead |
