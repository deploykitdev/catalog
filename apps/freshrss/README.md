FreshRSS collects new articles from the sites and blogs you follow, and shows them in one place to read, star and search.

## What it does

- Subscribes to RSS, Atom and JSON feeds, sorts them into categories, and checks each one about every hour.
- Keeps what you read and starred in step between the website and phone apps that support FreshRSS or the Google Reader API.
- Imports and exports your subscriptions as an OPML file, so you can bring them from another feed reader.
- Gives other people an account with feeds of their own.

## Good to know

- Your account is made for you, with the username `admin` and a generated password. Nobody can register: you make other accounts under Manage users.
- Phone apps don't use your login password but a second one, the API password. Yours is made for you. Everyone else sets theirs in their profile.
- You can change both passwords in your profile. The ones shown here then no longer work.
- It sends no email. If somebody forgets their password, you give them a new one under Manage users.
- Wrong passwords aren't limited, so choose long ones for the other accounts.
- Old articles are deleted, read or not. A feed keeps at least its newest 50, and at most about 200 from the last three months. What you star or label stays. You can change this under Archiving.
- Feeds on a private address, such as `192.168.1.5`, are refused. You can allow a single one under System configuration.
- If the site has a public address, feeds that support WebSub send it new articles right away.
- Extensions have their own volume, but there is no button to install one: you copy its folder into that volume.
- Everything else is in one volume, with an SQLite database for each account.
