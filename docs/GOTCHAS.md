# Watch for: the things that really tripped this build

Purpose: every snag that happened while this site was made, so the site can warn the next person | Read when: writing or changing a procedure, the Evidence or the Forms; and ADD A LINE whenever something trips a leg or Clive | Reviewed: 2026-12-04

Clive, 4 Dec: "flag these as gotchas.. or to watch fors".

HOW THEY ARE USED: every procedure ends with a WATCH FOR card drawn from here, in plain words: what you will see, why, and the fix. Only real ones go in: it happened on this build or on one of Clive's projects, and the line says which. The pictures named are in `content/exhibits/` (`docs/EXHIBITS.md`).

## Procedure 5, The keys stay with you (the upload)

1. THE FOLDER INSIDE A FOLDER. What you see: the upload goes green, and the site does not change. Why: the upload login already opens inside the web folder (`public_html`), and the upload was told to go to `public_html/` again, so it made a second one inside the first. The fix: set the folder entry to `./` (a full stop and a forward slash), which means "right here". How to tell beforehand: at the host, the login's own line shows the folder it opens in. HAPPENED: seen coming on this build from Clive's screenshot, AND IT HAPPENED ANYWAY: the entry that would have prevented it had been typed and not saved (number 6a), so the first whole upload went into the folder inside the folder. The front door still showed the host's "brand new" page, and the site sat one folder down with none of its styling. On Fly By Words the first two uploads went to a stray folder too. Pictures: `20i-ftp-accounts.png`, `the-site-before-brand-new.png`, `the-site-in-the-wrong-folder.png`. AFTERWARDS: delete the stray folder at the host; it is a second copy of the site that anyone can open.
2. THE LOCK THAT COMES BACK. What you see: uploads work today and fail tomorrow with a login or connection error, and nothing was changed. Why: some hosts lock FTP again after an hour or a day (20i showed "FTP Lock expires in 37 minutes"). The fix: set that login to stay unlocked, and because it now stays open, give it a strong password and let it reach only this site's folder. HAPPENED: caught on this build from the same screenshot. Picture: `20i-ftp-accounts.png`.
3. THE WHOLE USERNAME. An extra upload login is often written like an email address, with an @ and the site's name after it. Paste all of it. HAPPENED: this build.
4. THE ADDRESS, BARE. The server's address goes in with no `ftp://` in front and no slashes. HAPPENED: this build's instructions had to say so.
5. THE NAMES, EXACTLY. The locked entries are found by their names: capitals, an underscore, no spaces. A name typed differently is an entry nobody reads. Picture: `github-new-secret-server.png`, `github-new-secret-folder.png`.
6. YOU CANNOT READ THEM BACK, AND THAT IS THE POINT. Once saved, GitHub shows a locked entry's name and never its value. If you are unsure what you pasted, replace it. No session can read it either.
6a. TYPED IS NOT SAVED. What you see: you filled the form in, and the run behaves as if you had not. Why: the entry is only kept when the green button under it is pressed. The fix: open the list of locked entries and COUNT THE NAMES. HAPPENED: this build; the list showed three names where four were meant. Pictures: `github-secrets-three-names.png`, `github-secrets-four-names.png`.
7. A GREEN TICK IS NOT PROOF. Open the site and look. The upload can succeed into the wrong place. HAPPENED: Fly By Words, and why every leg here opens the live address once.
8. NEVER IN A CHAT. A password typed into a chat is a password that has left your hands. The session tells you where to type it; you type it there.
7a. NEW PAGE, OLD STYLES. What you see: after an upload the site looks broken or half old, with pieces in the wrong places, while the upload went green. Why: your browser kept its copy of the old style sheet from your last visit and used it with the new page. The server had the new one all along. The fix: link the style sheet with a number that changes on every save (`site.css?v=` and the save's short number), so a browser treats each new one as new; this site's build now does that. To check by hand, open the site in a private window. HAPPENED: this site, 4 Dec, 17:00, the first change Clive asked for at the stop: the page was new and the styles were old.
8a. THE FIRST UPLOAD INTO AN EMPTY FOLDER. What you see: the run logs in, lists every file, then stops at the first folder with "ECONNRESET (data socket)". Why: the uploader looks on the server for its own list of what it sent last time; on a first upload there is none, and the next connection is dropped. The fix: put an empty list there first, and try the upload twice before calling it failed (`.github/scripts/ftp-seed-state.sh`). HAPPENED: this site's very first upload, 4 Dec, after the login and the folder were right; the fix was already written, on Fly By Words, where the same thing had happened months before. THE LESSON INSIDE IT: a snag written down once is mended in minutes the second time.

## Procedure 1, Stop carrying code by hand (the repo)

8b. THE PASTE THAT LANDS IN THE WRONG PLACE. What you see: a change that worked in the chat breaks the site once pasted, and the next hour goes on asking the AI to check whole pages of code. Why: a piece of code carried by hand lands a line too high, or half of it is missed, or the old copy is left beside the new. The fix: let the AI change the files itself, where they live (this procedure). HAPPENED: Clive, for months, before the turn about eight months before this site, in his words: "I often pasted the code wrong and ended up having to get it to trouble shoot and check whole pages of code every time using another search and more energy and time."

9. PUBLIC MEANS EVERY WORD. In a public repo anyone can read every file, every picture and every note written when saving. HAPPENED: Clive's first screenshot for this site showed his email address and the names of his private repos; it was cropped to one row before it was used. Picture: `the-repo-on-github.png`.

## Procedure 8, The relay

10. A SESSION ON YOUR OWN COMPUTER STOPS WHEN THE COMPUTER DOES. HAPPENED: 4 Dec, a power cut stopped a leg of Fly By Words half way. Nothing was lost, because nothing unfinished had been saved and the relay picks up from its notes: the same prompt was pasted again. A session in the cloud carries on regardless.
11. THE MODEL YOU ASKED FOR MAY NOT BE THE ONE THAT RAN. HAPPENED: this build's second leg was named for one model and ran on another. The prompt makes each leg say so in one line, so it is known and not a mystery later.
11a. TWO SESSIONS SAVING AT ONCE. What you see: a save is refused ("rejected", "fetch first"), or two notes turn up with the same number. Why: another session saved to the same place while this one was working. The fix: bring the other session's work in first, keep both, then save; and look at what numbers are taken right before naming anything. HAPPENED: 4 Dec on this build: a planning session and a session mending the thread saved within two minutes of each other; both were kept, and one journal entry was renumbered from 11 to 12. The relay avoids it by running one leg at a time.

## Procedure 3, Talk it through before anything is built

12. THE CHEAPEST TIME TO CHANGE YOUR MIND IS BEFORE THE BUILD. HAPPENED: this site's hosting changed from GitHub's free pages to a real server, and seven procedures became eight, in a few minutes of notes, because nothing had been built yet (`content/journal/006-a-real-server.md`).

## Procedure 2, Write the rules once

14. THE RULES FILE THAT GREW TOO LONG. What you see: sessions slower to start, and rules near the bottom followed less well. Why: every lesson became a line and the file only grew. The fix: keep the rules file to the rules and point to longer notes for the rest. HAPPENED: Fly By Words, where the plugin's own rules file was cut back to under about 40 KB, the long form moved to a folder of notes with a check that no line was lost (30 Nov 2026).

## Procedure 4, One small brief at a time

15. ONE NOTE, THREE BRIEFS. What you see: a session trying to do several things at once, none done well. The fix: when a note holds several changes, one brief each. HAPPENED: Fly By Words, Clive's note after trying a page on his phone became three briefs (210 to 212), built one after another.

## Procedure 6, Tests and switches

16. TESTS THAT COST MORE THAN THEY CATCH. What you see: sessions spending most of their time running long tests. The fix: the quick round every time; long tests once at the end of a batch, or when asked (it spends less power too). HAPPENED: Fly By Words, 30 Nov and 1 Dec 2026: the long browser tests were set to wait until Clive asks; and on his Windows computer the antivirus stopped the test server, so some long tests could not run there at all.
16a. THE PAGE NOBODY LOOKED AT. What you see: the front page right in every picture, and a page one link away opening half way down, its title out of reach. Why: a style for the thread's stations was found by the class `station`, and a station's own page carries that same word on its body, so it took the thread's one-screen height and centred itself out of view. Every leg's pictures were of the front page. The fix: find a style by a mark only that place has (here `[data-station]`), and once, at the end, open every page at every size. HAPPENED: this site, 4 Dec, from the change at the stop (about 17:00) until leg 8's walk. The same walk found the Notice's stamp running off its sheet on a 320-wide phone, and a long card on a phone that the Down arrow skipped past.
16b. LOOK AT IT AS A STRANGER. What you see: nothing, and that is the trouble. You are signed in, the site works for you, and every check passes. Why: each change was tried signed in, and a part that only a signed-in maker has was being reached for on every visitor's page. The fix: after every change, open the site once signed out (a private window), and keep a check that does the same. HAPPENED: 4 Dec 2026 on Fly By Words, while this site was being built on the other screen. A relay with its stops taken out ran six legs in a row, and for about ninety minutes the front page did not start for anyone who was not signed in. The run's last leg, a walk of the whole site, found it on its first page load, mended it, and added the check. THE LESSON INSIDE IT: going fast with no second pair of eyes is a trade, and this is what it costs. Keep the walk.

## Procedure 7, Decisions and ideas written down

17. THE OLD DECISION STILL FOLLOWED. What you see: a session doing what was said last week, not today. Why: the new decision went in as a new line and the old one still stood. The fix: say which line a new decision replaces, and mark the old one. HAPPENED: Fly By Words, 30 Nov 2026, the rule on when to run the long tests changed twice in a day; the new line names the one it replaces.

## The Forms: the set-up prompt, the words, the two ways (brief 9, 5 Dec)

1. THE BLANK ANSWERS. What you see: a sheet of questions comes back with lines left empty, and the session asks again or guesses without saying. The fix: one sentence in the prompt, "a blank means take the recommendation", and the guesses listed under "I decided for you". HAPPENED: Fly By Words, 5 Dec, three lines of a sheet.
2. ONE WORD, TWO MEANINGS. What you see: a plan that reads well and is built wrong. HAPPENED: Fly By Words, 5 Dec: "looks" meant the picture one deck plays and a whole saved screen, until there were three words (visuals, looks, sets). The fix: give one of the jobs a new word and write both down.
3. THE PAGE THAT STOPPED WHILE THE RELAY RAN ON. What you see: nothing. HAPPENED: Fly By Words, 4 Dec: a leg left a fault in the front page, the controls were gone for every visitor for about ninety minutes, and six more legs were built on top, because no check opened the page. The fix: a check that the page starts, before every save. It is the first thing a relay builds.
4. A BLOCK TO COPY WIDER THAN THE PHONE. What you see: a page that can be dragged sideways on a phone. Why: a block of text to copy does not wrap by default, so one long line makes the whole page as wide as the line. The fix: the block wraps inside its sheet. HAPPENED: this build, 5 Dec, the first two pages with a block to copy; found by measuring the page at 390 wide before the push.

## The Guide and the opening (brief 10, 5 Dec)

21. THE FIRST SCREEN THAT DID NOT FIT. HAPPENED here on 5 Dec: the new opening was written, the checks passed, and on a phone its way on sat below the bottom of the screen: a first screen that reads as a dead end. No check measures that. It was found only by taking a picture at 390 by 664 and looking. The fix: fewer words, and its three sheets side by side to swipe. A picture of the first screen, looked at, before every push that changes it.
22. A PROMISE CHANGED BY A FEATURE. HAPPENED here on 5 Dec: "behind a sign in ... and eventually a donations paywall" was asked for in one line, and three things the site promises in writing stood in its way (not a lock; never a wall; nothing stored). Said before anything was built, it became three stages and one was built. Read what the project has promised before planning a gate, a sign-in or a payment.

23. A RED RUN THAT WAS NOT A BROKEN SITE. HAPPENED here on 5 Dec, on brief 10's push: the site built and uploaded, and the last step, which reads every live page, went red. The host had answered six pages with 429, which means "too many at once": the site had grown to 64 pages and the check asked for them all in a burst. The pages were fine. The fix, in two goes (a short pause was not enough): the check now reads one page at a time, slowly, waits out a 429, and counts a page that is still busy as a note, not a failure; a missing page still fails. When a run is red, read which step failed before believing the site is down.

## And one that is not a snag

13. THE NAME YOU WANT MAY BE GONE. qriouscode.com was taken, and unused. Have a second name ready.
