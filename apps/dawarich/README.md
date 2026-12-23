Dawarich keeps a history of where you've been, on your own server. It brings in what Google Maps recorded, takes new places from your phone, and shows all of it on a map.

## What it does

- Imports Google's Timeline and Takeout files, and GPX, KML, GeoJSON, CSV, FIT and OwnTracks files.
- Follows your phone with the Dawarich app, or with OwnTracks, Overland and others.
- Draws your routes on a map, and works out the places you stopped at, your trips and the distance you covered.
- Shares your location with your family, for those who turn it on.

## What leaves your server

- **The map's background** comes from a server of Dawarich's makers, `tyles.dwri.xyz`, and its lettering and icons from `protomaps.github.io`. Your browser asks for them, so both see your IP address and Dawarich's address, and the first also sees which area you look at. They don't get your history. You can use another server for the background, under Custom Basemap URL in the map's settings.
- **The map's search** sends what you type to OpenStreetMap's Nominatim, unless you choose another service for addresses.
- **Names of cities and countries are off.** To get them, choose a service under Settings, Instance. It then receives the coordinates of every place you've been, so consider running your own Photon or Nominatim.
- Dawarich sends no usage or error reports. It asks before it loads a notice about new versions from `my.chibichange.com`.

## Good to know

- Your account is made during the install, with your email address and a generated password. Nobody can register, but you can invite people from the settings, with a link that you pass on yourself.
- The API key of your phone's app can read, change and delete your whole history. OwnTracks and Overland send it as part of the address, so don't share that address. If it gets out, make a new key in your account.
- A large import takes a while and needs memory: tracks and visits appear some time after the points.
- An import that a deploy interrupts starts again by itself. If a restart of the server cuts one off, deploy Dawarich again to finish it.
- Email is optional. Without an SMTP server, Dawarich can't send a link to reset a forgotten password.
