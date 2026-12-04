# Leg 8: The walk and the stop

WHO DOES THIS HELP? Everyone who opens the site: on a small phone, by keyboard alone, with scripts off or with Less motion asked for by their device; and Clive, who needs one list of what is his to do now the relay ends.

Purpose: the brief for leg 8, the last leg of the relay | Read when: changing how any page looks or moves, or picking the site up after the relay | Written: 2026-12-04

## What Clive asked

The relay's one prompt. Behind it: "clear for all and just run" (14:20); "an immersive and intuitive easy to navigate experience" (14:45).

## What this leg does (`docs/PLAN.md`, section 9, line 8)

1. WALK EVERY PAGE AT FOUR SIZES: 320 by 568 (a small phone), 390 by 664 (a phone held upright), 768 by 1024 (a tablet), 1280 by 800 (a computer). For each of the 53 pages: nothing wider than the screen, nothing cut off, the page opens at its top. On the thread, every station fits one screen.
2. KEYBOARD ALONE: the skip link, Tab through the home page and a station's own page, the arrow keys on the thread; nothing reached by Tab hides under the top bar.
3. LESS MOTION AND SCRIPTS OFF: in a second browser (Edge, asked for Less motion) and with scripts switched off (a page opened with its scripts barred): every card there, the Undertaking's plain line, nothing moving.
4. THE SPEED, THE PADLOCK, THE LIVE SITE: the first load as it travels, the live site's answer times, the padlock and the plain address sending visitors to the secure one, and the live site read against the build.
5. MEND EVERY SNAG FOUND (below), and add each to `docs/GOTCHAS.md`.
6. ONE CHECKLIST FOR CLIVE: `CHECKLIST.md`, at the top of the repo.

## What the walk found, and what was mended

1. EVERY STATION'S OWN PAGE OPENED HALF WAY DOWN, its title out of reach, on any screen taller than 540. On the live site, procedure 1's page opened 1,544 pixels down. Why: the thread's "one screen, centred" style was found by the class `station`, and a station's own page has that word on its body (and a part's page on each line of its list, which made each line a whole screen tall). Since the change at the stop, about 17:00. Mended: the style is found by `[data-station]`, the thread's own mark (`assets/site.css`). The part pages are compact lists again.
2. ON A 320-WIDE PHONE THE NOTICE'S STAMP RAN OFF ITS SHEET and the page could be dragged sideways. Mended: below 360 wide the stamp goes under the title; at 390 and up it sits beside it, as Clive saw it.
3. BY KEYBOARD, DOWN SKIPPED THE REST OF A LONG CARD. On a phone a long card scrolls inside itself; the Down arrow went straight to the next station. Mended (`assets/site.js`): Down reads on through the card first, then moves on; Up the same, backwards.
4. THE SERVER SAID NOTHING ABOUT HOW LONG TO KEEP A FILE. Mended (the `.htaccess` the build writes): pages are asked for fresh every time, so a push shows at once; styles and script (which carry the build's number), fonts and pictures are kept. Each line works only if the server has that part switched on, so it cannot break the site.
5. THE STRAY FOLDER is still on the server (`/public_html/`, a second copy of the site). Not a session's to delete: it is first on Clive's checklist. `tools/check-live.mjs` now says whether it is still there, and whether the padlock, the compression and the fresh pages are in place, as notes that never fail the run.

## What the walk found right

- 53 pages at four sizes (and 360 by 640): none wider than the screen after mends 1 and 2.
- The padlock: secure, and `http://` sends visitors to `https://`, with and without `www`.
- The speed: the first load 134 KB as sent, under 300 KB; the live home page answers in about a tenth of a second.
- Less motion: everything still; the relay's light rests. Scripts off: every card, the map, the Index and the plain undertaking line.
- Every picture says what it shows; every button is a plain button; nothing plays or flashes by itself.

## Checks (`tools/check.mjs`, leg 8's own)

The one-screen style is found by `[data-station]` and never by the bare class; every page has its skip link and `main`; pictures have words, buttons are plain buttons, nothing plays by itself; Less motion stops animations, glides and smooth scrolling; every row of cards can be reached by Tab and is named; pages are kept fresh and the styles carry the build's number.

## Not in this leg

New words, new stations, the things waiting for Clive (`STATUS.md`). The relay ends here: leg 8 starts nothing.

## I decided for you (each easy to undo)

- The four sizes are 320, 390, 768 and 1280 wide: the smallest phone still sold, the plan's phone, a tablet, a computer.
- The stamp wraps only below 360 wide, so the Notice looks as Clive approved it on his phone.
- A new Watch for card on procedure 6, "The page nobody looked at": it really tripped this build.
- The browser keeps the styles, script and fonts for a year and pictures for a month; pages never.
- The checklist is its own file, `CHECKLIST.md`, so it can be ticked on GitHub's own site.

## Done when

The quick round passes; pictures at four sizes looked at; one push to `main`; the live address opened once and read against the build; journal entry 21; leg 8 marked DONE in `docs/RELAY.md`; `STATUS.md` short; `CHECKLIST.md` for Clive. THE END.
