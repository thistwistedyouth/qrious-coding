# Leg 7: The journal, contributions and the new marks

WHO DOES THIS HELP? A person coming back to the site, who wants to see at a glance what is new and trace any step of its making to the change itself; and anyone the method helped, who wants a quiet way to give something back or to see what else was made the same way.

Purpose: the brief for leg 7 of the relay | Read when: you are leg 8 or later, or changing the journal, the contributions line, the new marks or link previews | Written: 2026-12-04

## What Clive asked

The relay's one prompt. Behind it: "Free with donations" (14:16); "show the journey" and "evolve it" (14:38); the contributions link: "Not yet." (17:43).

## What this leg builds (`docs/PLAN.md`, section 4, parts 7 and 8; section 3, "It evolves in sight"; section 9, line 7)

1. THE JOURNAL, THE THREAD'S LAST STRETCH. Every entry gives the address of its change on GitHub, as its last card: the ones written before the relay began (1 to 6), the snags and changes at the stop (9 to 12) and the asides (15, 16, 19) get the commit that first saved them. Each journal station on the thread and each entry's own page shows its time beside its date ("4 December 2026, 14:14"), so the stretch reads as a day.
2. NEW SINCE YOUR LAST VISIT. On the home page, the script keeps on this device the list of stations it has shown (`localStorage` `qc-seen`, nothing else, sent nowhere). On a later visit each station not on that list gets a small mark, "New since your last visit", on the thread and on its map dot, and a line at the head of the thread says how many and goes to the first. A first visit marks nothing. With scripts off, or no storage, there are no marks and nothing is kept. The loose end says what this device keeps, with one button to forget it.
3. CONTRIBUTIONS. One quiet line and one button at the thread's end and at the foot of each procedure's own page: the method is free, contributions are voluntary. Until Clive gives the link (`contributions:` in `content/site.md`), the button is a stamp that reads "Contributions: link pending", not a link. Beside it, one line pointing to Made the same way. Never a wall.
4. HOW A LINK LOOKS WHEN PASTED INTO A MESSAGE. Every page carries `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `og:locale` and `twitter:card`, so a pasted link shows the station's title and its line.

## The words every page shares (`content/site.md`)

- `contributions`: `pending`, or the address of the contributions page (then the button is a real link that says "Contribute").
- `contributions-line`, new: the quiet line beside the button. Clive can change the words after the colon and push.
- `privacy`, changed: now says the second thing kept on this device, the stations it has shown.

## Checks (`tools/check.mjs`)

Leg 1's four for leg 7 stand: every journal entry gives its GitHub address; `data-contributions` on the home page and every procedure page; `og:title` and `og:description` on every page; the home page says what is kept on this device. Added, as the plan allows: while the contributions link is pending no page links to a contributions address, and the line points to Made the same way.

## Not in this leg

The walk at four sizes, keyboard alone, Less motion, scripts off, the speed and the padlock (leg 8).

## I decided for you (each easy to undo)

- "New" means a station this device has not shown before, not one that changed: a changed station keeps its address and is not marked. It is the simplest honest mark.
- The list of stations shown is written when the home page opens, so the marks last for that visit and are gone on the next.
- No picture in link previews: a title and a line only. The plan has no pictures made by a machine, and a drawn card for previews is parked in `IDEAS.md`.
- The contributions line is on each procedure's own page and at the thread's end, not on each procedure's screen of the thread, so the thread stays a thread.
- Entries 1 to 5 were written down together at 14:48, before the build existed; each gives that one commit.

## Done when

The quick round passes; pictures at 390 by 664 and 1280 by 800 looked at; one push to `main`; the live address opened once; journal entry 20; leg 7 marked DONE in `docs/RELAY.md`; `STATUS.md` short; leg 8 started (Opus, high).
