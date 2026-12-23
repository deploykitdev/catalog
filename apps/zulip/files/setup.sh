#!/bin/bash
# Prepares the database, makes the organization and its owner the first time,
# and signs up for phone notifications if they are wanted.
set -euo pipefail

/sbin/entrypoint.sh app:init

if /sbin/entrypoint.sh app:managepy show_admins --realm=; then
    echo "The organization is already there."
else
    password_file=/tmp/admin-password
    install -m 600 -o zulip /dev/null "$password_file"
    printf '%s' "$ADMIN_PASSWORD" > "$password_file"
    /sbin/entrypoint.sh app:managepy create_realm --password-file "$password_file" Zulip "$ADMIN_EMAIL" Admin
fi

# Signing up again only updates the address and the contact. Zulip works
# without it, so a failure doesn't stop the deploy.
if [ "$PHONE_NOTIFICATIONS" = on ]; then
    # Zulip connects through a proxy of its own, which doesn't run in this container.
    crudini --set /etc/zulip/zulip.conf http_proxy host ""
    /sbin/entrypoint.sh app:managepy register_server --agree-to-terms-of-service ||
        echo "PHONE NOTIFICATIONS ARE NOT SET UP. The reason is above. The next deploy tries again."
fi
