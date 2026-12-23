DocuSeal turns your PDFs into forms that people fill in and sign in their browser, and keeps the signed copies on your own server.

## What it does

- Fields for signatures, dates, text, checkboxes, files and more, which you place on a PDF.
- One or several people to sign each document. They need no account.
- Signs the finished PDF with a certificate of its own, and checks whether a signed PDF was changed.
- Several users, an API and webhooks.

## Good to know

- It works without email: you copy each signing link and send it yourself, and password resets don't reach anyone. To have DocuSeal send the links and the signed copies, answer the email questions, or set it up later in its settings.
- DocuSeal makes its certificate when you create the first account. Other PDF readers will say they don't know who signed, since no public authority stands behind it. You can upload a certificate of your own in the settings.
- This is the free edition. Your own logo, roles other than admin, reminders, text messages, single sign-on, conditional fields, sending in bulk from a spreadsheet, making templates through the API and embedding forms in your own site are part of DocuSeal Pro, which is paid.
- After you create the account, DocuSeal offers its newsletter. You can skip it.
- Over HTTPS, DocuSeal tells browsers to use only HTTPS for its domain and every subdomain below it, for two years. Give it a subdomain such as `sign.example.com`, not your main domain.
