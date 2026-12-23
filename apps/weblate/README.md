Weblate is a place for your team to translate the text of your apps and websites. It reads the translation files in your Git repository and commits the translations back to them.

## What it does

- Works with the files your project already has, such as gettext, JSON, YAML, XLIFF, and the Android and iOS formats.
- Checks each translation for mistakes, such as a missing placeholder or a wrong plural.
- Keeps a glossary, and a memory of earlier translations to reuse.
- Lets people suggest, comment on and review translations.
- Commits with the translator's name, and pushes when you allow it.

## Good to know

- Weblate asks for a server with 3 GB of memory, and 4 GB once you have hundreds of components.
- You log in as `admin`. Each time Weblate starts, it sets that account's password and email address again to the ones in the app's settings. For an account that keeps its own password, add another one with a different address: Weblate won't start while another account has the admin's.
- Only people with an account can see your projects, and only people you invite can register. You can change both, for example to let volunteers translate an open source project. Status badges stay public, except those of private projects.
- An invited person has to confirm their address with an email, so set up an SMTP server before you invite anyone. Without one, you can still add people with a password in the Django admin interface, at `/admin/`.
- To push to a private repository, add the SSH key that Weblate shows under its management pages to your Git host.
- Weblate tells browsers to use only HTTPS for its domain and every subdomain of it, for a year. Give it a subdomain of its own if other sites under the same domain don't have HTTPS.
- Pictures of accounts come from Gravatar, which gets a hash of each email address.
- Everything is included. Weblate's makers sell support and hosting, and Weblate shows the admin a page about it now and then.
