Audiobookshelf keeps your own audiobooks and podcasts on your server, and you listen in the browser or in an app on your phone. It remembers where you stopped, on every device.

## What it does

- Takes your books in the browser: MP3, M4B, FLAC and other audio files, and ebooks such as EPUB and PDF.
- Plays them with chapters, bookmarks, a sleep timer and faster or slower speech.
- Follows podcasts by their feed, and can download new episodes by itself.
- Gives each person their own account and their own place in every book.
- Finds covers, descriptions and chapters at Google Books, Audible, iTunes and others when you ask it to.

## Good to know

- It doesn't sell or lend books. You need the audio files, without copy protection.
- The first account, `root`, is made for you with its password. Nobody can register: you add other people in the settings, under Users.
- Two libraries are ready, Audiobooks and Podcasts. You can rename or delete them. If you make another, give it a folder inside `/audiobooks` or `/podcasts`: files in any other folder are lost with the next deploy.
- To upload a book of several files, use "Choose a folder". Loose audio files each become a book of their own.
- One upload sends the whole book at once. A service in front of your server that limits uploads, as Cloudflare's free plan does at 100 MB, stops it.
- Uploading needs about twice the book's size in free space for a moment.
- This is version 2.39.0, and the site will tell you that version 3 is out. This catalog waits with that one, because its upload page needs as much free memory on the server as the book is large, and leaves the cover behind.
- One known bug in this version lets a stranger restart the server with a single request. It is back after a few seconds and nothing is lost, but playing and uploading stop. Version 3 fixes it.
- The Android app is a beta on Google Play. The iPhone app is a beta too, and it has no free places at the moment.
- It works without email. You can add a mail server in the settings, to send ebooks to an e-reader.
- After 40 wrong passwords in 10 minutes, nobody can log in until the 10 minutes are over. Whoever is logged in stays so.
- It sends no usage reports. Your browser asks GitHub for new versions, and searching for a book or podcast asks the service you choose.
- Its own backups, in the settings, hold accounts, details and covers, but no audio.
