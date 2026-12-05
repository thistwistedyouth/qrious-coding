# Qrious Coding: project instructions for Claude Code

Purpose: the rules and the map every session needs | Read when: every session, first | Reviewed: 2026-12-05

## What this is

**Qrious Coding** (qriouscoding.com) is a free site from the Department of Qrious Threads. It takes a person who copies and pastes snippets of code to building real things with a plan, a repo and a relay of AI sessions. It is an experience to travel through, not a set of ordinary pages: `docs/PLAN.md`, section 3, "Follow the thread".

It is plain files on Clive's own hosting (a 20i package), built and uploaded by GitHub each time a change is saved to `main`. No WordPress, no database, no server code: `docs/PLAN.md`, section 8. **THIS REPO IS PUBLIC: anyone can read every file and every commit message.**

Clive is not a coder. Plain words, exact steps, and explain any jargon the first time. Discuss before doing anything complex. His other projects: the private repo `thistwistedyouth/clive-hub`.

## Branch, and what a push does

- `main` is the one home. Never force push.
- A push to `main` is LIVE within a few minutes: GitHub builds the site from `content/` and uploads it to the server. Push once per leg, after the quick round has passed.
- THE SERVER'S LOGIN LIVES ONLY IN GITHUB'S LOCKED SETTINGS (Settings, Secrets and variables, Actions), entered by Clive. A session never asks for it, never prints it and never writes the server's address or username into a file here. Until it is entered the upload step says so and is skipped, and the leg carries on.
- After the push, open the live address once and look. Say in the report whether the site has the change.

## Hard rules (no exceptions)

- **No em dashes** anywhere: site copy, docs, code comments, commit messages. Commas, full stops, hyphens.
- **No passwords, keys or tokens anywhere**: not in a file, a commit, a brief or the chat. If one is ever needed, tell Clive where to enter it himself.
- **Public means public.** Nothing private goes in this repo: no client names, no email addresses, no admin addresses, no details of a real person's health or life. A piece copied from another of Clive's repos is copied only if anyone could read it without harm, and it is named as a copy with its date.
- **A real person appears only with their consent.** The eye-communication story and its video stay as "Exhibit pending" until Clive says in `DECISIONS.md` that consent is in. Say what happened in plain words; never a medical claim, never "a replacement for care".
- **The ethos (`docs/PLAN.md`, section 1a).** The method is free on one condition: it is used to make things that help other people or the planet. "Let's make this place nicer." Every part keeps to it, never preaches it, and gives no figure about energy or water without its source beside it.
- **Clear for all.** Every instruction a learner follows is in plain words with exact steps and "you should see". The Department's voice frames titles and openings; it never replaces a clear step.
- **It works for everyone.** Every part can be read with scripts switched off, with Less motion asked for by the device, by keyboard alone, and on a phone held upright (try 390 by 664). There is always a plain Index one tap away. Nothing flashes.
- **Nothing is stored about a visitor.** No cookies, no analytics, no form that sends anything, nothing to sign up for. What is kept is on the visitor's own device only (the date of the undertaking, which stations they have seen, and their answers in the Guide), each with a way to forget it, and the site says so. The Guide has fields and no `form` element: nothing typed is sent anywhere (brief 10). A sign-in or a payment would change this rule and is Clive's to decide first (`docs/PLAN.md`, section 11).
- **The content is plain text files in `content/`.** Adding a file adds a page with the design applied. A session never makes Clive touch the layout to add words.
- **The journal is part of the work.** Every leg adds one entry to `content/journal/`: the date, what Clive asked in his own words, what was built, and the address of the change on GitHub.
- **Clive's asides go in too.** A thought he mentions in passing (what else he is working on, how it feels, what he noticed) becomes its own short journal entry, `kind: aside`, in his own words, added by whichever session hears it, with any picture he sends (checked for anything private first, and a line in `docs/EXHIBITS.md`). Clive, 4 Dec: "My aside thoughts can also be included so if I give them to you please throw them into the site as you see fit."
- **Watch for.** Every procedure ends with a WATCH FOR card drawn from `docs/GOTCHAS.md`. Only real snags go in. When something trips a leg or Clive, add it there the same day.
- Retire, do not delete: content that is replaced moves to `content/retired/` with a line saying why.
- Nothing is built that is not in `docs/PLAN.md` or a brief in `docs/steps/`. A quick idea costs one line in `IDEAS.md` first.

## Testing

- The quick round: `node tools/check.mjs` (built in leg 1): the site builds, every link inside it lands, every station has its plain page, no em dash, nothing that looks like a key, the first load stays small. Always, before a push.
- A leg that changes what is seen opens the built site in a test browser at 390 by 664 and 1280 by 800, takes pictures and LOOKS at them before pushing.

## End-of-session report

Every session ends with this shape, in plain words, under 25 lines.
1. **What changed**: two or three lines a non-developer understands.
2. **Is it live?** "on main and on the site", or why not.
3. **Try this**: the DIRECT LINK first, then at most five steps, each "do X, you should see Y".
4. **I decided for you**: any choice made without asking, one line each.
5. **Watch out**: anything risky, half done or not working, or "nothing".
6. **Next prompt**: one line on what comes next and why, then ONE ready-to-paste block in a code fence, naming the model. Then one line saying whether this session started that next session itself.
7. **Size**: whether the session stayed within its brief.

## Doc-update rules

- `STATUS.md` every session: now, next, a short checklist, known issues. Under 40 lines.
- `DECISIONS.md`: one line for each decision Clive makes. Check it before asking him anything.
- `IDEAS.md`: parked ideas, one line each; never acted on unless told.
- `docs/steps/`: one brief for each leg, numbered from 1.

## Index

| File | What it is | Read it when |
|---|---|---|
| `CLAUDE.md` | This file | Every session |
| `STATUS.md` | Now, next, the checklist, known issues | Every session, and update it at the end |
| `CHECKLIST.md` | Clive's one list after the relay: the stray folder, what to try, the words still his | When the relay has ended, or picking the site up again |
| `DECISIONS.md` | One line per decision Clive has made | Before asking Clive anything |
| `IDEAS.md` | Parked ideas | When planning |
| `docs/PLAN.md` | THE PLAN: what the site is, the experience, the parts, the look, how it grows, the legs | Every leg |
| `docs/RELAY.md` | How a leg runs, the order, the one prompt | You were started as a leg |
| `docs/JOURNEY-NOTES.md` | What is known of the three eras and where to read the rest; the rules for the eye-communication story | Leg 3, or touching The Journey |
| `docs/GOTCHAS.md` | Watch for: every snag that really tripped this build or Clive's other projects, by procedure | Writing a procedure, the Evidence or the Forms; ADD A LINE whenever something trips a leg or Clive |
| `docs/EXHIBITS.md` | One line for each of Clive's pictures in `content/exhibits/`, and where it belongs | Writing a station that could show one; ADD A LINE when a picture is added |
| `content/journal/` | The journal: how this site was made, one entry at a time | Every leg adds one |
| `content/opening.md` | The home page's first screen: what the site is and what you get | Changing the words a first-time visitor reads first |
| `content/guide/`, `tools/guide.mjs`, `assets/guide.js` | The Guide: seven sheets of questions and the files handed back (`_sheets.md` holds the words at the top of each sheet) | Changing the Guide, its door or what it keeps |
| `content/pledge/`, `assets/pledge.js`, `assets/pledge-badge.svg` | The pledge, Code for humanity (brief 12): its words, and the take part box on its own page (badge, lines to copy, Share); nothing kept, nothing sent | Changing the pledge, the badge or how people take part |
