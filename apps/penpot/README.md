Penpot is a design tool that runs in the browser. You draw interfaces, turn them into clickable prototypes and hand them to developers, on your own server.

## What it does

- Edit a file together, with comments and everyone's cursor.
- Build shared libraries of components, colors and text styles, and design tokens.
- Lay out boards with flex and grid, and read the CSS, SVG and HTML of any part.
- Link boards into a prototype and share it with people who have no account.
- Export to PNG, JPEG, WEBP, SVG and PDF.

## Good to know

- Nobody can register on their own. The first account is made for you, with the email address you give and a password that is generated. Everybody in Penpot can make teams and invite people to them, and an invited person can create an account.
- It works without email. You then copy the link of an invitation and send it yourself, but nobody can reset a forgotten password from the login page. Someone with access to the server can, by running `python3 manage.py update-profile` in the backend's container.
- Reports about how you use Penpot are turned off. The sign-up page still offers the makers' newsletter: they get the email address of whoever ticks that box, along with the version you run.
- Google's fonts and Penpot's ready-made templates are fetched from Google and GitHub by your server when someone uses them.
- Grouping teams into an organization is not included: it needs Penpot's admin console and a plan from its makers. The MCP server, which connects AI assistants, is left out too.
