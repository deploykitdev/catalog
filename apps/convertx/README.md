ConvertX changes files from one format to another in your browser, with the converters running on your own server.

## What it does

- Converts images, video, audio, documents, e-books and 3D models, one at a time or many at once.
- Uses well-known free tools for it, such as FFmpeg, ImageMagick, LibreOffice, Calibre and Pandoc.
- Lists your past conversions, so you can download the results again until they are deleted.

## Good to know

- Give accounts only to people you trust. The converters aren't kept apart from the rest of ConvertX, so somebody with an account can upload a file made to read everybody's files, or to open pages on your server's network. The project knows about this and is working on it.
- For the same reason, don't convert files from people you don't trust. The result can contain things from your server, so look at it before you send it back.
- Your account is made for you, with a password only you see. Nobody can register until you allow it, and while you do, anyone who can open the site can.
- Nobody can reset a forgotten password, since ConvertX doesn't send email.
- Everyone has to log in again after a restart or an update.
- Files and their place in the history are deleted after one to two days, or the time you choose. Accounts stay, and so do the names of the files, in the database.
- One large conversion can use all of the server's processor, memory or disk. You can only limit how many files of a batch are converted at once.
- BentoPDF edits PDFs inside your browser. ConvertX changes files of many kinds into other formats, on the server.
- Everything is in one volume, with an SQLite database.
