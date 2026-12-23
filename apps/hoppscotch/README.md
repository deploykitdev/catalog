Hoppscotch sends requests to an API and shows what comes back. It runs in the browser, and your team saves its requests in shared collections.

## What it does

- Send REST and GraphQL requests, and try WebSocket, SSE, Socket.IO and MQTT connections.
- Keep requests in collections, with environments for values such as addresses and keys.
- Share a workspace with your team, and see each other's changes as they happen.
- Run scripts before and after a request, and make mock servers from a collection.
- Bring in collections from Postman, Insomnia and OpenAPI.

## Good to know

- **Signing in needs a mail server.** There are no passwords: Hoppscotch emails a link. Without signing in you can only send requests, and they stay in your browser.
- You are the admin, with the email address you give when you install it. The admin page is at `/admin`.
- If the link never arrives, correct the email settings in deploykit and deploy again. Always change the mail server there: each deploy puts it back over what the admin page says. If you enter another address for yourself, Hoppscotch makes a new admin account for it. The old one stays an admin and keeps its requests.
- Once you are in, the admin page can add signing in with GitHub, Google or Microsoft. Leave email on until the new way works: deploying again doesn't turn it back on. The callback is your domain followed by `/backend/v1/auth/github/callback`, or `google` or `microsoft` in its place.
- Don't use "Reset configurations" on the admin page. It opens the setup to anybody until you deploy again.
- Anyone who can open the site can make an account, and the free edition can't stop that. A new account sees only its own requests and the workspaces it was invited to.
- Requests go straight from your browser, which blocks the answer when an API doesn't allow other sites. Hoppscotch's own desktop app, agent or browser extension get around that.
- **The "Proxy" option sends the whole request, with its keys and passwords, through a server of Hoppscotch's makers.** It is off until somebody chooses it. An admin can point it to a proxy of your own.
- The paid edition adds SAML and OpenID Connect, limits on who can register, and audit logs.
