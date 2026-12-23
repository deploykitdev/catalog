Pocket ID is one account for all your apps. People sign in to it with a passkey, such as a fingerprint, a phone or a security key, and your other apps ask it who they are.

## What it does

- Signs people in to any app that supports OpenID Connect, which many self-hosted apps do.
- Lets you decide which groups of people can use which app.
- Keeps a log of who signed in, when and from which address.
- Can import people and groups from an LDAP directory.

## Good to know

- Whoever opens it first becomes the admin, so do that right after installing. From then on only admins add people, unless you allow sign-ups in the settings.
- Choose the domain with care. Passkeys only work on the address they were made for, and your apps are set to it too.
- It needs HTTPS, since browsers don't allow passkeys without it.
- Apps have to support OpenID Connect. One that only takes SAML or LDAP can't use it.
- A new app lets nobody in, not even you, until you choose who can sign in under its Access tab.
- It works without email. With email, it can also send login codes, invitations and alerts about new sign-ins.
- Everything is in one volume, with an SQLite database. The keys that sign people in are encrypted there, so a backup is of no use without the encryption key made at install.
- Its daily usage report is turned off. It still asks GitHub for new versions while an admin uses it, and downloads the names and icons of passkeys from the FIDO Alliance.

## If you change the domain

Every passkey stops working, and so does the sign-in of every app.

1. Before the change, open Administration, Users, and create a login code for yourself. It is valid for an hour unless you choose longer.
2. After it, go to the new address, choose "Other ways to sign in", enter the code, and add a new passkey within 10 minutes.
3. Create a login code for everyone else, and enter the new address in each app.

## If you lose your passkey

Another admin can create a login code for you, under Administration, Users. If you are the only admin:

1. Set the recovery key in this app's settings to a long random text, and deploy.
2. On your own computer, look up your account's `id`:

   ```
   curl -H "X-API-Key: YOUR-KEY" "https://id.example.com/api/admin/users?search=YOUR-USERNAME"
   ```

3. Get a login code with it:

   ```
   curl -X POST -H "X-API-Key: YOUR-KEY" -H "Content-Type: application/json" -d '{"ttl":"1h"}' https://id.example.com/api/admin/users/YOUR-ID/one-time-access-token
   ```

4. On the sign-in page, choose "Other ways to sign in", enter the code, and add a new passkey within 10 minutes.
5. Empty the recovery key and deploy again. Until you do, anyone who has it controls Pocket ID.

A second passkey, on another device or a security key, saves you from all this.
