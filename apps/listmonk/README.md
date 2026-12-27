listmonk keeps your mailing lists and sends newsletters to them, through a mail server you choose.

## What it does

- Lists people join through a sign-up page or your own form, with or without confirming by email, or that you import from a CSV file.
- Newsletters written in a visual editor, rich text, Markdown or HTML, sent now or on a date you pick.
- An unsubscribe link in every newsletter, and a page where readers change what they receive.
- Counts of views and link clicks, and an optional public archive of past newsletters.
- An API, also for one-off messages such as receipts.

## Good to know

- **It sends nothing until you connect a mail server,** on the SMTP tab of its settings. It starts with a made-up one as an example.
- **Sending to many people depends on that server.** Use a service meant for bulk email, or one your provider lets you send that much from, and set up SPF, DKIM and DMARC for your domain, or newsletters land in spam. listmonk sends up to a hundred messages a second, so lower that on the Performance tab to what your server allows.
- To stop writing to addresses that no longer work, turn on bounces in the settings. listmonk reads them from a POP3 mailbox, or gets them from services such as Amazon SES, Postmark and SendGrid.
- **Don't pause a newsletter that is being sent, and don't update or restart listmonk until it is done.** When this version carries on, it can skip hundreds of people without telling you.
- Ghost also sends newsletters, but as part of a website, with members, paid subscriptions and Mailgun for sending. listmonk has no website or payments: it is only the lists and the sending, with as many lists as you like and any mail server.
- The links in emails use this app's domain. Change them by changing the domain, since the address in listmonk's own settings is set again on every deploy.
- Anyone can sign up on the page at `/subscription/form`, but only for lists you make public. You can turn on a CAPTCHA, or turn the page off, in the settings.
- It comes with two sample lists, two sample subscribers and a sample newsletter. Delete them before you send anything.
- The admin's account is made for you, so no visitor can claim it. To be able to reset your password by email, put your own address in your profile.
- Give accounts only to people you trust. Several fixes to what limited accounts can do are only in the coming version 7.
- Once a day it asks listmonk.app whether there is a new version. You can turn that off in the settings.
