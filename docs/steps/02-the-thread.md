# Leg 2: The thread

Purpose: the brief for leg 2 of the relay | Read when: you are leg 3 or later, or changing how the home page moves | Written: 2026-12-04

## What Clive asked

The relay's one prompt, pasted again by leg 1's session. His wish behind this leg (`DECISIONS.md`): "not a normal website", "an immersive and intuitive easy to navigate experience that evolves", "really beautiful and modern", and "clear for all".

## What this leg builds (`docs/PLAN.md`, section 9, line 2: sections 3 and 5 whole)

1. THE THREAD. The home page's list of stations becomes one line of warm light running down the page, a knot of light for each station, in the order of the journey. A small mark names each part where it begins (The Notice, The Journal and so on).
2. A STATION OPENS IN PLACE. Each knot is a plain `details` element: tap it and the station's cards appear right there, as sheets of paper that swipe sideways (scroll-snap, no script needed). With scripts on, there are Back and On buttons, "Card 2 of 5", a Close button, and closing puts the page back exactly where it was. Each open station also links to its own plain page.
3. TRAVEL. Scrolling and swiping work as they always do. With a knot in focus, the Up and Down arrows go station to station; inside an open station, Left and Right go card to card; Escape closes it.
4. THE MAP. The thread in miniature at the right edge of the home page: a thin line, a dot for each station, a brighter dot for where you are. Tap or focus a dot and its name shows; tap and you go there. It works with scripts off (each dot is a plain link).
5. THE THREE WORLDS, slow and quiet, behind the words:
   - PASTING: loose fragments of code drift across the dark, carried one at a time.
   - REPO: the fragments are gone and an ordered shape gathers, a project's file list appearing line by line.
   - RELAY: a small light runs along the thread by itself, station to station.
   The world follows the station you are at. Each station's world comes from a new top line, `world: pasting|repo|relay`; without it, the part decides (Notice and Journey: pasting; Procedures and Forms: repo; Evidence and Journal: relay). Leg 3 sets `world` on each era. A station's own page shows its world too.
6. THE LOOSE END. The thread ends in a loose end that sways, with the date it was last made longer.
7. THE LOOK (section 5). The site's own fonts, served from `/assets/fonts/` and never from another company: Space Grotesk for titles, Atkinson Hyperlegible for reading (made by the Braille Institute to be read by everyone), IBM Plex Mono for filing numbers and code. All three are free under the SIL Open Font License, which is kept beside them. Night ink, documents on warm paper with a filing number and a ruled line, the thread's one warm colour used only for the way on. The Notice reads as one Department document with its stamp.
8. STILL AND SCRIPT-FREE. A device that asks for Less motion gets a still thread with everything else there. With scripts off, every station still opens (the `details` element does it), the map still works, and every station still has its own page. The Index stays one tap away at the top of every page, which now stays in view.
9. PICTURES at 390 by 664 and 1280 by 800, looked at before the push.

## Not in this leg

Words for the Journey, Procedures, Forms, Evidence (legs 3 to 6). "New since your last visit", contributions, link previews (leg 7).

## I decided for you (each easy to undo)

- The fonts: Space Grotesk, Atkinson Hyperlegible, IBM Plex Mono (Latin letters only, about 90 KB in all). Changing one is a file and two lines in `assets/site.css`.
- A station opens with the browser's own `details` element, so it opens with scripts off, by keyboard, and for screen readers with no extra work.
- More than one station may be open at once; nothing closes by itself.
- The worlds are set by a new top line, `world:`, with the part as the fallback (above). Written into `docs/PLAN.md`, section 13.
- The masthead (name and Index) stays at the top of the screen as you travel, so the Index is always one tap away.
- The map hides its names until a dot is tapped, hovered or focused.
- The Notice's cards read as one document on the first screen (headings run into their paragraphs), not as swipe cards: it is the first thing anyone reads and it should not need a swipe.

## Checks (in `tools/check.mjs`, written by leg 1, kept as they are)

Every station on the thread; the loose end; a map dot per station; every station's cards in the home page; Less motion honoured; the fonts from the site itself.

## Done when

The quick round passes; pictures at 390 by 664 and 1280 by 800 are looked at, with scripts on and off and with Less motion; one push to `main`; the live address opened once. Then THE ONE STOP: leg 2 starts nothing, and the report asks Clive to travel the thread and read the Notice.
