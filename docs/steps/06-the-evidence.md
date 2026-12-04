# Leg 6: The Evidence

WHO DOES THIS HELP? A person who has read the method and wants to see that it is real before they spend their time and the machine's power on it: real pieces of work, what it costs, what it leaves out, how long this site took, and what else was made the same way.

Purpose: the brief for leg 6 of the relay | Read when: you are leg 7 or later, or changing the Evidence, By the clock or Made the same way | Written: 2026-12-04

## What Clive asked

The relay's one prompt. Behind it: "It should inspire people what has been built and on what time scale ... should link and promote my other products and ethos of helping others" (17:18); his list of products (17:26, 17:30); who RenTherapy helps (17:43).

## What this leg builds (`docs/PLAN.md`, section 4, parts 6, 9 and 10; section 9, line 6)

Eight stations in `content/evidence/`, in this order:

1. A BRIEF: Fly By Words' brief 311, the ideas button (4 Dec), shortened, each card with one line on what to notice.
2. A REPORT: the seven-part shape every Fly By Words session ends with, the line each leg leaves in the repo, and a brief's phone checklist.
3. A PAGE OF DECISIONS: three of Clive's lines from Fly By Words' decisions log on 4 Dec, and the rule for a decision that changes.
4. A RELAY, BY ITS TIMES: Fly By Words' run 11, legs 84 to 93, 3 to 4 Dec, each with the time it was saved; and the long relay running the same afternoon as this site.
5. WHAT IT COSTS, AND WHAT IT LEAVES OUT: a paid Claude plan, a GitHub account, a domain, hosting, his time; no figure without its source; nobody reads the code first, no test copy of the site; fine for a new project, not for one with customers.
6. NO WORDPRESS HERE: why, when WordPress is still the right tool, and that the method works there too (Fly By Words is a WordPress plugin built this way).
7. BY THE CLOCK: this site's making in hours, MADE BY THE BUILD from the journal's own dates and times, so every new entry joins it by itself; and what it cost, counted in sessions.
8. MADE THE SAME WAY: one card each for Clive's six products in his order, what it is, who it helps (his words, or "pending"), the era, the link, his picture where there is one.

## One small addition to the build (written into `docs/PLAN.md`, section 13)

- `kind: clock` on a station: after its own cards the build adds the journal's entries, one card per hour on the first day and one per day after it, each line the time, the entry's title as a link and its kind. Done in `tools/lib.mjs`, so the build and the checks see the same cards.

## Checks (`tools/check.mjs`)

Leg 1's two stand. Added, as the plan allows: By the clock lists every journal entry; Made the same way has a card with a link for each of the six, each saying who it helps or that it is pending; every picture the Evidence shows is in `content/exhibits/`; every piece copied from another repo says so, with its date.

## One check mended (leg 1's, as the plan allows)

THE FIRST LOAD IS COUNTED AS IT TRAVELS. With the eight new stations the home page passed 300 KB counted raw (the words of every station are in it, so it reads with scripts off). The live server sends pages, styles and scripts compressed: read on 4 Dec, the home page's 130 KB arrived as 28 KB. So `tools/check.mjs` now counts pages, styles and scripts compressed and fonts as they are, each file once (a font both preloaded and named in the styles had been counted twice). The rule in `docs/PLAN.md`, section 7, is unchanged: under about 300 KB before any exhibit.

## Not in this leg

The contributions line and its pointer to Made the same way at the thread's end (leg 7). The journal's GitHub addresses (leg 7).

## I decided for you (each easy to undo)

- THE PIECES FROM FLY BY WORDS ARE SHORTENED, not whole: its repo is private, so only lines anyone could read without harm come across, each named as a copy with its date. The name of a private repo in brief 311 is left out.
- The report is shown as its shape and the trace it leaves, because a report lives in the session, not in the repo.
- By the clock is made by the build, not written by hand, so it never falls behind the journal. "The site live at its own address" (15:58, the first upload that landed) is in its opening card, from GitHub's own record of the run.
- Who it helps reads "pending" for Spam Radio, Qrious Bee, Fly By Words and Qrious Therapy: the plan says never guessed.
- No prices: a cost is named and its price left to the seller's own page, linked.

## Done when

The quick round passes; pictures at 390 by 664 and 1280 by 800 looked at; one push to `main`; the live address opened once; journal entry 18; leg 6 marked DONE in `docs/RELAY.md`; `STATUS.md` short; leg 7 started (Opus, high).
