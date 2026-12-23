Hoppscotch sends requests to an API and shows what comes back. Your team saves its requests in shared collections, in the browser, with nothing to install.

## What it does

- Send REST and GraphQL requests, and try WebSocket, SSE, Socket.IO and MQTT connections.
- Keep requests in collections, with environments for values such as addresses and keys.
- Share a workspace with your team, and see each other's changes as they happen.
- Run scripts before and after a request, and make mock servers from a collection.
- Bring in collections from Postman, Insomnia and OpenAPI.

## Good to know

- **Signing in needs a mail server, or an app you register with GitHub, Google or Microsoft.** There are no passwords: Hoppscotch emails a link. Without signing in you can only send requests, and they stay in your browser.
- Set up signing in as soon as Hoppscotch runs, at `/admin`. Until you do, anyone who opens that page can. Hoppscotch doesn't test your mail server, and once somebody has tried to sign in, only an admin can change it. If the first link never arrives, delete the app and install it again.
- For a mail server, the address looks like `smtps://user:password@smtp.example.com:465`. For GitHub, Google or Microsoft, the callback is your domain followed by `/backend/v1/auth/github/callback`, or `google` or `microsoft` in its place.
- Anyone who can open the site can make an account, and the free edition can't stop that. A new account sees only its own requests and the workspaces it was invited to.
- Requests go straight from your browser, which blocks the answer when an API doesn't allow other sites. Hoppscotch's own desktop app, agent or browser extension get around that.
- **The "Proxy" option sends the whole request, with its keys and passwords, through a server of Hoppscotch's makers.** It is off until somebody chooses it. An admin can point it to a proxy of your own.
- The paid edition adds SAML and OpenID Connect, limits on who can register, and audit logs.
