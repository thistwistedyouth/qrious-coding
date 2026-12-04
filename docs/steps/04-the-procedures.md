# Leg 4: The Procedures

WHO DOES THIS HELP? A person with a website and a good idea who still carries code by hand from a chat window, and wants the other way in eight short steps they can follow without being a coder.

Purpose: the brief for leg 4 of the relay | Read when: you are leg 5 or later, or changing a procedure or its Watch for card | Written: 2026-12-04

## What Clive asked

The relay's one prompt. Behind it: "How would I make a simple website that trains people to work like I am working?" (14:14), "needs to be clear for all" (14:20), "flag these as gotchas.. or to watch fors" (15:41), "Ask for screen shots you can use as we go" (15:16).

## What this leg builds (`docs/PLAN.md`, section 4, part 4, and section 9, line 4)

1. EIGHT FILES in `content/procedures/`, `1-` to `8-`, in the order of the plan: the repo, the rules file, talking it through, briefs and reports, the keys, tests and switches, decisions and ideas, the relay.
2. EACH ONE: a Department opening card ("The Office observes"), then plain steps (`1.`, `2.`, `3.`), one thing to do on each line, and "You should see" after each step's list. Every learner step uses the words a learner will find on the screen (GitHub's own button names), and no step needs a line of code typed.
3. EACH ONE ENDS WITH WATCH FOR: one or more last cards headed "Watch for: ...", each drawn from `docs/GOTCHAS.md`, saying what you see, why, the fix, and where it HAPPENED. Only real ones.
4. CLIVE'S PICTURES where `docs/EXHIBITS.md` places them: the repo row in procedure 1; the FTP login, the locked settings form, the three and four names, the wrong folder and the padlock in procedure 5; the first leg at work and the sessions starting each other in procedure 8.
5. THE ETHOS kept, never preached: the question WHO DOES THIS HELP? is the first line of the rules file (procedure 2) and of every brief (procedure 4); long tests run less often, which also spends less power (procedure 6), said in words, with no figure.

## Two small additions to the build (written into `docs/PLAN.md`, section 13)

- A PICTURE INSIDE A CARD: a line alone, `![what it shows](file.png "caption")`, shows a file from `content/exhibits/` inside that card, lazy loaded, so it adds nothing to the first load. Needed because procedure 5 has six pictures and a station's top-line `exhibit` would land after its Watch for card.
- A CARD HEADED "Watch for" gets the class `sheet-watch`: a red rule along its top and a stamped heading.

## Four new Watch for lines in `docs/GOTCHAS.md`

Procedures 2, 4, 6 and 7 had none. Each new line is a real event, on Fly By Words (dates and facts only, nothing private): the rules file that grew too long (cut to about 40 KB, the long form kept with a check that no line was lost); one note, three briefs (Clive's note after trying a page on his phone became three briefs, 210 to 212); tests that cost more than they catch (long browser tests asked to wait until Clive asks; the antivirus stopping the test server on his Windows computer); the old decision still followed (a rule on long tests changed twice in a day; the new line names the one it replaces).

## Checks (`tools/check.mjs`)

Leg 1's two checks stand (eight files; numbered steps and "you should see" in each). Added, as the plan allows: every procedure's last card is headed "Watch for" and no top-line exhibit follows it; every picture a procedure names is in `content/exhibits/`.

## Not in this leg

The forms themselves (leg 5): the procedures point along the thread to them. The contributions line at the foot of each procedure (leg 7).

## I decided for you (each easy to undo)

- Claude Code ON THE WEB is the start the procedures name first (it works on the GitHub project directly and carries on if the learner's computer switches off), with the desktop app as the other way.
- A new repo is PRIVATE by default in procedure 1, with "public means every word" as its Watch for; this site's own repo is public on purpose and says so.
- Steps use GitHub's own button names as they are today (New repository, Add file, Upload files, Commit changes, Settings, Secrets and variables, Actions, New repository secret). If GitHub renames one, the procedure needs one word changed.
- Procedure 5's Watch for is four cards, not one, because nine real snags would not fit one sheet on a phone. Every procedure's last cards are its Watch for cards.
- No top-line exhibit on any procedure; pictures go inside the cards they belong to.

## Done when

The quick round passes; pictures at 390 by 664 and 1280 by 800 looked at; one push to `main`; the live address opened once; journal entry 14; leg 4 marked DONE in `docs/RELAY.md`; `STATUS.md` short; leg 5 started (Opus, high).
