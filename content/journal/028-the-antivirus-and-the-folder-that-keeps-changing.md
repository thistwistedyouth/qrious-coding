title: The antivirus and the folder that keeps changing
date: 2026-12-05
time: 14:50
kind: snag

A warning that came back every time it was told to go away.

## What he asked
"for claude code how do I set up avg so it does not block it for stuff like ipsrv generic?"

Then, with a picture of the warning: "I add this as exception and it keeps popping up". And: "can you add this to qriouscode".

## What was happening
Clive was building Fly By Words on his Windows computer. Each time a session ran the project's own small test server, his antivirus (AVG) put up a red box: "Threat blocked", with the name IDP.Generic. That name is not a virus. It is the antivirus saying "this behaves like something I do not trust": a program starting up a file it has never seen before.

He pressed "Create exception" each time. The box came back.

## Why it came back
The details under the box gave it away. The file was inside the session's own working folder, and every session gets a new working folder with a made-up name. The exception he made covered one file in one folder. The next session worked in a different folder, so to the antivirus it was a stranger again.

## The mend
One exception for the folder that holds all the sessions' folders, and only for the part of the antivirus that raised the alarm (the box names it: "Detected by Behavior Shield"). The exact steps are a new Watch for card on [Tests and switches](/procedures/6-tests-and-switches/).

## What it taught
Read the details before pressing the button. The path in the small print said more than the headline did.

## The change on GitHub
[The change on GitHub](https://github.com/thistwistedyouth/qrious-coding/commits/main/content/procedures/6-tests-and-switches.md)
