# Makes the first account, before the server that visitors reach has started.
set -euo pipefail

# On an empty database this fails, loudly.
if immich-admin list-users 2>/dev/null | grep -q 'isAdmin: true'; then
  echo "There is an account already."
  exit 0
fi

# This one listens inside its own container only, and is gone once the account is there.
export IMMICH_HOST=127.0.0.1 IMMICH_WORKERS_INCLUDE=api IMMICH_ALLOW_SETUP=true
start.sh &
server=$!
until curl -fs -o /dev/null http://127.0.0.1:2283/api/server/ping; do
  kill -0 "$server"
  sleep 1
done

node --input-type=module -e '
  const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
  const response = await fetch("http://127.0.0.1:2283/api/auth/admin-sign-up", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Admin", email, password }),
  });
  if (!response.ok) throw new Error(`Immich did not make the account: ${await response.text()}`);
'
echo "The first account is made."

kill "$server"
wait "$server" || true
