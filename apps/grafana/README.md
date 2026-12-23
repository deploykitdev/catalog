Grafana draws dashboards from data you keep somewhere else, and alerts you when a number goes wrong. It collects nothing itself.

## What it does

- Reads from Prometheus, Loki, InfluxDB, Elasticsearch, PostgreSQL, MySQL and many more, and shows them side by side.
- Turns queries into graphs, tables and gauges, on dashboards with filters and a time range.
- Checks alert rules around the clock, and sends alerts by email, Slack, webhook and other services.
- Shares a dashboard with your team, or with anyone through a public link.

## Good to know

- Without a data source it shows nothing. You need a database or a monitoring system, such as Prometheus, that already holds your data and that this server can reach.
- Nobody can register. The admin's password is made for you, and the admin adds other people or invites them by link.
- It works without email, but then it can't email alerts or reset a forgotten password. Give the admin's account your own address, since it starts with a placeholder.
- Alerts reach nobody until you add a contact point, such as an email address or a Slack channel, and choose it in the default notification policy.
- The passwords of your data sources are stored encrypted, with a key generated when you install it.
- Plugins you install are kept in the app's volume. Everything else is in its database.
- Usage reports are off, and so is the check for new versions of Grafana. It still contacts grafana.com: when it starts, it downloads a few plugins and newer versions of those it comes with, and it checks the plugins you have for updates. Profile pictures come from Gravatar.
- Alerts and shared links have no picture of the graph, since that needs a separate rendering service.
- This is the open source edition. Reports by email, SAML login, and permissions for each data source are only in the paid one, and the assistant in the menu needs a Grafana Cloud account.
