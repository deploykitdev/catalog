Twenty keeps track of the companies and people you work with, the deals between you, and everything you said along the way.

## What it does

- Companies, people, opportunities, notes and tasks, as tables or boards.
- Your own fields and record types, added from the settings.
- Workflows that react to changes in your data.
- Email and calendar sync, so a contact's page shows your messages and meetings.
- An API for all of it, including the record types you add.

## Good to know

- The first person to sign up becomes the admin. Once their workspace exists, nobody else can sign up without an invitation.
- It starts without an email server, but then it can't send invitations or password resets. You can still invite people with a link from the settings.
- The first start sets up the database and can take several minutes.
- Syncing Gmail, Google Calendar or Microsoft 365 needs an app of your own at Google or Microsoft, which you enter in Twenty's admin panel. Mailboxes with IMAP work without one.
- Workflow steps that run code are off, because Twenty would run them without a sandbox. "Create company when adding a new person", a workflow it comes with, has such a step, so its runs fail until you turn it off, or turn on code in the admin panel.
- Company logos come from Twenty's icon service, which then sees your companies' domains. You can turn that off in the admin panel. The usage reports Twenty sends to its makers are already off here.
- A few features, such as single sign-on, need a paid key from Twenty.
