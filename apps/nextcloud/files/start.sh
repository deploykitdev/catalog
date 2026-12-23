#!/bin/sh
set -e

# The address without its scheme. With this host Nextcloud answers at any domain
# it is given. Its list of trusted domains is only written on the first start, so
# it would refuse a domain that is changed later.
export OVERWRITEHOST="${OVERWRITECLIURL#*://}"

# The image updates the database only right after it copies new code. If that was
# interrupted, finish it here and turn off the maintenance mode it left behind.
# Otherwise this changes nothing. "occ upgrade" fails if someone turned on
# maintenance mode themselves, so that stays on.
if [ -f /var/www/html/config/config.php ]; then
    su -p www-data -s /bin/sh -c 'cd /var/www/html && php occ upgrade && php occ maintenance:mode --off' || true
fi

# Apache makes some redirects of its own, such as the one calendar apps follow to
# find their server. They need the public address too.
sed -i "s|#ServerName .*|ServerName $OVERWRITECLIURL|" /etc/apache2/sites-available/000-default.conf

exec /entrypoint.sh "$@" -c "UseCanonicalName On"
