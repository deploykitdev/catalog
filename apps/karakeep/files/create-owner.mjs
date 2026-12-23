// Makes the first account, which is the admin's, so that nobody can register on
// the public address, not even at the start. Karakeep has no command for this.
// So this opens registration on a server only this container can reach, signs up
// there the way the website does, and stops. Once there is an account, it does
// nothing.
import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { setTimeout as sleep } from "node:timers/promises";

const { DATA_DIR, NEXTAUTH_URL, OWNER_EMAIL, OWNER_PASSWORD } = process.env;
const server = "http://127.0.0.1:3000";

function hasAccounts() {
  const file = `${DATA_DIR}/db.db`;
  if (!existsSync(file)) return false;
  const Database = createRequire("/db_migrations/index.js")("better-sqlite3");
  const db = new Database(file);
  try {
    const table = db.prepare("select 1 from sqlite_master where type = 'table' and name = 'user'").get();
    return Boolean(table && db.prepare("select 1 from user limit 1").get());
  } finally {
    db.close();
  }
}

if (hasAccounts()) {
  console.log("There is an account already.");
  process.exit(0);
}

const migration = spawnSync("node", ["index.js"], { cwd: "/db_migrations", stdio: "inherit" });
if (migration.status !== 0) process.exit(1);

const web = spawn("node", ["server.js"], {
  cwd: "/app/apps/web",
  stdio: "inherit",
  env: { ...process.env, HOSTNAME: "127.0.0.1", PORT: "3000", DISABLE_SIGNUPS: "false" },
});

let ready = false;
for (let i = 0; i < 120 && !ready; i++) {
  await sleep(1000);
  ready = await fetch(`${server}/api/health`).then((response) => response.ok, () => false);
}

let created = false;
if (ready) {
  const response = await fetch(`${server}/api/auth/sign-up/email`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: new URL(NEXTAUTH_URL).origin },
    body: JSON.stringify({ name: "Admin", email: OWNER_EMAIL, password: OWNER_PASSWORD }),
  });
  created = response.ok;
  console.log(created ? "Created the first account." : `Karakeep refused the account: ${await response.text()}`);
} else {
  console.log("Karakeep didn't start.");
}

web.kill();
process.exit(created ? 0 : 1);
