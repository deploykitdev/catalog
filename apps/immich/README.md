Immich keeps the photos and videos from your phone on your own server, and shows them by date, place and album.

## What it does

- Its apps for iPhone and Android back up new photos and videos on their own.
- A timeline, a map, albums and memories, in the browser and in the apps.
- Gives everyone their own library. People can share albums, or send a link to somebody without an account.
- Can recognize faces and what is in a photo, so that you can search for "dog on a beach".

## Good to know

- **Back it up.** This may become the only copy of your photos. A backup needs the `data` volume, with the photos and videos, and the `postgres-data` volume, with the albums, dates and accounts. Keep it somewhere other than this server.
- Immich also saves a copy of its database in the `data` volume every night, and keeps 14 of them. With that volume alone you can restore everything up to the last night, under Administration > Maintenance. The photos aren't in those copies.
- Plan the disk for your whole library, and 10 to 20% more for thumbnails and converted videos.
- Your account is made for you, and nobody can register. You add other people under Administration > Users.
- Recognizing faces and things is off at first, since it takes a server with 6 GB of memory. Once on, it downloads about 2 GB of models. For photos that are there already, start Smart Search and Face Detection under Administration > Job Queues.
- Immich doesn't limit how often somebody can try a password, so choose long ones.
- Email is optional, and only tells people about new accounts and shared albums. Set it up under Administration > Settings. Nobody can reset a forgotten password by email: an admin has to do it.
- "Not backed up" in the menu is about FUTO Backups, an online service of Immich's makers that will cost money from 2027. It doesn't know about backups you make another way.
- The map loads its tiles from Immich's makers. Immich doesn't ask them for new versions here.
