Fider gives your customers one place to suggest ideas and vote on them, so you can see what they want most and tell them what you decided.

## What it does

- People post ideas, vote, comment and attach images. Similar ideas come up while someone types, so there are fewer duplicates.
- You answer each idea with a status, such as planned, started or completed, and Fider tells the people who follow it.
- A public roadmap shows what is planned and what is done.
- Tags, private boards, an approval queue for new posts, webhooks and an API are all included. Nothing is held back for the hosted version that Fider's makers sell.

## Good to know

- **Fider is of no use until people can sign in.** It has no passwords: it emails a code or a link, so have an SMTP server ready. It starts without one, on an example server that doesn't exist, and then nobody can sign in, not even you.
- Without an SMTP server, you can use a sign-in client from GitHub or Google instead. You and your customers then need an account there, and Fider can't send notifications or invitations.
- Whoever fills in the first page becomes the administrator, so do it as soon as Fider runs. If you mistype your email address there, you have to install Fider again.
- Anyone can read your board, and anyone with an email address can join it. Under Privacy, you can make it private or close sign-ups.
- Fider asks search engines not to list your board, and has no setting to change that.
- Uploaded images are kept in the database, with everything else.
- Until you upload your own logo, the sign-in window and emails load Fider's from its makers' server. Fider also looks up members' pictures at Gravatar, by a hash of their email address.
