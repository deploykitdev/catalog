BentoPDF is a website with more than 100 PDF tools. The work happens in the browser, so your files aren't uploaded, not even to your own server.

## What it does

- Merges, splits, compresses, rotates and reorders PDFs.
- Edits text, fills in forms, and adds signatures, notes and page numbers.
- Converts Word, Excel, PowerPoint and image files to PDF, and PDFs to Word, text or images.
- Adds or removes a password, and reads text from scans.

## Good to know

- There are no accounts. Anyone who has the address can use it, but nobody can see another person's files. Search engines are asked not to list it.
- Some tools download a component from the public service jsDelivr when you use them, among them merging, reading text from scans, and converting PDFs to Word, text or PDF/A. jsDelivr then sees the visitor's IP address and your site's address, but isn't sent the file. You do trust it to serve the right code, since that code opens the file. These tools don't work on a network that blocks jsDelivr.
- Reading text from scans and editing text also download fonts from another public service, githack.com.
- Only a build of your own can keep those downloads on your server. Splitting, compressing, passwords and Word to PDF work without them.
- Converting Word, Excel and PowerPoint files needs HTTPS and a browser such as Chrome. It doesn't work in Safari.
- The timestamp tool doesn't work here, and signing with a certificate can fail if its issuer's certificates have to be fetched. Both need an extra server that isn't included.
- Nothing is saved on the server. Download your result before you close the page.
