#!/usr/bin/env bash
# Apply database migrations on every deploy, but only once the app is installed.
#
# Easy!Appointments is installed through a web setup page that creates the admin
# account and the database schema together. A plain "console migrate" on an empty
# database would create the tables without an admin, and the setup page would then
# refuse to run. So this script migrates only when the "ea_users" table already
# exists, and otherwise leaves the database untouched for the setup page.
set -e

cd /var/www/html

# The console loads its database credentials from config.php, which the app image
# normally writes in its own entrypoint. This service overrides the entrypoint, so
# it writes the same file here from the environment.
cat >config.php <<EOF
<?php
class Config {
    const BASE_URL             = '${BASE_URL}';
    const LANGUAGE             = 'english';
    const DEBUG_MODE           = FALSE;
    const DB_HOST              = '${DB_HOST}';
    const DB_NAME              = '${DB_NAME}';
    const DB_USERNAME          = '${DB_USERNAME}';
    const DB_PASSWORD          = '${DB_PASSWORD}';
    const GOOGLE_SYNC_FEATURE  = FALSE;
    const GOOGLE_CLIENT_ID     = '';
    const GOOGLE_CLIENT_SECRET = '';
}
EOF

if php -r '$m = @mysqli_connect(getenv("DB_HOST"), getenv("DB_USERNAME"), getenv("DB_PASSWORD"), getenv("DB_NAME"), (int) (getenv("DB_PORT") ?: 3306)); if (!$m) { exit(2); } $r = mysqli_query($m, "SHOW TABLES LIKE \"ea_users\""); exit($r && $r->num_rows ? 0 : 1);'; then
    echo "Easy!Appointments is installed, applying database migrations."
    php index.php console migrate
else
    echo "Easy!Appointments is not installed yet, the setup page will create the database."
fi
