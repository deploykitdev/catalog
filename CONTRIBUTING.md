# Adding an app

The quickest way is to copy the folder of an app like yours: [Uptime Kuma](apps/uptime-kuma) is the smallest, [Gitea](apps/gitea) has a database and a port, and [Plausible](apps/plausible) has config files and a second database of its own.

```
apps/my-app/
  deploykit.yaml    what the app is, and what deploykit fills in
  compose.yaml      how it runs
  README.md         the text on its page
  logo.svg          and logo.dark.svg if the first is hard to see on dark
  files/            config files it mounts, as they are but never executable
  templates/        config files it mounts, with each ${NAME} filled in
```

The folder's name is the app's permanent ID, so choose it with care.

## deploykit.yaml

```yaml
manifest: 1
name: My app
tagline: What it does, in one sentence.
category: analytics             # from catalog.yaml
version: 1.2.3                  # the app's own version
license: MIT                    # an SPDX identifier
links:
  website: https://example.com
  docs: https://example.com/docs
  source: https://github.com/example/my-app

recommended_memory: 1GB         # for the whole app, with its databases

domains:                        # what gets a domain and HTTPS
  web: { service: app, port: 8080 }

ports:                          # what isn't HTTP
  ssh: { service: app, port: 22, prefer: 2222 }

needs:                          # a database deploykit makes for the app
  db: { postgres: 16, about: Accounts and settings }

variables:                      # every ${NAME} the app uses, each with one source
  URL: { from: domains.web.url }
  DATABASE_URL: { from: needs.db.url }
  SECRET: { generate: password }
  SMTP_HOST: { ask: { label: SMTP server, group: Email, optional: true } }

services:                       # what each part is for
  app: { about: The website }

volumes:                        # only what shouldn't be backed up
  cache: { backup: false }

next:                           # what to do once it runs
  - { title: Create your account, text: Whoever opens it first is the admin., open: web }
```

- **`from`** takes `domains.<name>.url`, `.host` and `.scheme`, `ports.<name>.port`, and `needs.<name>.url`, `.host`, `.port`, `.name`, `.user` and `.password`.
- **`generate`** takes `password` (letters and digits), or `hex` and `base64` with `bytes`.
- **`ask`** takes `label`, `hint`, `group`, `type` (`text`, `email`, `password`, `number`), `options`, `default`, `optional`, and `once` for an answer that can't change after the install.
- **`needs`** takes `postgres`, `mysql` or `mariadb`. The app gets an empty database and an ordinary user, never a superuser. Postgres also takes `extensions: [vector, pg_stat_statements]` and a `locale`.
- **`ports`** also take `protocol: udp`, and `fixed: true` when the app only works on that very number.
- **`services`** also take `kind` for a database or cache the app brings itself (`postgres`, `mysql`, `mariadb`, `mongodb`, `clickhouse`, `redis`), and `memory_limit`.
- **`next`** can show generated values, such as an admin's password: `show: [ADMIN_PASSWORD]`.
- **`update_from`** is the oldest version that can update straight to this one.

## compose.yaml

An ordinary Compose file, with less allowed in it:

- **Services** take `image`, `command`, `entrypoint`, `environment`, `volumes`, `depends_on`, `healthcheck`, `restart` and `shm_size`. `x-` blocks and YAML anchors work.
- **Images** need an exact version, never `latest`, and are never built from a Dockerfile.
- **Mounts** are the app's own volumes, `./files/…:ro` and `./templates/…:ro`. Nothing else on the server, so no Docker socket.
- **`command`, `entrypoint` and a health check's `test`** are lists. `environment` and `depends_on` are maps.
- **`${NAME}`** works only in `environment`. Pass an optional variable by name alone (`SMTP_HOST:`), so that left empty it isn't set.
- **`restart: "no"`** marks a service that runs once, such as a migration. It runs on every deploy, so it must be safe to repeat. Leave `restart` out of every other service.
- **Leave out `ports`, `networks` and `container_name`.** deploykit adds what is needed.
- **Every service that keeps running has a health check,** its own or its image's.

## Before you open a pull request

- Start the app from nothing and log in. Say in the pull request how you tested it.
- Never put in a default password. Generate it, or let the first visitor choose it.
- In the README, say what the app does, then what a person should know before installing it, such as whether it needs email. Don't copy the project's marketing.
- Add a new app to the table in the [catalog's README](README.md#apps), in alphabetical order. If you change an app's tagline, memory or database, update its row too.
- Never rename or remove a volume, a need or a generated variable of a published app. Installed apps would start with no data or the wrong password.

With a coding agent, have it follow the [app-definition skill](.claude/skills/app-definition/SKILL.md), which goes from a project's docs to a tested entry.

deploykit's command line tool, `deployctl`, tests an app on your own computer. Install it on macOS or Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/deploykitdev/deploykit/main/cmd/deployctl/install.sh | sh
```

These commands are for the catalog, and all but the first need Docker:

```sh
deployctl catalog check my-app    # lists everything that doesn't fit the format
deployctl catalog run my-app      # starts it with Docker, and deletes it when you stop
deployctl catalog logs my-app     # follows the logs of the one you started
deployctl catalog stop my-app     # deletes one that was left behind, and its data
```

Your pull request runs the first two: it checks every app, and starts each one you changed. It doesn't log in, so that part is still yours to test.
