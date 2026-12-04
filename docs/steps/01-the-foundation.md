# Leg 1: The foundation

Purpose: the brief for leg 1 of the relay | Read when: you are leg 2 or later, or mending the build | Written: 2026-12-04

## What Clive asked

The relay's one prompt, pasted on 4 Dec 2026. His wish behind it (`DECISIONS.md`): as little from him as possible "to have a working copy", "on a server so people can see how they would build for a client".

## What this leg builds (`docs/PLAN.md`, section 9, line 1)

1. THE CONTENT'S SHAPE. One plain text file per piece of content in `content/`, a few labelled lines at the top, a blank line, then the words, with a blank line between cards. `content/site.md` holds the few words every page shares. The exact rules are written into `docs/PLAN.md`, section 13.
2. THE BUILD. `tools/build.mjs` turns `content/` into the finished site in `site/` (never saved in the repo). Plain Node, nothing to install. Each station gets its own address and plain page; there is a home page (the Notice and the thread as a plain list), a plain Index, a page for each part, a 404 page, a site map and `build.json` (which save it was built from).
3. THE QUICK ROUND. `tools/check.mjs`: the site builds, every link inside it lands, every station has its plain page and its line on the thread and in the Index, no em dash in the repo or the site, nothing that looks like a key, no email address, no outside scripts, fonts or trackers, no forms, the first load under 300 KB. It also holds THE CHECKS OF LEGS 2 TO 7, written now: each switches on by itself when that leg's brief appears in `docs/steps/`.
4. THE UPLOAD (`docs/PLAN.md`, section 8). `.github/workflows/publish.yml`: on every push to `main`, GitHub runs the quick round, then uploads `site/` to the 20i package by FTP with TLS, then reads the live site (`tools/check-live.mjs`). The login is four entries in GitHub's locked settings, entered by Clive. Until they are in, the upload step says so in plain words and is skipped; the build and the checks still run. The upload keeps a list of the files it put on the server and removes only those.
5. A PLAIN BUT WHOLE SITE. The Notice as the first screen with one way on, the thread as a plain ordered list of stations ending in the loose end and its date, the Index one tap away on every page, the journal's entries each on its own page. Night ink, warm paper sheets with filing numbers, one warm accent, the device's own fonts for now (leg 2 brings the site's own fonts and the whole look). Reads with scripts off: there are no scripts yet.
6. `tools/serve.mjs`, to look at the built site on this computer at http://localhost:4321.
7. THE CONTRACT: the names every later leg relies on, as `docs/PLAN.md`, section 13.

## Not in this leg

The travelling thread, the map, the three worlds, the cards that swipe, the site's own fonts (leg 2). Any words for the Journey, Procedures, Forms or Evidence (legs 3 to 6). Journal addresses for entries 1 to 6, contributions and "new since your last visit" (leg 7).

## I decided for you (each easy to undo)

- Filing numbers read like `OWM/JNL/007` (Office of Working Methods, the part, the order).
- A card is one paragraph, list or block of code; a line starting `## ` gives a card its own heading.
- Each journal entry is a station of its own, so every entry lengthens the thread.
- Addresses keep the file's name: `content/journal/007-the-foundation.md` is `/journal/007-the-foundation/`.
- The upload uses a well known GitHub action (FTP-Deploy-Action, version 4.3.5) because it already keeps the list of what it uploaded and removes only those files.
- The four entries are named `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_FOLDER`. If `FTP_FOLDER` is left out the upload goes to `public_html/`, where 20i serves a site from.

## Done when

The quick round passes; pictures at 390 by 664 and 1280 by 800 are looked at; one push to `main`; the live address opened once and the report says what it shows.
