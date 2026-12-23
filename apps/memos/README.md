Memos is for quick notes. You write one like a message, and it joins a private timeline that you can search and look back through.

## What it does

- Notes have Markdown, `#tags`, checklists, images and other files.
- Find them by text, by tag, on a calendar or on a map.
- Keep a note to yourself, show it to everyone with an account, or share it by link.
- Write together with others in shared Spaces.
- Scripts and AI tools can read and write notes through its API, with an access token you make.

## Good to know

- An account named `admin` is made for you, with a generated password. Memos can't reset a forgotten password by email, so keep yours safe.
- Nobody else can register unless you change "Who can register". You can add people yourself in Memos, under Settings, Member.
- Strangers see only the login page, and any note you share by link. To publish notes for everyone, change "Who can read notes marked public".
- Those two settings are changed here. In Memos they are marked as managed by configuration, and can't be changed there.
- An admin can open other people's private notes and export them.
- A note can be up to 8 KB, a few pages of text, and a file up to 32 MB. You can raise both in Memos, under Settings, Usage limits.
- Notes and files are in one volume, with an SQLite database. You can keep new files in S3 storage instead, under Settings, Storage.
- Email is optional and only tells people about comments and mentions. Set it up in Memos, under Settings, Notifications.
- The API's addresses changed in version 26.10, so phone apps and scripts made for older versions may not work.
- Your server opens the pages you link to, to show a preview, and the map loads its images from OpenStreetMap.
