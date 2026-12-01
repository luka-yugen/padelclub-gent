# Test report

Written by: Luka (first round; Nore leads the second round)

What you learned by watching people use your site. It is read by whoever decides whether the site can
go live, and later by whoever improves it.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

The report grows in two rounds. In the first round, one person does your primary task, and you fix the
most important problem you saw. In the second round, a person does the same task again after your
change, and you write the release check.

## What was tested, and how

<table width="100%"><tr></tr><tr><td>

**Guidance.** One task and one person are enough for the first round. Read the task to the person
in the same words you write here. Name nobody: write "a fellow learner" or "a family member". With
nobody to ask, do the task yourself in a private window, and write that nobody else was watched. The
person uses made-up details. Write the date with its year, like 6 May 2026.

**Example:** Task: "Reserve one seat for the author talk on Thursday. Use made-up details." Who took
part: one fellow learner, who had never seen our site. Success: she reserves the seat without help.
Version of the site: the live site. Device and browser: her own phone and its browser. Place: the
library. Date of the test: 6 May 2026.

</td></tr></table>

- **Task:** "Book one of the outdoor courts for this Friday at 20:00, for you and three friends. You need two rackets. Use made-up details."
- **Who took part:** nobody outside the team was watched. For the team, Luka's AI assistant (Claude) did the task in a fresh browser window with no log-in, reading only what the screen showed. It knew the site's code, so it is not a fresh user: this round finds problems on the screen, not problems of understanding. The second round is with a person outside the team.
- **Success:** the booking for an outdoor court on Friday at 20:00 with two rackets is saved, without help, and the confirmation shows the court, the hour and the rackets.
- **Version of the site:** the live site, https://padelclub-gent.vercel.app, at commit d1d96ab of main (after pull requests #6, #7 and #8).
- **Device and browser:** a MacBook, with a Chromium browser set to phone size (390 by 844 px).
- **Place:** at home, on Luka's laptop.
- **Date of the test:** 1 December 2026

## What we saw

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per finding, with at least one row. Keep three things apart: what you
**saw** the person do (behaviour), what you **think** it means (interpretation), and what you are
**not sure** of (uncertainty).

**Example of one row:** Saw: she stopped at "3 places left" and asked whether a child needs a place
of its own. Think: "places" does not say that each person needs one. Not sure: whether other people
would ask; we watched one person.

</td></tr></table>

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | On Court 3's page the 56 coming hours stood one under the other. After choosing Friday 4 December, 20:00, the tester scrolled about five screens past later hours (measured: 5.2 screens) before **Your name** came into view. | On a phone the list of hours is so long that the form looks like it has no end; a player may give up, or not find the fields. | Whether a real player would scroll on or give up; we watched no one outside the team. |
| 2 | While typing the name, e-mail address and rackets, the chosen hour was out of sight; the tester saw which hour was booked only on the confirmation. | A player cannot check the chosen hour just before pressing **Book this hour**. | Whether players look back at all; the confirmation does show the hour. |
| 3 | On the courts page the tester read all four cards to find the two outdoor courts. | With four courts this is short, but there is no way to show only outdoor courts. | This is our second task; it may matter more when the club has more courts. |
| 4 | The booking was saved: the confirmation said "Booking saved", Court 3, Friday 4 December, 20:00, 2 rackets to rent. It took no help. | The primary task works end to end on the live site. | Nothing about this run; one run on one device. |

## What we changed, and the retest

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each finding, say whether you fixed it, and why. For each fix, say what you
changed and name the pull request that made the change by its number, for example #21. That pull
request changes the site's code and is merged after the test. Copy the four lines below for each
further finding.

In the second round, add a line that starts with **Retest:** and gives the date, who tried the same
task again, and what happened.

**Example:** "Places" was unclear. Fixed in pull request #21: each event now says "3 seats left, one
per person". Retest on 13 May 2026 with a second fellow learner: he reserved two seats for himself
and a child without asking.

</td></tr></table>

- **Finding:** 1
- **Fixed or not fixed:** fixed, because it is the most important: it stands between the player and the fields every booking needs.
- **What we changed:** the hours are grouped per day under the day's name, two side by side on a phone and four on a laptop, and the second week opens with **Show later days**. At 390 px the distance from the first hour to **Your name** went from 6.3 screens to 1.6.
- **Pull request:** #9

- **Finding:** 2
- **Fixed or not fixed:** not fixed yet: with #9 the chosen hour is much closer to the button. We look at it again in the retest; if the tester still cannot check the hour, we add a line above the button that repeats it.
- **What we changed:** nothing yet.
- **Pull request:** none yet

- **Finding:** 3
- **Fixed or not fixed:** not fixed in this round: it belongs to our second task, finding the courts that suit you. The filter for indoor or outdoor (requirement R5) is built for the final hand-in.
- **What we changed:** nothing yet.
- **Pull request:** none yet

- **Finding:** 4
- **Fixed or not fixed:** nothing to fix: the task succeeded.
- **What we changed:** nothing.
- **Pull request:** none

**Retest:** planned before the final hand-in, by Nore with a person outside the team, on a real phone: the same task, after #9.

## The release check

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the release check before the site goes live. The three lines below are enough.
Do both of your user tasks on one device and browser, then with the keyboard only and at phone
width. The decision is one of three: release, release with a named follow-up, or hold. In the first
round, write "Not run yet" on each line.

**Example:** Device and browser: a laptop with Chrome and a phone with its own browser. Keyboard only
and phone width: both tasks completed; the focus ring on the "Reserve my seat" button was hard to
see, and we fixed it. Decision: release, with one follow-up: a test with a screen reader on a phone.

</td></tr></table>

- **Device and browser:** Not run yet: the release check comes before the final team hand-in.
- **What we found with the keyboard only, and at phone width:** Not run yet.
- **Our decision:** Not run yet.

## Not tested yet

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what remains untested, which conditions you did not test, and what could go wrong
because of it. One or two rows are enough.

**Example:** A screen reader on a phone: a user who relies on one may not hear that an event is full.

</td></tr></table>

| Not tested | What could go wrong because of it |
| --- | --- |
| A person outside the team | They may not understand words that we take for granted, such as "Free" and "Booked", or what happens with the rackets. |
| A real phone and its own browser, with a touch screen | Tapping an hour in the grid may be harder than clicking; the number keyboard for rackets may behave differently. |
| A screen reader | A user who relies on one may not hear the day with each hour, or may miss Show later days. |
| Two players booking the same hour at the same moment | The starter's lock should save only one booking, but we did not try it on the live site. |
