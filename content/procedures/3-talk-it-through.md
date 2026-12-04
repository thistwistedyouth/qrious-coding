title: Talk it through before anything is built
order: 3
kind: procedure
summary: Procedure 3. Talk the idea through with an AI chat until there is a one-page plan in plain words, and only then build.

## The Office observes
Most of what goes wrong was decided wrongly before anything was built. The procedure: talk the idea through until there is a plan in plain words, and only then start building.

## Two roles
An ordinary Claude chat is the thinking partner: it asks questions, offers choices and writes the plan. Claude Code is the builder: it works in the repo. Keep them apart and the building sessions stay short.

## Step 1: say it in your own words
1. Open a new chat.
2. Say what you want, who it is for and why, as you would to a friend. Typos are fine.
3. Add: "Ask me questions one at a time before you suggest anything."
You should see: questions you had not thought of. Answer each in a word or a line.

## Step 2: ask for choices, not answers
1. When it suggests a way, type: "What are the other ways, and what does each cost?"
2. Choose one, and say why in a line.
You should see: two or three ways side by side, each with what it gives and what it costs.

## Step 3: a plan you can read
1. Type: "Write the plan as one page of plain words: who it helps, what it is, the parts, and the order to build them in, in small pieces."
2. Read it. Say what is not what you meant, until it is.
3. In your project on GitHub: Add file, Create new file, name it `docs/PLAN.md`, paste the plan, Commit changes.
You should see: the plan in your repo, where every session can read it, in words you could explain to someone else.

## Watch for: the cheapest time to change your mind
What you see: a better idea arriving half way through the build, and work thrown away. The fix: before building, ask the chat "What would make you change this plan?" and settle those first. HAPPENED on this site: in a few minutes of talking, the hosting changed from GitHub's free pages to [a real server](/journal/006-a-real-server/), and seven procedures became eight. Nothing had been built, so nothing was lost.
And one more from the same afternoon: the name wanted, qriouscode.com, was already taken. Have a second name ready before you fall in love with the first.
