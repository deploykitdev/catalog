Homarr is a start page for your family or team: one place that links to your apps and shows whether they are up.

## What it does

- Arrange links and widgets on boards by dragging them, with a separate layout for phones.
- See next to each link whether the app answers.
- Show live data from apps you connect, such as Uptime Kuma, Nextcloud, Immich or Home Assistant.
- Add the weather, a calendar, notes, bookmarks and RSS feeds.
- Keep a board private, share it with some accounts, or make it public.

## Good to know

- You add each app yourself. Homarr can list and control Docker containers, but not here, because that gives it control of the whole server. The page for it is gone, but some leftovers still show: a "Docker stats" widget that only gives an error, and a "Docker container" field to leave empty.
- Nobody can register. You create accounts or send invitation links under Users. Homarr doesn't limit wrong passwords, so choose long ones.
- It sends no email. An admin can set a new password for someone who forgot theirs.
- A public board shows everyone what is in its widgets, including data from connected apps.
- Only admins can add links and connect apps, unless you give a group that right. Whoever can do either can make your server send requests to private addresses it can reach. So can anyone who can edit a board, but only to read RSS feeds.
- Logins of connected apps are stored encrypted, with a key made for you. If that key changes, your boards and accounts stay, but you have to enter those logins again. The backup you can download in Homarr contains the key, so keep it safe.
- Setup offers to share usage reports with Homarr's makers, and has that switched on. Nothing is sent before you choose.
- The AI assistant is on until you turn it off during setup or under Assistant. What people ask it goes to homarr.dev, or to another AI provider you choose.
- Icons load from a public service, jsDelivr, straight into the visitor's browser.
- Everything is in one volume, with an SQLite database.
