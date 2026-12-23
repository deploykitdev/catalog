PeerTube is a video site of your own. You upload videos to channels, and people watch them on your site or in a player on another page.

## What it does

- Channels, playlists, subtitles, chapters, comments, and numbers on who watches.
- Videos that are public, unlisted, private or behind a password.
- Converts what you upload into a format that browsers play.
- Live streams from OBS and similar programs, once you turn them on.
- Accounts for other people, with a limit on how much each can upload.

## Good to know

- Choose the domain with care. PeerTube doesn't support moving to another one after its first start.
- Converting takes a lot of processor time, so a long video can take hours on a small server. Videos are converted one at a time. For a busy site that converts its own videos, PeerTube's makers suggest 8 cores and 8 GB of memory.
- Videos fill the disk quickly. The file you upload stays until its conversion is done, and is then deleted unless you choose to keep originals.
- Each video is kept in its own resolution. You can add smaller ones under Administration, for people with a slow connection. They take more time and space.
- Nobody can register until you allow it. You can add accounts yourself under Administration.
- PeerTube is part of a network of video sites. You see nothing from the others until you follow them, but they can follow yours, show your public videos and send comments. The settings let you refuse followers and comments, or approve each follower.
- People who watch the same video send parts of it to each other, so they can find out each other's address. You can turn this off in the settings.
- Live streams go to a port of their own, over a connection that isn't encrypted. PeerTube always shows it as 1935, so if deploykit gave yours another number, use that one.
- Email is optional. Without it, the contact form and the link for a forgotten password don't work.
- PeerTube asks its makers' servers for new versions of itself and of plugins, and downloads a list from them to tell which country viewers are in.
