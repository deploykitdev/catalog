ntfy (say "notify") sends notifications to your phone or browser from anything that can make a web request. A backup script needs one line of `curl` for it.

## What it does

- Delivers a message to everyone who subscribed to its topic, in the web app or the apps for Android and iPhone.
- Takes titles, priorities, tags, buttons and files, and can send a message later.
- Gives each script its own access token, which you can take back without changing your password.
- Passes messages on by email, once you fill in an SMTP server.

## Good to know

- It is private from the start. Nobody can register, and strangers can neither read nor send. Your admin account is made for you, with a generated password.
- A file you send is the exception: whoever has its link can download it without logging in. The link is random and stops working after 12 hours.
- iPhones only get messages in time through ntfy.sh, the server of ntfy's makers. If you turn that on, your server sends it each message's ID and a hash of the topic's address, never the text, and the phone fetches the message from you. Whoever guesses your address and a topic can see there when messages come in, so give topics names that are hard to guess.
- Android phones keep a connection to your server and need none of this.
- The web app can show notifications while its page is closed: turn on background notifications in its settings. These go through your browser maker's servers, encrypted.
- Messages and files are kept for 12 hours, for devices that were offline. A file can have 15 MB, and all files together 1 GB. Backups leave them out, and include accounts, tokens and access rules.
- An admin can open a topic to everyone under "Reserved topics" in the settings. The web app has no page for giving other people an account ("Manage users" there only keeps logins in your browser): do that with ntfy's API, or with `ntfy user add` and `ntfy access` in its container.
- Messages can only be emailed to addresses that a user has confirmed under Account.
