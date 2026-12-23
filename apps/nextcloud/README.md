Nextcloud keeps your files on your own server and syncs them to your computers and phones.

## What it does

- Syncs folders through its apps for Windows, macOS, Linux, Android and iOS, and through any WebDAV client.
- Shares files and folders with other accounts, or with anyone by a link, which can have a password and an end date.
- Keeps older versions of a file, and deleted files, for a while.
- Adds calendars, contacts, notes and much more from its app store.

## Good to know

- An admin account is made for you, and its password is shown after the install. Nobody can register on their own: you add people under Accounts.
- Calendar and Contacts aren't there at first. Add them under Apps.
- Editing office documents together and larger video calls need another server, which isn't part of this entry.
- Nextcloud works without email, but then it can't send notifications, invitations or password resets.
- Files can be as large as your disk allows. A proxy in front of your server can have a limit of its own.
- Nextcloud can't skip a major version when it updates, so go through each one. The site is offline while an update runs, and apps from the app store that don't support the new version are turned off.
- Everything but the database is in one volume: your files, the apps you add, the settings and Nextcloud's own code. Back it up together with the database.
- A new install lists a few warnings under Administration settings, Overview, such as a missing database index and no default phone region. They are Nextcloud's advice, and everything works without following it.
- Checking for new Nextcloud versions is turned off, since that also tells its makers about your server. Nextcloud still asks its app store for apps, and checks new passwords against a list of leaked ones without sending the password.
- This entry uses the image that volunteers maintain, not Nextcloud's own All-in-One, which needs control over Docker on your server.
