Kimai records who worked on what and for how long, for one person or a whole team, and makes invoices from it.

## What it does

- Start and stop a timer, or fill in the hours afterwards.
- Sort time by customer, project and activity, with hourly rates and budgets.
- Make invoices as PDF, or as Word and Excel files from a template you upload.
- Export time sheets, and see reports per person, project or month.

## Good to know

- Nobody can register. An admin's account named `admin` is made for you with a generated password, and you create the others under Users. Kimai can only open registration through a config file, which this app doesn't include.
- Keep the account named `admin`, or your email address on another one. If Kimai finds neither, the next deploy makes `admin` again, with its first password.
- Kimai works without email, but then people can't reset a forgotten password themselves. You can set a new one for them.
- Everyone chooses their time zone the first time they log in. It is UTC until then.
- To change the logo on the login page, enter the address of an image that is already online, since you can't upload one. A Word template can hold your logo itself.
- Some features are paid plugins from Kimai's store, such as expenses, custom fields, and vacation and sick days. You install a plugin by copying its files into the `plugins` volume. Your own PDF templates go into `invoice-templates` the same way.
- LDAP and SAML logins need that config file too, so they don't work here.
- Kimai doesn't report your use of it. Opening the pages Plugins and Doctor asks kimai.org and GitHub what is new.
