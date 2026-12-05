title: Tests and switches
order: 6
kind: procedure
summary: Procedure 6. A quick round of checks runs before every upload, and new parts are built behind a switch, so a mistake cannot take the site down.

## The Office observes
A mistake that breaks the site is found by a visitor, unless something finds it first. The procedure: a quick round of checks before every upload, and every new part built behind a switch.

## The quick round
A small set of checks, run by a session before every save: the site builds, every link lands, nothing looks like a password. If one fails, nothing uploads. This site's quick round has its own rules in it too, such as no em dashes.

## Step 1: ask for it
1. Type: "Write a quick round of checks for this project that runs in under a minute, and make the upload wait until it passes."
2. Add one line to your rules file: "Run the quick round before every save to main."
You should see: a file of checks in your project, and in each report a line such as "The quick round passed: 40 checks."

## Step 2: watch it catch something
1. Type: "Break one link, run the quick round so I can see it fail, then mend the link and run it again. Do not save the broken one."
You should see: FAIL, with the reason in plain words, then a pass. Now you know it is watching.

## Step 3: a switch for each new part
1. When a new part is bigger than a page, ask for it to be built behind a switch: a setting that turns it on or off without changing any code.
2. Switch it on and try it. If it misbehaves, switch it off.
You should see: the new part come and go, and the rest of the site the same either way. On Fly By Words every new part of the front page is built behind a switch like this.

## Checks first
On this site the checks for each leg of the build were written before that leg began. Every session knew from its first minute what finished looks like.

## Watch for: tests that cost more than they catch
What you see: sessions spending most of their time running long tests, and every change slow. HAPPENED on Fly By Words: long tests in a browser ran after every change, until Clive asked for them to wait until he asks; the quick round still guards every upload. And on his Windows computer the antivirus stopped the test server, so some long tests could not run there at all. The fix: the quick round every time; long tests once, at the end of a batch, or when you ask. That spends less power too.

## Watch for: the antivirus that blocks your own test
What you see: on your own computer, a red box from your antivirus each time a session runs a test: "Threat blocked", with a name such as IDP.Generic. You press "Create exception" and it comes back. Why: that name is not a virus, it means "this behaves like something I do not trust". And each session works in a new folder with a made-up name, so an exception for one file in one folder does not cover the next session. HAPPENED on Fly By Words, 5 December, on Clive's Windows computer with AVG: the project's own test server was blocked again and again. The fix, in AVG (other antivirus programs have the same idea under other names):
1. On the red box, open "See details". Read the file path, and the line "Detected by".
2. Check the file is yours: it sits inside your project, and a session of yours wrote it. If you do not know the file, stop here and let the antivirus keep it.
3. Open AVG, then Menu, Settings, General, Exceptions, and choose "Add advanced exception".
4. Type the folder that holds all your sessions' folders, ending in a star, which means "everything inside". On Clive's computer: `C:\Users\YOURNAME\claude-sessions\*`
5. Tick only the part named on the box (here, Behavior Shield), and save.
You should see: the next test run with no red box. Do not switch the antivirus off, and do not make an exception for a whole program such as PHP or PowerShell: real trouble uses those too. Or run the session in the cloud, where your computer's antivirus is not involved.

## Watch for: the page nobody looked at
What you see: the front page looks right in every picture, and a page one link away opens half way down, its title out of reach. Why: a style written for one place matched another that shared its name, and the pictures were only ever taken of the front page. HAPPENED on this site: for about an hour on 4 December every station's own page opened part way down, the one a pasted link leads to, until the last leg walked every page at four sizes. The fix: once, at the end, ask a session to open every page, not only the first, and say what it saw.
