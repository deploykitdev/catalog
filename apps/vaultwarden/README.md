Vaultwarden keeps your passwords on your own server, and you use them through the Bitwarden apps and browser extensions. It is an independent project, not made by Bitwarden.

## What it does

- Stores passwords, passkeys, notes, cards and file attachments, encrypted on your device before they are sent.
- Comes with a web vault, and syncs with Bitwarden's apps for phones, computers and browsers.
- Shares passwords with family or a team through organizations.
- Sends text and files to other people with a link that expires.

## Good to know

- Nobody can register without an invitation. You invite people, yourself first, on the admin page at `/admin`, whose password is made for you. Owners of an organization can invite people too.
- It works without email, but then people get no message: tell them to create their account with the address you invited. Do it soon, since anyone who knows that address could use the invitation.
- Nobody can recover a forgotten master password, not even you on the admin page.
- The web vault only works over HTTPS. Without it you can't log in or create an account there, not even on `localhost`.
- Once you save the settings on the admin page, they are kept with the data and win over the ones given here, the site's address and email settings included. From then on, change them on the admin page.
- The admin page warns that its password isn't hashed. It is long and random, and you can replace it with a hash in the settings there.
- Phones don't get changes pushed to them. The apps show them after their next sync.
- Everything is in one volume, with an SQLite database.
