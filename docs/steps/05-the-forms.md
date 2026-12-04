# Leg 5: The Forms

WHO DOES THIS HELP? A person who has read the procedures and wants the files themselves, blank and ready, so their own project starts with the rules, the notes and the question that keep it careful, without writing any of it from nothing.

Purpose: the brief for leg 5 of the relay | Read when: you are leg 6 or later, or changing the kit or the Forms station | Written: 2026-12-04

## What Clive asked

The relay's one prompt. Behind it: "How would I make a simple website that trains people to work like I am working?" (14:14), "needs to be clear for all" (14:20), and the ethos (16:48): "That is the ethos you must agree to if you want to use this site."

## What this leg builds (`docs/PLAN.md`, section 4, part 5, and section 9, line 5)

1. THE KIT, in `kit/`, nine plain files, flat, each short:
   - `00-UNDERTAKING.md`: the first page. The four lines as approved (16:53), "Let's make this place nicer", and that it is an undertaking, not a licence.
   - `01-READ-ME.md`: each form in a line, where it goes in a project, and the three steps to use them.
   - `CLAUDE.md` (the rules file) and `BRIEF.md` (the brief): their FIRST LINE is `WHO DOES THIS HELP?`.
   - `STATUS.md`, `DECISIONS.md`, `IDEAS.md`, `REPORT.md`, `RELAY.md` (with its one prompt).
   The blanks are in square brackets, so a session can find every one and ask.
2. THE DOWNLOAD: `/downloads/qrious-coding-kit.zip`, made by the build from `kit/` with plain Node (no tool to install), the undertaking its first file, every file inside one folder, `qrious-coding-kit/`. The same files are readable one at a time at `/kit/<file>`.
3. THE STATION, `content/forms/1-the-kit.md`: the Office's opening, the forms each in a line with a link, plain steps (download, upload on GitHub's own buttons, let a session fill the blanks with you), "you should see" after each, and Watch for cards last.
4. The procedures that say "in the Forms, further along the thread" (2 and 4) link to the station.

## Small additions to the build (written into `docs/PLAN.md`, section 13)

- `tools/zip.mjs`: a small zip writer (deflate from Node's own zlib, a fixed date inside, so the same kit makes the same file and is not uploaded again for nothing).
- The build copies `kit/` to `/kit/` and writes the zip. `.htaccess` serves `.md` as plain text in UTF-8, so a form opens to read in the browser, not as a download. `tools/serve.mjs` does the same.

## Checks (`tools/check.mjs`)

Leg 1's three stand: every blank form in `kit/`; the zip built; the station written. Added, as the plan allows: the rules file and the brief begin with WHO DOES THIS HELP?; the zip opens, its first file is the undertaking and it holds every file in `kit/`; the Forms station ends with a Watch for card and has numbered steps and "you should see".

## Not in this leg

The evidence, Made the same way and By the clock (leg 6). Contributions at the foot of the station (leg 7). The kit as its own template repo on GitHub stays an idea (`IDEAS.md`).

## I decided for you (each easy to undo)

- THE KIT IS FLAT, nine files in one folder, not laid out in a project's folders: a person uploads them in one go on GitHub, and the first session moves the three that belong in `docs/` (the read-me says where each goes). Fewer steps by hand, and it is the method itself: the AI moves files, the person does not.
- The undertaking and the read-me are numbered `00-` and `01-` so they sort first, and named so they never replace a file already in a learner's project (no `README.md`).
- The rules file in the kit is short on purpose, with the rules this site found it could not do without (no keys, plain words, plan first, one line per decision, the report), because of the Watch for on rules files that grow too long.
- One station for the Forms, not one per form: the forms are each a line and a link, and the steps are the same for all of them.
- Watch for cards: public means every word (filling the forms in a public project), and the rules file that grows too long. Both happened (`docs/GOTCHAS.md`, 9 and 14).

## Done when

The quick round passes; pictures at 390 by 664 and 1280 by 800 looked at; one push to `main`; the live address opened once, the zip and one form fetched from it; journal entry 17; leg 5 marked DONE in `docs/RELAY.md`; `STATUS.md` short; leg 6 started (Opus, high).
