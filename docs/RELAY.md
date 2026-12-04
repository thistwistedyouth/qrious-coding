# The relay: eight legs, one prompt, one stop

Purpose: how the site is built by sessions that start each other | Read when: you were started as a leg | Reviewed: 2026-12-04

## How a leg runs (every leg keeps every rule in `CLAUDE.md`)

1. `git fetch origin && git pull origin main`. Read `CLAUDE.md`, `STATUS.md`, `DECISIONS.md`, `docs/PLAN.md` whole, this file, and the briefs in `docs/steps/` of the legs before yours. THE FIRST LEG BELOW NOT MARKED DONE IS YOURS.
2. Clive is not answering. Where a choice is needed, take the one easiest to undo and write it in your brief and your report under "I decided for you".
3. Write your leg as a brief in `docs/steps/` (numbered as the leg), build the whole leg, run the quick round once, look at the pictures if what is seen changed, push to `main` once, open the live address once.
4. Add your journal entry to `content/journal/`. Mark the leg DONE here with the date and one line. Update `STATUS.md` (short). End every commit message with your `Claude-Session:` line.
5. Start the next leg yourself with `create_session` on this repo (or the desktop app's `start_session`), the model its line names and the prompt below. If you have neither tool, say so in the first line of your report. LEG 2 AND LEG 8 START NOTHING.
6. A LEG FOUND HALF DONE (a power cut, a lost session): start from what is on `main`; if your brief is already in `docs/steps/` but the leg is not marked DONE, finish that brief, do not write a second.
7. STOP THE RELAY ONLY FOR: a step that cannot be undone; anything that would put something private in this public repo; the quick round still failing after two mends; no tool to start the next. Say which in the first line of the report.
8. THE REPORT'S FIRST LINE: "QRIOUS CODING: leg N DONE (N of 8). Next: leg M, STARTED: <its link>." or "... NEXT NOT STARTED: <why>. Clive: paste the prompt again."

## The legs (their full lines are `docs/PLAN.md`, section 9)

1. THE FOUNDATION (Fable, high). DONE 2026-12-04: the build, the quick round with the checks of legs 2 to 7, the upload waiting for Clive's login, a plain site; run on Opus 5.5, not Fable.
2. THE THREAD (Fable, high). DONE 2026-12-04: the thread of knots that open in place, the map, the three worlds, the loose end, the site's own fonts and the whole look; run on Opus 5.5, not Fable. THEN THE ONE STOP.
3. THE UNDERTAKING AND THE JOURNEY (Opus, high). DONE 2026-12-04: the Undertaking as the second station with its key and the dimmer thread beyond, the Notice's stamp and way on, the three eras and Why it matters from the repos' own dates (`docs/steps/03-the-undertaking-and-the-journey.md`); run on Opus 5.5, as named.
4. THE PROCEDURES (Opus, high). DONE 2026-12-04: the eight procedures, each with plain steps, "you should see" and Watch for cards from `docs/GOTCHAS.md`, Clive's pictures inside the cards (`docs/steps/04-the-procedures.md`); run on Opus 5.5, as named.
5. THE FORMS (Opus, high). DONE 2026-12-04: the kit in `kit/`, the undertaking its first page, the rules file and the brief beginning WHO DOES THIS HELP?, one zip at `/downloads/qrious-coding-kit.zip`, and the Forms station with its steps and Watch for cards (`docs/steps/05-the-forms.md`); run on Opus 5.5, as named.
6. THE EVIDENCE (Opus, high). DONE 2026-12-04: eight stations, a real brief, report, decisions and relay run from Fly By Words named as copies, what it costs and leaves out, no WordPress here, By the clock made by the build from the journal, Made the same way with his six products (`docs/steps/06-the-evidence.md`); run on Opus 5.5, as named.
7. THE JOURNAL, CONTRIBUTIONS AND THE NEW MARKS (Opus, high). DONE 2026-12-04: every journal entry with its GitHub address and its time, "New since your last visit" kept on the device alone (`qc-seen`), the contributions line reading pending with its pointer to Made the same way, a title and a line for every pasted link (`docs/steps/07-the-journal-contributions-and-the-new-marks.md`); run on Opus 5.5, as named.
8. THE WALK AND THE STOP (Opus, high). DONE 2026-12-04: every page walked at 320, 390, 768 and 1280 wide, by keyboard, with Less motion and scripts off; station pages that opened half way down, the stamp off a small phone and the Down arrow past a long card mended; pages kept fresh; one checklist for Clive, `CHECKLIST.md` (`docs/steps/08-the-walk-and-the-stop.md`); run on Opus 5.5, as named. THE END.

## What Clive does

- TO BEGIN: paste the prompt (Fable, high), best in Claude Code on the web, where a session carries on through a power cut.
- WHEN LEG 1's REPORT ASKS: enter the server's login in GitHub's locked settings (four entries, exact clicks in the report), and switch on the padlock at 20i. Never paste a password into a chat.
- AFTER LEG 2: travel the thread at the address its report gives, read the Notice, say what to change or paste the prompt again (Opus, high).
- AFTER LEG 8: walk the checklist.
- TO PAUSE: stop the session that is running. To go on: paste the prompt.

## The prompt (the same for every leg)

    Qrious Coding (repo thistwistedyouth/qrious-coding, push access; it is PUBLIC). Attach the repo, run git fetch origin && git pull origin main, work on main. You are a leg of the relay that builds qriouscoding.com: read CLAUDE.md, STATUS.md, DECISIONS.md, docs/PLAN.md whole and docs/RELAY.md ("How a leg runs" and "The legs"), with the briefs in docs/steps of the legs before yours. The first leg in docs/RELAY.md not marked DONE is yours. If the model you are running on is not the one its line names, say so in one line and carry on. Do the leg exactly as the plan says: write it as a brief, build it, run the quick round once, look at the pictures if what is seen changed, push to main once, open the live address once, add your journal entry, mark the leg DONE in docs/RELAY.md, update STATUS.md (short). End every commit message with your Claude-Session line. Put nothing private in this public repo and never ask for, print or store a key. Then start the next leg yourself with create_session on this repo (or the desktop app's start_session if that is the tool you have), with the model its line names and this same prompt, unless your leg is leg 2 or leg 8. If you have neither tool, say so in the first line of your report. Begin your report with the relay's one line, then report in the usual shape.
