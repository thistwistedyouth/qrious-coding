title: The keys stay with you
order: 5
kind: procedure
summary: Procedure 5. A saved change uploads itself to your server, and the login is entered by you alone, in a locked place no session can read.

## The Office observes
A site that uploads itself needs a login to the server. Pasted into a chat or written into a file, that login has left your hands. The procedure: you enter it once, in a locked place, and no session ever sees it.

## How it works
Each time a change is saved, GitHub follows a short list of instructions kept in your project, called a workflow: build the site, check it, upload it. The login for the upload sits in GitHub's locked settings. GitHub can use it. Nobody can read it back, not even you.

## Step 1: a login for this site alone
1. At your host, open the page for FTP accounts. FTP is the usual way of copying files to a server.
2. Make a login that reaches only this site's folder, with a long password your password manager makes.
3. Note the folder the login opens in.
![The host's FTP Accounts page: the login opens in public_html, with a note that the FTP lock expires in 37 minutes. The username is blurred.](20i-ftp-accounts.png "Clive's login for this site. The folder it opens in is on its own line.")
You should see: the new login listed, with its folder beside it.

## Step 2: let a session write the workflow
1. Type: "Write the workflow that builds, checks and uploads the site by FTP with TLS on every save to main. Use four locked settings: FTP_SERVER, FTP_USERNAME, FTP_PASSWORD, FTP_FOLDER. Never ask me for their values."
2. Read its report.
You should see: a new file in `.github/workflows/`, and the four names in the report with no values, and where to enter them.

## Step 3: enter the keys yourself
1. On your project's page: Settings, then Secrets and variables, then Actions.
2. Press New repository secret.
3. Name: `FTP_SERVER`, exactly. Secret: your server's address. Press Add secret.
4. The same for `FTP_USERNAME`, `FTP_PASSWORD` and `FTP_FOLDER`. If the login already opens in the web folder, the folder is `./`.
![GitHub's New secret form with the name FTP_SERVER. In the box, an instruction stands in place of the real value.](github-new-secret-server.png "The form, with no real value in it.")
You should see: four names in the list, and no values.

## Step 4: save, and look
1. Save any small change to main.
2. Open the Actions tab on your project's page.
3. When the run shows a green tick, open your site in a private window.
You should see: the change on your live site. If the tick is green and the site is the same, read the Watch for cards.

## Step 5: the padlock
1. At your host, find the free certificate (often called SSL, or Let's Encrypt) and switch it on.
2. Switch on Force HTTPS.
![The host's certificate page: the free certificate active and Force HTTPS on.](20i-padlock.png)
You should see: a padlock beside your site's address.

## Watch for: the folder inside a folder
What you see: the upload goes green, and the site does not change. Why: the login already opens inside the web folder, and the upload was told to go into that folder by name, so it made a second one inside the first. The fix: set `FTP_FOLDER` to `./`, which means "right here".
![The site shown as plain unstyled text, one folder too deep.](the-site-in-the-wrong-folder.png "This site's first whole upload, one folder down, with none of its styling.")
HAPPENED on this site, even after it had been seen coming. Afterwards, delete the stray folder at the host: it is a second copy of the site that anyone can open.

## Watch for: typed is not saved
What you see: you filled the form in, and the run behaves as if you had not. Why: an entry is kept only when the green button under it is pressed. The fix: open the list and COUNT THE NAMES.
![GitHub's list of locked entries with three names where four were meant.](github-secrets-three-names.png "Three names. The fourth had been typed and not saved.")
HAPPENED on this site. And three more from the same afternoon: the names must be exact, capitals and underscores; the username may look like an email address, so paste all of it; the server's address goes in bare, with no `ftp://` in front. You can never read a value back: if unsure, replace it.

## Watch for: the lock that comes back
What you see: uploads work today and fail tomorrow, and nothing was changed. Why: some hosts lock FTP again after an hour or a day; this site's host showed "FTP Lock expires in 37 minutes". The fix: set the login to stay unlocked, and because it now stays open, give it a strong password and only this site's folder. HAPPENED: caught on this site from Clive's screenshot.
And the very first upload into an empty folder may stop at the first folder with "ECONNRESET". The uploader looked for its own list from last time and found none. The fix: put an empty list there first, and try twice before calling it failed. HAPPENED here, and was mended in minutes, because it had happened on Fly By Words and been written down.

## Watch for: a green tick is not proof
What you see: everything green, and an old or broken site. Why: an upload can succeed into the wrong place, and your browser may keep the old styles from your last visit. The fix: open the site and look, in a private window. HAPPENED on Fly By Words (the first two uploads went to a stray folder) and on this site (new page, old styles). This site's build now gives its styles a new number on every save, so a browser fetches them fresh.
Never type a password into a chat. A session tells you where to type it, and you type it there.
