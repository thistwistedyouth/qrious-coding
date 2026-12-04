# The relay

[This goes in docs/RELAY.md once the plan is written and cut into pieces (procedure 8). Until then it waits in docs/ as it is.]

## How a leg runs
1. Read CLAUDE.md, STATUS.md, DECISIONS.md, docs/PLAN.md and this file. THE FIRST LEG BELOW NOT MARKED DONE IS YOURS.
2. I am not answering. Where a choice is needed, take the one easiest to undo and write it under "I decided for you".
3. Write the leg as a brief in docs/steps/, starting with WHO DOES THIS HELP?, then build it.
4. Run the checks once. [Name them here once there are some: procedure 6.]
5. Save the change. [How a change goes live: procedure 5.] Then open the live site once and look.
6. Mark the leg DONE below with the date and one line. Bring STATUS.md up to date.
7. Start the next leg yourself, with the model its line names and the prompt below, unless this leg is a stop.
8. Stop the relay only for: a step that cannot be undone; anything private about to be saved; the checks still failing after two mends; no way to start the next.
9. Begin the report (docs/REPORT.md) with one line: "Leg N DONE. Next: leg M, started" or "Next not started, because [why]".

## The legs
1. [Name] ([model]). [One line: what it builds.]
2. [Name] ([model]). [One line.] THEN A STOP: I look before it goes on.
3. [Name] ([model]). [One line.] THE END.

## The prompt (the same for every leg)

    [Project name] (repo [owner/name]). Read CLAUDE.md, STATUS.md, DECISIONS.md, docs/PLAN.md and docs/RELAY.md. The first leg in docs/RELAY.md not marked DONE is yours: do it as "How a leg runs" says, then start the next leg yourself with this same prompt, unless your leg is a stop. Begin your report with the relay's one line.
