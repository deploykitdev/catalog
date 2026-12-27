# Makes the owner's account before the site opens, because ConvertX gives the
# first account to whoever comes first and has no command to make one. This
# starts ConvertX in a container of its own, on a temporary database, and signs
# up there the way the website does. The database is moved into place in one
# step, so an interrupted start leaves nothing behind and the next one begins
# again. Once there is a database, this does nothing.
import json
import os
import sqlite3
import subprocess
import sys
import time
import urllib.error
import urllib.request

DATABASE = "/app/data/mydb.sqlite"
NEW_DATABASE = "/app/data/new-mydb.sqlite"
TEMPORARY = "/tmp/create-owner.sqlite"
SERVER = "http://127.0.0.1:3000"

email = os.environ.pop("OWNER_EMAIL")
password = os.environ.pop("OWNER_PASSWORD")

if os.path.exists(DATABASE):
    print("There is a database already.")
    sys.exit()


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def request(path, body=None):
    data = json.dumps(body).encode() if body else None
    headers = {"Content-Type": "application/json"}
    opener = urllib.request.build_opener(NoRedirect)
    try:
        return opener.open(urllib.request.Request(SERVER + path, data, headers), timeout=10).status
    except urllib.error.HTTPError as error:
        return error.code
    except OSError:
        return None


for leftover in (TEMPORARY, TEMPORARY + "-wal", TEMPORARY + "-shm", NEW_DATABASE):
    if os.path.exists(leftover):
        os.remove(leftover)

convertx = subprocess.Popen(["/app/convertx"], env={**os.environ, "DB_PATH": TEMPORARY})
try:
    deadline = time.monotonic() + 120
    while request("/healthcheck") != 200:
        if convertx.poll() is not None or time.monotonic() > deadline:
            sys.exit("ConvertX didn't start, so the account wasn't made.")
        time.sleep(0.5)
    request("/register", {"email": email, "password": password})
finally:
    convertx.terminate()
    convertx.wait()

source = sqlite3.connect(TEMPORARY)
if source.execute("select email from users").fetchall() != [(email,)]:
    sys.exit("ConvertX refused the account.")
target = sqlite3.connect(NEW_DATABASE)
source.backup(target)
target.close()
source.close()
os.replace(NEW_DATABASE, DATABASE)
print("Made the owner's account.")
