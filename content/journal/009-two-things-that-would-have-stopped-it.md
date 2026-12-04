title: Two things that would have stopped it
date: 2026-12-04
time: 15:41
kind: snag
exhibit: 20i-ftp-accounts.png
exhibit-alt: The host's FTP Accounts page. The login opens in the folder public_html, and a note reads FTP Lock expires in 37 minutes. The username is blurred.
exhibit-caption: The picture that caught both. The username is blurred on purpose.

While the second leg was building the thread, Clive made the upload login at his host and sent screenshots of each step, so the site could use them. One of them showed two things nobody had asked about.

## The folder
The login already opened inside the folder the site is served from. The upload was set to go to that folder by name, so it would have made a second one inside the first. The run would have gone green and the site would have shown nothing. The fix was one entry: a full stop and a forward slash, meaning "right here".

## The lock
Beside the login, in small grey letters: "FTP Lock expires in 37 minutes." The first upload would have worked. The one after would have failed, with nothing changed. Clive set it to stay unlocked.

## What it became
Clive: "flag these as gotchas.. or to watch fors". So every procedure on this site ends with a card called Watch for, and only things that really happened go on it.

## The change on GitHub
[The watch-for list and the first pictures, on GitHub](https://github.com/thistwistedyouth/qrious-coding/commit/caede5d3b1355c09034541bd55efc685c9869803)
