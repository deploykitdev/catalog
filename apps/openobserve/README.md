OpenObserve collects what your apps and servers write down about themselves: logs, metrics, and traces, which follow one request through your code. You search it in one place, put it on dashboards, and get told when something looks wrong.

## What it does

- Takes data from OpenTelemetry, Prometheus, Fluent Bit and other collectors, or as plain JSON over HTTP.
- Searches logs by word or with SQL, and metrics with PromQL.
- Shows a request as a timeline of the steps it went through.
- Draws dashboards, and sends alerts to a webhook, to chat or by email.

## How it compares

- **Grafana** draws charts from data you keep somewhere else. OpenObserve stores the data too, but only charts its own.
- **GlitchTip** groups an app's errors into issues to work through. OpenObserve keeps everything your apps say, and doesn't turn it into a to-do list.
- **Uptime Kuma** checks from outside whether a site answers. OpenObserve only knows what is sent to it.

## Good to know

- It starts out empty. Its Data sources page has the steps and the token for each kind of sender.
- Your account is made for you, with a generated password. Nobody can register: you add people under Settings, and in this free edition everyone you add can see and change everything.
- Wrong passwords aren't limited in number, so give everyone a long one.
- Data is kept for 30 days unless you choose otherwise. If the server has less than 2 GB of free disk, new data is refused until there is room.
- It uses at most 2 GB of memory, and needs a server with that much. If far too much arrives at once it can restart, but keeps what it had accepted.
- Entries older than five hours are refused, so you can't bring in old logs.
- Collectors have to send over HTTP, to the site's own address. OpenTelemetry's gRPC port isn't open.
- Alerts can't go to an address inside your network, only to a public one.
- Email is optional. Without it, alerts still reach webhooks.
- Usage reports to its makers are off. It still downloads a table of where IP addresses are from them, and a price list of AI models from GitHub.
- The Enterprise edition adds single sign-on, roles, an audit log, incidents, on-call schedules, automated workflows and an AI assistant. It is a different program, free up to a daily amount of data, and not open source.
- Everything is in one volume, with an SQLite database.
