title: Flick to the next
date: 2026-12-04
time: 16:49
kind: change

At the one stop, Clive travelled the thread on his own screen and said what to change: "I think the steps could be swipable and a bit more nicely styled and easy to flick down to the next step fully visable but looking good."

## What it was
Each station on the thread was a small line with an Open button. Its cards stayed hidden until you tapped, and then they opened in the middle of the list, half on the screen and half off.

## What it is now
Each station is one screen of its own, with its cards already showing. Flick down and the page settles on the next station, whole, with nothing cut off. Swipe sideways through its cards: each is a numbered sheet, the edge of the next one peeks in, and small dots under them show where you are. At the foot, in the thread's colour, the name of the next station and an arrow down.

## How
No new tools. The browser already knows how to settle a scroll on chosen points, called scroll snap. The same trick that makes the cards swipe sideways now makes the stations stop one at a time going down. It works with scripts switched off.

## Then, on the live site
The upload went green and the live page was new, but it looked broken: the browser had kept the old styles from the last visit and laid them over the new page. Now every save gives the styles a new number in their address, so a browser always fetches the new ones. It went into the watch-for list the same minute.

## What it taught
Saying what you want in your own words, typos and all, is the whole method. The plan said "cards that swipe sideways". Clive's thumb on a real phone said the rest.

## The change on GitHub
[Stations you flick through, on GitHub](https://github.com/thistwistedyouth/qrious-coding/commit/703e58d4a7cba51bc74003685864a4de7e0de5b1)
