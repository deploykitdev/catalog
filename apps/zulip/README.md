Zulip is a chat for teams. Every message in a channel belongs to a topic, so several conversations can go on at once and you can catch up on each one later.

## What it does

- Channels, topics, direct messages and group chats.
- Search across everything you can see.
- Files, images, polls, code blocks and formulas in messages.
- Guests, groups and permissions for each channel.
- Apps for computers and phones, and bots that post from other services.

## Good to know

- **Set up email.** Everyone who joins confirms their address with a link sent by email. Without an SMTP server you can log in and write, but nobody else can join, and nobody can reset a password.
- Zulip makes your account with a generated password when it is installed, and you own the organization. Nobody can join without an invitation.
- Zulip asks for a server with 2 GB of memory and 2 GB of swap, and for 4 GB once 25 people use it every day.
- **Phones get no notifications.** They go through a service of Zulip's makers, and signing up for it takes a command on the server, which deploykit doesn't run. The phone apps work otherwise. Computers and browsers show notifications as usual.
- Most email comes from the sender you choose, but a few, such as the welcome, come from the owner's address. If your mail provider refuses that address, those don't arrive.
- Files are kept on your server, up to 100 MB each.
- Search finds English word forms with the rules built into Postgres, which know fewer of them than Zulip's own.
- Nothing is left out of the version you host. Zulip's paid plans add support, and phone notifications for larger businesses.
