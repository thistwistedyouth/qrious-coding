# At the stop: stations you flick through

Purpose: the brief for the change Clive asked for at the one stop, after leg 2 | Read when: you are leg 3 or later, or changing how the home page moves | Written: 2026-12-04

## What Clive asked

After travelling the thread: "I think the steps could be swipable and a bit more nicely styled and easy to flick down to the next step fully visable but looking good."

## What it changes (`docs/PLAN.md`, section 3, "A station opens in place")

Before: each station on the thread was a small line with an Open button; its cards stayed hidden until tapped.

Now:

1. EACH STATION FILLS THE SCREEN. One station at a time, with its title, its filing number and the part it belongs to at the top, and its cards already showing. Nothing to open.
2. FLICK DOWN, THE NEXT STATION LANDS WHOLE. The home page snaps from station to station (the browser's own scroll snap, no script needed), so a flick always stops with the next station fully in view. The Notice, the start of the thread and the loose end are stops too. A station taller than the screen (a long card on a small phone) still scrolls freely inside itself.
3. SWIPE SIDEWAYS THROUGH THE CARDS. Each card is a sheet of paper with its number in the corner; the edge of the next sheet shows, so it is plain there is more. Under the cards, small dots show which card you are on, with Back and On buttons for anyone not swiping.
4. THE WAY ON. At the foot of every station, a line in the thread's colour names the next station with an arrow down: tap it and you go there. The last one goes to the loose end.
5. KEYBOARD. Tab reaches each station's cards; Left and Right go card to card; Up and Down go station to station; the Down arrow and Page Down on the page itself land on the next station.
6. STILL THE SAME FOR EVERYONE: with scripts off every card is there and swipes; with Less motion nothing glides (the jump is instant); the map, the Index and every station's own page are as they were.

## Not in this change

Words of any station. The look of a station's own page, the Index and the part pages (only the home page's thread changes).

## I decided for you (each easy to undo)

- A station no longer opens and closes: it is always open, a full screen of its own. The `details` element is gone from the thread; the station is a `section.knot` (`docs/PLAN.md`, section 13, changed to match).
- The part's name (The Notice, The Journal) sits at the top of every station, in place of a separate mark between them.
- Snapping is firm ("mandatory"), so a flick never stops halfway between two stations.
- Each station's card headings are now one level lower (`h4`), under the station's own title (`h3`).

## Checks

The checks of leg 2 stand as they are and still pass. Pictures at 390 by 664 and 1280 by 800, looked at before the push.

## Done when

The quick round passes; pictures looked at; one push to `main`; the live address opened once; journal entry 11; `DECISIONS.md`, `docs/PLAN.md` and `STATUS.md` brought up to date. The relay stays at its stop: leg 3 starts when Clive says so.
