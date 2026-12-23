"""Starts changedetection.io, but never without a password.

The app is open to everyone until its settings hold one, so this puts the generated password there first.
A password that was chosen in the settings is left as it is.
"""
import json
import os
import sys

DATA = "/datastore"
password = os.environ.pop("PASSWORD")


def is_protected():
    # The app's own way to reset a forgotten password: it would remove it, and then start open.
    if os.path.exists(f"{DATA}/removepassword.lock"):
        return False
    try:
        with open(f"{DATA}/changedetection.json", encoding="utf-8") as settings:
            return bool(json.load(settings)["settings"]["application"].get("password"))
    except FileNotFoundError:
        return False


if not is_protected():
    sys.path.insert(0, "/app")
    from changedetectionio import __version__
    from changedetectionio.forms import SaltyPasswordField
    from changedetectionio.store import ChangeDetectionStore

    store = ChangeDetectionStore(datastore_path=DATA, include_default_watches=False, version_tag=__version__)
    store.data["settings"]["application"]["password"] = SaltyPasswordField.build_password(None, password)
    store.commit()

    # commit() only logs an error, for example when the disk is full.
    if not is_protected():
        sys.exit("The password could not be saved, so changedetection.io is not started.")

os.execv(sys.executable, [sys.executable, "/app/changedetection.py", "-d", DATA])
