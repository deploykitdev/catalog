# Starts the backend. Registration is closed, so a new Penpot also gets its first account here.
done=/opt/data/assets/.first-account

make_first_account() {
  # Penpot answers a few seconds after it starts, so try until it does.
  until python3 manage.py search-profile -e '%' 2>&1 | grep -q @ ||
    python3 manage.py create-profile -e "$ACCOUNT_EMAIL" -n "${ACCOUNT_EMAIL%%@*}" -p "$ACCOUNT_PASSWORD" >/dev/null 2>&1; do
    sleep 2
  done
  touch "$done"
}

[ -f "$done" ] || make_first_account &

# Without this, answers to its emails go to an address at example.com.
export PENPOT_SMTP_DEFAULT_REPLY_TO="$PENPOT_SMTP_DEFAULT_FROM"
exec bash run.sh
