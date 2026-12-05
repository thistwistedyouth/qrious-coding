# Brief 10: The Guide and the opening

WHO DOES THIS HELP? Someone with a good idea who stalls at the first blank in the forms: the Guide asks seven questions and fills the forms from the answers. And a first-time visitor, who should be able to tell in one screen what this site is and what they get from it.

Purpose: the brief for the Guide (stage 1) and the opening on the home page | Read when: changing the Guide, its door, what it keeps, or the home page's first screen | Written: 2026-12-05

## What Clive asked (5 Dec 2026, in a chat)

11:59: "can we have the magic summarised which guides them through creating a great project this should be behind a sign in, pledge and eventually a donations paywall."

12:40, after a mock of the seven sheets: "Ok. Let's go but please also sell the idea at the top of what the site is and what people can get from it. This also will become a collaboration hub and podcast to document the real life projects and people behind them and good working practice to make your own world and others better. Our ethos."

## What this does

1. THE GUIDE, STAGE 1 (`content/guide/the-guide.md`, `content/guide/_sheets.md`, `tools/guide.mjs`, `assets/guide.js`, `assets/guide.css`): a new part of the site, after the Forms. Seven sheets: who does this help, pour, what exists already, go fast or safe, what may it keep and what must it never do, the first three legs, your baton. It hands back four files filled from the answers: the baton, `CLAUDE.md`, `docs/RELAY.md` and the set-up prompt. It sits on the Guide's own page, under its cards.
2. THE DOOR: the Guide opens once the Undertaking is made on this device. It is a door, not a lock: with scripts off the seven questions show as one plain sheet, and a browser that keeps nothing is let in.
3. THE OPENING (`content/opening.md`): the home page's first screen, above the Notice: a headline, one line, three sheets (what you get, what it is becoming, the ethos) and one way on, to the Notice. The Notice follows it, unchanged in its words.
4. Four checks in the quick round (`tools/check.mjs`, set 10). Journal 026 (an aside: what the site is becoming) and 027 (this change).

## Not in this brief

- STAGE 2, a sign-in, and STAGE 3, contributions through it. Both need server code or a service outside this site, and both change what the site promises: "an undertaking you make, not a lock", contributions "never a wall", and nothing stored about a visitor. They wait for Clive's decision (`docs/PLAN.md`, section 11).
- The collaboration hub and the podcast. Named in the opening as what is coming; nothing of them is built.

## Rules kept

Nothing is sent anywhere: the Guide has fields but no form, and its script has no way to send. No real person appears. Public means public: the Guide's Watch for says so of the files it hands back. Scripts off, Less motion, keyboard alone and a phone held upright all work. The ethos is on the first screen and is not preached. The Undertaking's four lines are shown at the door word for word, read from the Undertaking's own file.

## Decided without asking (Clive's to overrule)

- THE GUIDE KEEPS YOUR ANSWERS ON YOUR DEVICE (the name `qc-guide`), so a person can stop and come back. This is a third thing kept on the device; the privacy line in the footer now says so, and "no forms" there now reads "nothing to sign up for", because the Guide has fields. To overrule: say "keep nothing" and the Guide forgets on leaving.
- The opening comes before the Notice, so the Notice is the second screen now. The plan said the Notice was the first screen.
- The Guide is a part of its own on the thread, after the Forms, not a fifth Form.
- Leg 1 is the same in every relay the Guide writes (the rules and the checks); a fourth leg, the walk, is added for the person.
- Anything kept about a person flips the project to SAFE; a blank answer is taken as SAFE.
- "Supporters" is not said yet: there is no way to support until a contributions link exists.

## Done when

- The home page opens with the opening, then the Notice, then the thread.
- `/guide/the-guide/` shows the door, then the seven sheets, and hands back four files.
- The quick round passes; pictures at 390 by 664 and 1280 by 800 have been looked at.
