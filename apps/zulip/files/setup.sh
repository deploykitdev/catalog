#!/bin/bash
# Prepares the database, then makes the organization and its owner the first time.
set -euo pipefail

/sbin/entrypoint.sh app:init

if /sbin/entrypoint.sh app:managepy show_admins --realm=; then
    echo "The organization is already there."
    exit 0
fi

password_file=/tmp/admin-password
install -m 600 -o zulip /dev/null "$password_file"
printf '%s' "$ADMIN_PASSWORD" > "$password_file"
/sbin/entrypoint.sh app:managepy create_realm --password-file "$password_file" Zulip "$ADMIN_EMAIL" Admin
