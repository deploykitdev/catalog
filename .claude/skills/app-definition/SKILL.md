---
name: app-definition
description: Write and validate an app definition in the deploykit catalog (apps/<slug>). Use when adding an app, updating one to a new version, fixing one that fails, or checking that an entry works.
---

# App definitions

An app definition is a folder in `apps/`. [CONTRIBUTING.md](../../../CONTRIBUTING.md) is the format: read it whole before writing, since both files refuse any key it doesn't list. This skill is how to get from an app's own docs to a definition that is proven to work.

A definition is **proven** when someone could install it, log in and keep their data. A green check and healthy containers come before that; they aren't it.

## Get deployctl

`deployctl` validates definitions. If it isn't installed, or `deployctl version` is older than `DEPLOYCTL_VERSION` in [ci.yml](../../../.github/workflows/ci.yml), get the latest release; `DEPLOYCTL_DIR` picks a folder other than `/usr/local/bin`:

```sh
curl -fsSL https://raw.githubusercontent.com/deploykitdev/deploykit/main/cmd/deployctl/install.sh | sh
```

If you can't install it, do every other step by hand, and say in your report that the definition is not proven.

Run it from the root of this repository. `run` needs Docker.

## Add an app

### 1. Read what the project publishes

Work from the project's current sources, not from memory: its latest release, its own Compose file for self-hosting, its list of environment variables, and the image's entrypoint when those leave a question open.

Then settle whether it fits. An app that needs the Docker socket, a privileged container, a folder of the server, a Dockerfile build or a database superuser does not fit the format. Stop there and report which need it is, since a workaround would break on somebody's server.

Done when you can name, each with its source: the exact image tag, the port it serves, every path it writes to, every secret, what database it takes, and how the first account is made.

### 2. Write the folder

Start from the closest app in `apps/`. What the format doesn't tell you:

- **Database.** Use `needs` for the app's Postgres, MySQL or MariaDB, and pass the port as well as the host: deploykit's isn't the usual one. Bring a database as a service, with a `kind`, only when the app needs a customised one, or Redis, ClickHouse and the like.
- **Volumes.** Mount one for every path that holds data. `docker image inspect -f '{{json .Config.Volumes}}' <image>` lists those the image declares, and an image can write to others.
- **Questions.** Ask only what a person must decide. Give everything else a sensible value in `compose.yaml`. Email settings are optional questions in the group `Email`, and the app has to start without them.
- **Secrets.** Generate each one, in the length and encoding the app's docs ask for.
- **Health check.** Test the app over `127.0.0.1`, with a program the image has, and set `start_period` to cover a slow first start. Slim images often lack `curl`.
- **Version.** End the line with the image Renovate should follow, so the version and the image move together: `version: 1.2.3 # renovate: image=example/app`. `version` leaves out a tag's leading `v`.
- **Logo.** Use the project's own, as an SVG centred in a square `viewBox`. Simple Icons has many, with the brand's colour in its data; for the rest, look in the project's repositories and brand page. Render it on white and on near-black and look at both; add `logo.dark.svg` if it disappears on dark.
- **Words.** `about`, `next` and `README.md` are read by someone deciding whether to install the app. Use plain sentences, and claim only what this definition really does.
- **Catalog table.** Add the app's row to the table in the [catalog's README](../../../README.md#apps), in alphabetical order. Correct its memory if step 3 changes `recommended_memory`.

Done when `deployctl catalog check <slug>` prints `✓ <slug>`.

### 3. Prove it

`run` names each container `<service>-<app id>-<hash>`. The app ID starts with `app_` and stays the same for a slug, so read it from `docker ps` once. Put it in every filter below: the label alone also matches apps that a deploykit on this computer runs.

1. **It starts from nothing.** `deployctl catalog run <slug> --test` exits with 0. It answers a question with `--set NAME=value`.
2. **Someone can log in.** Start it without `--test`, in the background, with its output in a file; the address and any generated password are printed there once it runs. Follow the entry's own `next` steps, through the app's pages or its API: make the first account, log in, and create one thing.
3. **Its data is in volumes.** With it still running, list what each service wrote outside them: `docker diff <container>`. Caches, logs, PID files and temporary files are fine there. Anything a person would miss belongs in a volume.
4. **It survives a deploy.** Run each `restart: "no"` service a second time, as a deploy does: `docker start -a <container>` has to exit with 0. Then remove the containers that are up: `docker rm -f $(docker ps -q --filter label=deploykit.dev/app=<app id>)`. `run` makes them again on the same volumes. Once they are healthy, log in again and find what you created.
5. **It is quiet.** Read `docker logs <container>` of every service for errors, warnings about missing settings, and default secrets. The services named `deploykit-…` are the databases deploykit makes, and their start-up warnings are normal.
6. **Its memory is honest.** `docker stats --no-stream` while you use it, added up over its services. `recommended_memory` leaves room above that, and follows the project's own minimum when that is higher.

Stop it with `deployctl catalog stop <slug>`, which also deletes its data. Fix what you find and start again from 1, since a fix can break a first start.

Done when all six hold in one run of the definition as it now stands.

### 4. Report

Say what you did for each of the six, with what you saw. Name what stayed untested: HTTPS behind a real domain, sending email, and updating from an older version usually do.

## Update an app

1. Read the release notes for every version between the old and the new one. Look for changed settings, moved paths, a new database version, and versions that can't be skipped, which `update_from` records.
2. Change the image tag and `version` together. Confirm the tag exists with `docker manifest inspect <image>`, since images can lag behind a release.
3. Keep the names of volumes, needs, and generated variables: installed apps hold data and passwords under them.
4. Prove it again, as in step 3 above.
5. Update the app's row in the [catalog's README](../../../README.md#apps) if its tagline, memory or database changed.
6. Prove the update when the notes mention a migration: run the old image on its volumes, then the new one, in a Compose project of your own.

## When it fails

`check` names the key to fix. `run` prints the last logs of the service that broke; for the rest, start it with a long `--timeout` and read `docker logs <container>` while it tries. `deployctl catalog logs <slug>` shows only the last 100 lines and then follows, so it doesn't end by itself.

| You see | Usually |
|---|---|
| Connection refused by the database | The app was given the host and not the port |
| Permission denied to create an extension or a role | The app expects a superuser: list the extension under `needs`, or it doesn't fit |
| Healthy, and the domain doesn't answer | It listens on `127.0.0.1` inside its container, or `domains` has the wrong port |
| Never healthy, with quiet logs | The health check's program isn't in the image, or `start_period` is too short |
| Login loops or a wrong redirect | The app wasn't given its own address, `domains.<name>.url` |
| "already running, or was left behind" | An earlier run was killed: the message has the command that clears it |
