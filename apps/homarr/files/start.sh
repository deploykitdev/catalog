# Homarr makes whoever opens a new site first its admin. So before the first start,
# this makes the database with an admin in it, and Homarr asks for that login instead.
# The database only gets its real name once it is done, in case this is interrupted.
set -e

if [ ! -e /appdata/db/db.sqlite ]; then
  mkdir -p /appdata/db
  rm -f /appdata/db/new.sqlite*
  (
    export DB_URL=/appdata/db/new.sqlite
    # Redis isn't running yet, and the commands would wait for it to log there.
    export DISABLE_REDIS_LOGS=true

    node db/migrations/sqlite/migrate.cjs db/migrations/sqlite
    # This prints a password of its own, which the next command replaces.
    homarr recreate-admin --username admin >/dev/null
    homarr users update-password --username admin --password "$ADMIN_PASSWORD"

    # The admin's group got a random name. Usage reports are turned off here because the
    # first is sent before anyone could log in and do it.
    node -e '
      const db = require("better-sqlite3")(process.env.DB_URL);
      const update = (sql, ...values) => {
        if (db.prepare(sql).run(...values).changes !== 1) throw new Error("Nothing changed: " + sql);
      };
      update(`UPDATE "group" SET name = ? WHERE id IN (SELECT group_id FROM groupPermission WHERE permission = ?)`, "credentials-admin", "admin");
      update(`UPDATE serverSetting SET value = json_set(value, ?, json(?)) WHERE setting_key = ?`, "$.json.enableGeneral", "false", "analytics");
    '
  )
  mv /appdata/db/new.sqlite /appdata/db/db.sqlite
fi

exec sh run.sh
