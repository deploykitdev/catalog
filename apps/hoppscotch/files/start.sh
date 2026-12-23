#!/bin/sh
# Works out what Hoppscotch needs to know from its own address, then starts it.
set -e

# Live updates use the same address, with ws:// or wss://.
export VITE_BACKEND_WS_URL="ws${VITE_BASE_URL#http}/backend/graphql"

# The desktop app calls the API from an origin named after the domain:
# app://hoppscotch_example_com, or http://app.hoppscotch_example_com on Windows.
bundle=$(printf %s "${VITE_BASE_URL#*://}" | tr 'A-Z.:-' 'a-z___')
export WHITELISTED_ORIGINS="$VITE_BASE_URL,app://$bundle,http://app.$bundle"

# Requests are limited per address, so Caddy has to pass on the visitor's
# address instead of the one of the proxy in front of it.
caddyfile=/etc/caddy/aio-subpath-access.Caddyfile
grep -q trusted_proxies "$caddyfile" ||
  sed -i '1s/^{$/{\n\tservers {\n\t\ttrusted_proxies static private_ranges\n\t}/' "$caddyfile"

exec node /usr/src/app/aio_run.mjs
