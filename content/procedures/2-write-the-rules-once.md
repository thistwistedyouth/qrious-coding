title: Write the rules once
order: 2
kind: procedure
summary: Procedure 2. One file of rules that every AI session reads before it does anything, starting with the question: who does this help?

## The Office observes
Every new AI session starts knowing nothing about you or your project. Told the same things each time, it is told them a little differently each time. The procedure: write the rules once, in one file, and every session reads it first.

## The rules file
Claude Code reads a file called CLAUDE.md at the top of your project at the start of every session, by itself. Whatever is in it, every session knows. You never paste it again.

## Step 1: begin with the question
1. On your project's page on GitHub, press Add file, then Create new file.
2. Name it `CLAUDE.md`: capitals, then a full stop and md.
3. On the first line write WHO DOES THIS HELP? and under it, in a sentence, who your project is for and how it helps them.
You should see: a file with one question and your answer. Every session will read that before anything else.

## Step 2: what it is, and the rules
Under the question, in plain words:
1. What the project is, in two lines.
2. The rules with no exceptions. For example: never put a password in a file; I am not a coder, so explain every step plainly; ask me before anything that cannot be undone.
3. How a change reaches the live site, and what must pass first.
4. How every session ends: a short report, the same shape each time (procedure 4).
5. Press Commit changes.
You should see: the file on your project's page, short enough to read in two minutes.

## Step 3: let a session say it back
1. Start a new session on the project.
2. Type: "What are the rules of this project, in five lines?"
You should see: your own rules, said back to you, without you pasting them. If one is missing or wrong, the file is not clear yet: say what to change and let the session mend it.

## Let it grow, a line at a time
When a session gets the same thing wrong twice, a rule is missing: add one line. The blank rules file is in [the Forms](/forms/1-the-kit/), further along the thread, and [this site's own rules file](https://github.com/thistwistedyouth/qrious-coding/blob/main/CLAUDE.md) is public for anyone to read.

## Watch for: the rules file that grew too long
What you see: sessions slower to start, and the rules near the bottom followed less well. Why: every lesson became a line, and the file only ever grew. HAPPENED on Fly By Words: the plugin's own rules file was cut back to under about 40 KB, with the long version moved into a folder of notes and a check that no line was lost on the way. The fix: keep the rules file to the rules, and point from it to longer notes for the rest.
