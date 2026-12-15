# Test report

Written by: Luka (Nore does the second round)

## What was tested, and how

- **Task:** "Book an outdoor court for this Friday at 20:00, with two rackets. Use made-up details."
- **Who took part:** nobody outside the team was watched. We did the task ourselves in a private window and read only the screen.
- **Success:** the booking is saved without help.
- **Version of the site:** the live site, commit d1d96ab
- **Device and browser:** laptop, Chrome at phone width (390 px)
- **Place:** at home
- **Date of the test:** 1 December 2026

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | After choosing Friday 20:00 we had to scroll about five screens past other hours to reach Your name. | On a phone the form feels endless. | Whether a real player would give up. |
| 2 | While typing, the chosen hour was out of sight. | You cannot check the hour before booking. | The confirmation does show the hour. |
| 3 | The booking was saved, with 2 rackets. | The task works. | One run on one device. |

## What we changed, and the retest

- **Finding:** 1
- **Fixed or not fixed:** fixed, because it is the biggest problem.
- **What we changed:** the hours are grouped per day, and the second week is behind "Show later days".
- **Pull request:** #9

- **Finding:** 2
- **Fixed or not fixed:** fixed, so that the hour can be checked before booking. We look again in the retest.
- **What we changed:** the chosen hour is repeated above the button, for example "Your hour: Friday 18 December, 20:00".
- **Pull request:** #12

**Retest:** planned before the final hand-in, with a person outside the team.

## The release check

- **Device and browser:** Not run yet: the release check comes before the final team hand-in.
- **What we found with the keyboard only, and at phone width:** Not run yet.
- **Our decision:** Not run yet.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| A person outside the team | They may not understand "Available" and "Booked". |
| A screen reader | The day of each hour may not be read out. |
