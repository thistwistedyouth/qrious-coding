# Brief 12: The pledge, Code for humanity

WHO DOES THIS HELP? Anyone who writes code, with or without AI, who wants to do it in a way that helps people help others; and the people who will use what they make.

Purpose: the brief for the pledge page and its take part box | Read when: changing the pledge, its words, the badge, or how people take part | Written: 2026-12-05

## What Clive asked (5 Dec 2026, in a Fly By Words session, passed on)

"Can we add that to qrious code.com I want to inspire people to code responsibly and maybe start a conversation and campaign around that"

"ok I really want anything i do or share to help people help others and to encourage us to use ai as a tool to create solutions rather than systems and cages"

"lets make this a thing through my site and podcast and community.. lets help everyone."

He agreed a framing: "help people help others", not "help everyone"; a direction, not a promise, an invitation and never a test; start small; his own limits in it; let others own it over time; honest about AI; a community where people may share struggles needs a safety plan first. Shown the plan, he said: "Yes, build it" (with no list of names stored).

## What this does

1. A NEW PART, `pledge` (`SECTIONS` in `tools/lib.mjs`, code PLG, world pasting), straight after the Undertaking. One station: `content/pledge/code-for-humanity.md`, at `/pledge/code-for-humanity/`. It is for anyone, so the Undertaking's condition never dims it (`isBeyond` in `tools/build.mjs`).
2. THE WORDS: the headline "Solutions, not cages" and the invitation ("Want to try with me?"), Clive's quote, eleven lines (version 1), why each line in one sentence, how I keep it honestly (AI as a tool, a person checking), Fly By Words as a worked example, how to take part, that it belongs to everyone, and that this site keeps it too.
3. THE TAKE PART BOX on the pledge's own page (`pledgeTakeHtml` in `tools/build.mjs`, `assets/pledge.js`, styles in `assets/site.css`): the badge (`assets/pledge-badge.svg`) to download and keep with a project, a line, the badge's code for a read-me and for a web page, each with a Copy key, and Share (the device's own share menu, or the address copied). The keys show only when the script runs; with scripts off the words are there to copy by hand.
4. Links to it from the opening's ethos sheet and a new last card on the Undertaking.
5. Five checks in the quick round (`tools/check.mjs`, set 12), and leg 3's count of stations beyond the Undertaking now leaves the pledge out.

## Not in this brief

- A LIST OF NAMES, a form, an email: nothing is stored. People take the pledge by trying it and saying so where they already are.
- The place to show what you built, with replies (a community). People may share struggles there, so it waits for a short safety plan: who reads it, what is held, a pinned line pointing to real help, how a post is removed (`docs/PLAN.md`, section 4, part 14).
- The podcast episode on the pledge. Named as coming.
- A formal licence for the pledge's words. The page says "Copy it, change it, make it your own"; a licence that binds is a question for his reviewer (`docs/PLAN.md`, section 11).

## Rules kept

Nothing is kept on the device and nothing is sent: `pledge.js` has no storage and no way to send (checked). Public means public: Clive's quote is his own, given for this. No em dash. No energy figure. It never preaches: it is an invitation, and says it is a direction, not a promise. Scripts off, Less motion, keyboard alone and a phone held upright all work.

## Decided without asking (Clive's to overrule)

- The hashtag is #CodeForHumanity (a phrase others use too, so it reaches further; #QriousPledge would be ours alone).
- Eleven numbered lines, with "Solutions, not cages" both the headline and line 2, and "Look after myself" as line 11.
- Line 8 says "a person decides what may go live", not "checks", so it is true of a relay that goes live by itself.
- No named licence yet; "Copy it, change it, make it your own. A link back here is welcome."
- The pledge is its own part on the thread, after the Undertaking, never dimmed.
- His quote is word for word, small letters and all, as the journal quotes him.

## Done when

- `/pledge/code-for-humanity/` shows the pledge, and the thread has it as the third station.
- The quick round passes; pictures at 390 by 664 and 1280 by 800 have been looked at.
- Pushed to `main`, and the live page opened once.
