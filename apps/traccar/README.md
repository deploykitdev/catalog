Traccar shows where your vehicles, people and things are, from GPS trackers or from an app on a phone, and keeps the history.

## What it does

- Shows every device on a map as it moves.
- Reports trips, stops, distance and speed, and replays a route.
- Warns you when a device enters or leaves an area or drives too fast.
- Gives other people their own account, with only the devices you share with them.

## Which trackers connect

A phone needs no extra port. Install the free Traccar Client app and enter this site's address as the server, starting with `https://`.

GPS trackers each speak their maker's protocol, on its own port. These are open:

| Port | Protocol | For example |
| --: | :-- | :-- |
| 5001 | gps103 | Coban |
| 5004 | gl200 | Queclink |
| 5013 | h02 | LK-GPS, Cantrack |
| 5015 | jt808 | Huabao, HHD |
| 5023 | gt06 | Concox, Jimi, WanWay |
| 5027 | teltonika | Teltonika |
| 5093 | watch | TKStar, ReachFar and other GPS watches |

Look up your model in [Traccar's list of devices](https://www.traccar.org/devices/), which names its protocol and port. If yours isn't here, the admin can give it one of these ports: under Settings, Protocols, disable a protocol you don't use, then set yours to that port.

deploykit uses these numbers if they are free on your server, and other ones if not. Set the tracker to the number that deploykit shows, over TCP, and let it through your server's firewall.

## Good to know

- The first person to open the site creates the admin's account. After that only the admin can add people, unless you turn on registration in the server settings.
- Traccar doesn't limit wrong passwords, so choose a long one. You can also allow one-time codes at login: in the server settings, add the attribute "Enable One-Time Password".
- Most trackers send their position unencrypted and without a password. Whoever knows a device's identifier can send false positions for it. The phone app uses HTTPS.
- **What leaves your server:** nothing by default. The usage statistics that Traccar sends to its makers are turned off. If you turn on street addresses, the coordinates in reports and alerts go to LocationIQ.
- **What leaves your browser:** the map comes from OpenFreeMap, or from the map you pick, and that service sees which area you look at. Searching for a place sends the words to OpenStreetMap, and the login page loads flags from jsDelivr.
- The history is kept until you delete it, and grows with every device. The app's logs contain positions too.
- Alerts show up on the site, and by email once you set it up. Without email, nobody can reset a forgotten password themselves. Text messages, Telegram and push notifications aren't set up here.
