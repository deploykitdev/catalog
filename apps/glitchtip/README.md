GlitchTip collects the errors your apps run into, groups them into issues and tells you when a new one appears. It takes them from Sentry's SDKs, so an app that already reports to Sentry only needs a new address.

## What it does

- Errors with their stack trace, release and environment, grouped into issues.
- Performance data and logs from the same apps.
- Uptime checks for your sites, with alerts by email or webhook.
- Uploaded source maps, to make errors in minified JavaScript readable.

## Good to know

- The first account belongs to whoever registers first, so create yours as soon as GlitchTip runs. Nobody else can register after that, unless you change who can.
- Only people with an account can be invited while registration is closed. To invite somebody new, allow anyone to register, and close it again once they have joined.
- Only the first organization can be created. It can hold as many projects as you like.
- Email is optional. Without an SMTP server, GlitchTip can't send alerts by email or reset a forgotten password, and you pass on the links of invitations yourself.
- Errors are kept for 90 days, in a Postgres database of its own. Busy apps fill it quickly: GlitchTip's makers expect about 30 GB for a million errors a month.
