NodeBB is a forum for a community, a product or a club. New replies appear while people read, and members can message each other.

## What it does

- Topics in categories, with replies, votes, tags, search and image uploads.
- Private and group chats between members.
- Moderation with flags, bans, and a queue where new members' posts wait for approval.
- Themes and plugins that you install from the admin pages.
- Categories that people can follow from Mastodon and other sites on the fediverse.

## Good to know

- You are the first admin, with a password made for you. Others who register become ordinary members.
- Anyone can read the forum and register. A new member's posts wait for you to approve them until someone has voted one up. The admin pages can also make registration invite-only or need your approval, and have a spam filter plugin that is switched off.
- Email is set up on the admin pages, under Settings and then Email. Without it people can still register, log in and post. But their addresses stay unconfirmed, there are no notifications by email, and only an admin can give someone a new password.
- Someone who types a wrong password too often is locked out for an hour, and so is the account they tried.
- NodeBB rebuilds its pages at every start, so the forum is away for a moment after a restart or an update. This takes about 20 seconds on a small server.
- Plugins you install are kept, also after an update. An update downloads packages from npm, so the server needs to reach it.
- If you restore only a backup of the database, the forum starts with everything in it, but you have to install your plugins again. Uploaded files are in a backup of their own.
- Following from other sites is switched on. You can turn it off on the admin pages, under Federation.
- NodeBB tells browsers to use only HTTPS for its domain and everything below it. Give it a subdomain if other sites of yours still need plain HTTP.
- Reports about the plugins you use are turned off. The admin pages still ask GitHub for new versions, giving the forum's title, and NodeBB's site for its list of plugins.
- Nothing is held back for a paid edition. NodeBB's makers sell hosting.
