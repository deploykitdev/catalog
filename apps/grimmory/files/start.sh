#!/bin/sh
# Starts Grimmory, but never without its first account, and with a library to upload to.
#
# Until there is an account, whoever opens the site first chooses the admin's name and password. So
# the first time, this runs Grimmory where only this container can reach it. Through Grimmory's own
# API it makes the account "admin" with the generated password, and the library "Ebooks". Only then
# does it start Grimmory for everyone.
#
# $done_file is written last. If the first start is interrupted, the next one looks at what is there
# and does the rest. Once the file exists none of this runs again, so a library that somebody
# renamed or deleted doesn't come back.
set -eu

done_file=/app/data/.deploykit-setup-done
password=$ADMIN_PASSWORD
unset ADMIN_PASSWORD

# Each library needs a folder of its own, and Grimmory can't make folders.
mkdir -p /books/ebooks /books/documents /books/comics

run() {
  # The image's own command.
  exec java --enable-native-access=ALL-UNNAMED --enable-preview -XX:-UseBASE64Intrinsics -jar /app/app.jar
}

api=http://127.0.0.1:6061/api/v1

get() {
  wget -q -O - --header "Authorization: Bearer $token" "$api$1"
}

post() {
  wget -q -O - --header 'Content-Type: application/json' --header "Authorization: Bearer $token" --post-data "$2" "$api$1"
}

fail() {
  echo "$1, so Grimmory is not started." >&2
  kill "$pid" 2>/dev/null || true
  exit 1
}

if [ ! -e "$done_file" ]; then
  (
    export SERVER_ADDRESS=127.0.0.1 SERVER_PORT=6061
    run
  ) &
  pid=$!
  trap 'kill "$pid" 2>/dev/null; wait "$pid"; exit 1' TERM INT

  token=
  until status=$(get /setup/status 2>/dev/null); do
    kill -0 "$pid" 2>/dev/null || fail "Grimmory stopped before it could be set up"
    sleep 1
  done

  # "data" is true once any account exists.
  case $status in
    *'"data":true'*) ;;
    *)
      post /setup "{\"username\":\"admin\",\"name\":\"Admin\",\"email\":\"admin@example.com\",\"password\":\"$password\"}" >/dev/null ||
        fail "The first account could not be made"
      ;;
  esac

  # A database with another password in it was in use before, so it is left as it is.
  login=$(post /auth/login "{\"username\":\"admin\",\"password\":\"$password\"}" 2>&1) || case $login in
    *' 401'*) login= ;;
    *) fail "The first library could not be made" ;;
  esac

  if [ -n "$login" ]; then
    token=$(echo "$login" | sed -n 's/.*"accessToken":"\([^"]*\)".*/\1/p')
    libraries=$(get /libraries) || fail "The first library could not be made"
    if [ "$libraries" = "[]" ]; then
      # Without "watch", uploaded books don't show up until somebody rescans the library.
      post /libraries '{
        "name": "Ebooks", "icon": "book-open", "iconType": "LUCIDE",
        "paths": [{"path": "/books/ebooks"}], "watch": true,
        "formatPriority": ["EPUB", "PDF", "CBX", "MOBI", "AZW3", "FB2", "AUDIOBOOK"], "allowedFormats": [],
        "metadataSource": "EMBEDDED", "organizationMode": "BOOK_PER_FILE"
      }' >/dev/null || fail "The first library could not be made"
    fi
    post /auth/logout '{}' >/dev/null || fail "The setup could not log out"
  fi

  kill "$pid"
  wait "$pid" || true
  trap - TERM INT
  touch "$done_file"
fi

run
