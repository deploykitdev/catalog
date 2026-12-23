Jitsi Meet runs video meetings in the browser. You start one, send people its address, and they join without an account.

## What it does

- Video and sound for a group, with screen sharing, chat, polls and breakout rooms.
- A lobby and a password for meetings that not everyone may enter.
- Works in browsers on computers, and with the Jitsi Meet apps for Android and iPhone, where you set this address as the server.

## Good to know

- Video and sound use port 10000 over UDP, next to the website. If your server is behind a firewall, open it there. Guests on networks that block UDP get no picture or sound.
- Only someone who logs in can start a meeting, so strangers can't use your server for theirs. There is one account for this, `host`, and its password is made for you. Guests wait until a host is there.
- Anyone who knows a meeting's address can join once it has started. Pick a name that is hard to guess, or turn on the lobby or a password.
- To give someone else an account of their own, run `prosodyctl --config /run/prosody/config/prosody.cfg.lua register NAME meet.jitsi PASSWORD` in the `prosody` container.
- It needs HTTPS, since browsers only share a camera over it.
- Jitsi suggests 4 GB of memory for small meetings and 8 GB in general. The server's connection matters more: it sends each person everyone else's video.
- To find its own public address, the server asks one run by Jitsi's makers each time it starts. If meetings connect without picture or sound, enter the address yourself.
- With two people in a meeting, their browsers connect to each other directly where they can, and each learns the other's IP address. They ask the same server of Jitsi's makers for their own.
- Meetings, chats and polls are not kept. Only the accounts are.
- Recording on the server, live streaming, phone calls and subtitles need more programs, and aren't part of this.
