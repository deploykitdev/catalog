<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.svg">
  <img src=".github/assets/banner-light.svg" alt="The deploykit logo on a shelf of app logos, with empty places for more">
</picture>

<h1>deploykit</h1>

**Catalog of apps for you to install**

[Apps](#apps) &nbsp;·&nbsp; [How an app is made](#how-an-app-is-made) &nbsp;·&nbsp; [Add an app](CONTRIBUTING.md)

</div>

<br>

Each app is a small folder that says what it is, how it runs, and what deploykit fills in for you: the domain, the database, the passwords.

> [!NOTE]
> The catalog is new, and deploykit can't install from it yet.

## Apps

| | App | What it's for | Memory | Database |
| :-: | :-- | :-- | --: | :-- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/actualbudget/logo.dark.svg"><img src="apps/actualbudget/logo.svg" width="28" height="28" alt=""></picture> | [**Actual Budget**](apps/actualbudget) | Plan your household's money by category, and see what is left to spend | 512 MB | None to set up |
| <img src="apps/bento-pdf/logo.svg" width="28" height="28" alt=""> | [**BentoPDF**](apps/bento-pdf) | Merge, edit, sign and convert PDFs in your browser | 128 MB | None to set up |
| <img src="apps/changedetection/logo.svg" width="28" height="28" alt=""> | [**changedetection.io**](apps/changedetection) | Get told when a web page changes | 1 GB | None to set up |
| <img src="apps/chatwoot/logo.svg" width="28" height="28" alt=""> | [**Chatwoot**](apps/chatwoot) | Customer support inbox for live chat, email and social media | 4 GB | Postgres, Redis |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/convertx/logo.dark.svg"><img src="apps/convertx/logo.svg" width="28" height="28" alt=""></picture> | [**ConvertX**](apps/convertx) | Convert files between formats in your browser | 4 GB | None to set up |
| <img src="apps/dawarich/logo.svg" width="28" height="28" alt=""> | [**Dawarich**](apps/dawarich) | A private map and history of everywhere you've been | 4 GB | Postgres, Redis |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/docmost/logo.dark.svg"><img src="apps/docmost/logo.svg" width="28" height="28" alt=""></picture> | [**Docmost**](apps/docmost) | A shared wiki your team edits together in real time | 2 GB | Postgres, Redis |
| <img src="apps/docuseal/logo.svg" width="28" height="28" alt=""> | [**DocuSeal**](apps/docuseal) | Turn PDFs into forms that people fill in and sign online | 1 GB | Postgres |
| <img src="apps/fider/logo.svg" width="28" height="28" alt=""> | [**Fider**](apps/fider) | A feedback board where your customers suggest ideas and vote on them | 1 GB | Postgres |
| <img src="apps/freshrss/logo.svg" width="28" height="28" alt=""> | [**FreshRSS**](apps/freshrss) | Follow news sites and blogs in one feed reader | 256 MB | None to set up |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/ghost/logo.dark.svg"><img src="apps/ghost/logo.svg" width="28" height="28" alt=""></picture> | [**Ghost**](apps/ghost) | Publishing and newsletters for independent writers | 1 GB | MySQL |
| <img src="apps/gitea/logo.svg" width="28" height="28" alt=""> | [**Gitea**](apps/gitea) | Lightweight Git hosting with code review and CI | 512 MB | Postgres |
| <img src="apps/glitchtip/logo.svg" width="28" height="28" alt=""> | [**GlitchTip**](apps/glitchtip) | Error tracking that works with Sentry's SDKs | 1 GB | Postgres |
| <img src="apps/grafana/logo.svg" width="28" height="28" alt=""> | [**Grafana**](apps/grafana) | Dashboards and alerts for the metrics and logs you already collect | 2 GB | Postgres |
| <img src="apps/grimmory/logo.svg" width="28" height="28" alt=""> | [**Grimmory**](apps/grimmory) | Your own ebook library, with a reader in the browser | 2 GB | MariaDB |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/healthchecks/logo.dark.svg"><img src="apps/healthchecks/logo.svg" width="28" height="28" alt=""></picture> | [**Healthchecks**](apps/healthchecks) | Get told when a scheduled job doesn't run | 1 GB | Postgres |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/hi-events/logo.dark.svg"><img src="apps/hi-events/logo.svg" width="28" height="28" alt=""></picture> | [**Hi.Events**](apps/hi-events) | Sell or give out tickets for your events, and check people in at the door | 1 GB | Postgres, Redis |
| <img src="apps/homarr/logo.svg" width="28" height="28" alt=""> | [**Homarr**](apps/homarr) | A start page with links to your apps, their status and live widgets | 1 GB | None to set up |
| <img src="apps/hoppscotch/logo.svg" width="28" height="28" alt=""> | [**Hoppscotch**](apps/hoppscotch) | Build, send and share API requests with your team | 2 GB | Postgres |
| <img src="apps/immich/logo.svg" width="28" height="28" alt=""> | [**Immich**](apps/immich) | Back up, browse and share your photos and videos | 4 GB | Postgres, Redis |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/invoice-ninja/logo.dark.svg"><img src="apps/invoice-ninja/logo.svg" width="28" height="28" alt=""></picture> | [**Invoice Ninja**](apps/invoice-ninja) | Send quotes and invoices, and get paid online | 2 GB | MySQL, Redis |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/jitsi/logo.dark.svg"><img src="apps/jitsi/logo.svg" width="28" height="28" alt=""></picture> | [**Jitsi Meet**](apps/jitsi) | Video meetings in the browser, which guests join with a link | 4 GB | None to set up |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/karakeep/logo.dark.svg"><img src="apps/karakeep/logo.svg" width="28" height="28" alt=""></picture> | [**Karakeep**](apps/karakeep) | Save links, notes and images, and find them again by what's in them | 2 GB | None to set up |
| <img src="apps/kimai/logo.svg" width="28" height="28" alt=""> | [**Kimai**](apps/kimai) | Track time on projects and turn it into invoices | 1 GB | MySQL |
| <img src="apps/kutt/logo.svg" width="28" height="28" alt=""> | [**Kutt**](apps/kutt) | Short links on your own domain, with visit statistics | 512 MB | None to set up |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/memos/logo.dark.svg"><img src="apps/memos/logo.svg" width="28" height="28" alt=""></picture> | [**Memos**](apps/memos) | Quick private notes in a timeline, with tags, checklists and images | 512 MB | None to set up |
| <img src="apps/metabase/logo.svg" width="28" height="28" alt=""> | [**Metabase**](apps/metabase) | Charts and dashboards from the databases you already have | 3 GB | Postgres |
| <img src="apps/n8n/logo.svg" width="28" height="28" alt=""> | [**n8n**](apps/n8n) | Workflow automation you can code or click | 2 GB | Postgres |
| <img src="apps/nextcloud/logo.svg" width="28" height="28" alt=""> | [**Nextcloud**](apps/nextcloud) | Store, sync and share your files on your own server | 2 GB | Postgres, Redis |
| <img src="apps/nodebb/logo.svg" width="28" height="28" alt=""> | [**NodeBB**](apps/nodebb) | A community forum with live replies and private chats | 2 GB | Postgres |
| <img src="apps/ntfy/logo.svg" width="28" height="28" alt=""> | [**ntfy**](apps/ntfy) | Send notifications to your phone or browser from any script or app | 256 MB | None to set up |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/open-webui/logo.dark.svg"><img src="apps/open-webui/logo.svg" width="28" height="28" alt=""></picture> | [**Open WebUI**](apps/open-webui) | A private chat interface for the AI models you connect | 2 GB | None to set up |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/openobserve/logo.dark.svg"><img src="apps/openobserve/logo.svg" width="28" height="28" alt=""></picture> | [**OpenObserve**](apps/openobserve) | Search the logs, metrics and traces of your apps and servers | 2 GB | None to set up |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/paperless/logo.dark.svg"><img src="apps/paperless/logo.svg" width="28" height="28" alt=""></picture> | [**Paperless-ngx**](apps/paperless) | A searchable archive for your scanned letters, bills and other papers | 2 GB | Postgres, Redis |
| <img src="apps/peertube/logo.svg" width="28" height="28" alt=""> | [**PeerTube**](apps/peertube) | A video site of your own, with channels and live streams | 4 GB | Postgres, Redis |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/penpot/logo.dark.svg"><img src="apps/penpot/logo.svg" width="28" height="28" alt=""></picture> | [**Penpot**](apps/penpot) | Design interfaces and prototypes with your team, in the browser | 4 GB | Postgres, Redis |
| <img src="apps/plausible/logo.svg" width="28" height="28" alt=""> | [**Plausible**](apps/plausible) | Simple, privacy-friendly website analytics | 2 GB | Postgres, ClickHouse |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/pocket-id/logo.dark.svg"><img src="apps/pocket-id/logo.svg" width="28" height="28" alt=""></picture> | [**Pocket ID**](apps/pocket-id) | One sign-in for all your apps, with passkeys instead of passwords | 256 MB | None to set up |
| <img src="apps/snipe-it/logo.svg" width="28" height="28" alt=""> | [**Snipe-IT**](apps/snipe-it) | Keep track of which laptop, license or phone is with whom | 1 GB | MariaDB |
| <img src="apps/tandoor/logo.svg" width="28" height="28" alt=""> | [**Tandoor Recipes**](apps/tandoor) | Your recipes, meal plans and shopping lists in one place | 1 GB | Postgres |
| <img src="apps/traccar/logo.svg" width="28" height="28" alt=""> | [**Traccar**](apps/traccar) | See your vehicles and GPS trackers on a map, live and over time | 1 GB | Postgres |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/twenty/logo.dark.svg"><img src="apps/twenty/logo.svg" width="28" height="28" alt=""></picture> | [**Twenty**](apps/twenty) | A CRM for contacts, deals and notes that you can shape to your team | 4 GB | Postgres, Redis |
| <img src="apps/uptime-kuma/logo.svg" width="28" height="28" alt=""> | [**Uptime Kuma**](apps/uptime-kuma) | Monitor sites and services, with a public status page | 256 MB | None to set up |
| <picture><source media="(prefers-color-scheme: dark)" srcset="apps/vaultwarden/logo.dark.svg"><img src="apps/vaultwarden/logo.svg" width="28" height="28" alt=""></picture> | [**Vaultwarden**](apps/vaultwarden) | Password manager server for the Bitwarden apps | 256 MB | None to set up |
| <img src="apps/vikunja/logo.svg" width="28" height="28" alt=""> | [**Vikunja**](apps/vikunja) | To-do lists and project planning for you or your team | 512 MB | Postgres |
| <img src="apps/zulip/logo.svg" width="28" height="28" alt=""> | [**Zulip**](apps/zulip) | Team chat that keeps every conversation in its own topic | 4 GB | Postgres, Redis |

Memory is what we recommend for the whole app, with its databases.

## How an app is made

Two files do the work. `compose.yaml` is an ordinary Compose file with blanks in it, and `deploykit.yaml` says where each blank gets its value. This is part of [Ghost](apps/ghost):

```yaml
# compose.yaml
services:
  ghost:
    environment:
      url: ${URL}
      database__connection__host: ${DB_HOST}
      database__connection__password: ${DB_PASSWORD}
```

```yaml
# deploykit.yaml
domains:
  web: { service: ghost, port: 2368 }

needs:
  db: { mysql: 8.4, about: "Posts, members and settings" }

variables:
  URL: { from: domains.web.url }
  DB_HOST: { from: needs.db.host }
  DB_PASSWORD: { from: needs.db.password }
```

No default passwords, no `latest` tags, and nothing mounted from the rest of your server.

## Add an app

There are empty places on the shelf. Copy the folder of an app like yours, change what's different, and open a pull request. [CONTRIBUTING.md](CONTRIBUTING.md) covers every field and what to test first.

Working with a coding agent? It can follow the [app-definition skill](.claude/skills/app-definition/SKILL.md).

## License

The files here are under the [MIT License](LICENSE). Each app has its own license, named in its `deploykit.yaml`. App names and logos are trademarks of their owners, and are here only to show which app is which.
