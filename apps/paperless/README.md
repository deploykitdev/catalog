Paperless-ngx turns the letters, bills and receipts in your drawer into an archive you can search. You add a scan or a photo, it reads the text, and from then on you find the document by any word in it.

## What it does

- Reads the text in scanned PDFs and photos, and keeps your original file next to a searchable PDF.
- Files documents by tag, sender, type and date, and learns from the ones you have already sorted.
- Applies your own rules to new documents, such as a tag for every letter from your electricity company.
- Collects attachments from a mailbox you connect.
- Gives each person an account, and lets you share documents between them or by link.

## Good to know

- Add documents on the website, with one of the phone apps made for Paperless, by email, or through the API. The folder on the server that Paperless can also watch is turned off, because you can't reach it here. A scanner that only saves to a network folder can't deliver to it directly, but one that sends email can.
- Your username is `admin`, and its password is made for you. Change it in your profile if you like: the new one stays. Nobody can sign up, so you add other people yourself.
- Paperless reads English, French, German, Italian and Spanish out of the box. Other languages are downloaded each time the app is deployed. If you chose one of those and the download fails, Paperless only starts once it works.
- To read several languages, install them with "Other languages to install", then write them in Paperless under Configuration, as in `eng+pol`.
- Don't deploy or change settings while Paperless reads a long document. That document can get lost, and you have to add it again. Those waiting behind it are kept, but can take an hour to continue.
- Word and Excel files aren't accepted, and Paperless can save an email's attachments but not the message itself. Both need two more services, which would double the memory. Save such files as PDF first.
- Reading a page takes a few seconds, and Paperless reads two at a time, so a thick document takes minutes.
- It works without an SMTP server, but then it can't send documents by email, and nobody can reset a forgotten password.
- Documents are stored on your server without encryption, and the makers of Paperless give no guarantee about its security. Anyone in control of the server can read them.
- Paperless doesn't look for new versions by itself, but it gets its release notes from GitHub when you open them. The AI features stay off until you connect a service, which then receives your documents' text.
