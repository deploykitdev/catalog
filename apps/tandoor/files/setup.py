# Does what Tandoor's setup page does, which is open to whoever finds it first.
# It runs on every deploy: the first time it makes the admin, later it only updates the database.
import os
import sys

sys.path.insert(0, "/opt/recipes")
os.environ["DJANGO_SETTINGS_MODULE"] = "recipes.settings"

import django

django.setup()

from allauth.account.models import EmailAddress
from django.contrib.auth.models import User
from django.contrib.sites.models import Site
from django.core.management import call_command
from django.db import transaction
from django_scopes import scopes_disabled

from cookbook.helper.permission_helper import create_space_for_user
from cookbook.models import Household

call_command("migrate", interactive=False)

# Emails are signed with this, and would say "example.com".
Site.objects.update(name="Tandoor Recipes", domain=os.environ["HOST"])

if not User.objects.exists():
    with transaction.atomic(), scopes_disabled():
        admin = User.objects.create_superuser("admin", password=os.environ["ADMIN_PASSWORD"])
        # The address the setup page gives too, since Tandoor expects one.
        EmailAddress.objects.create(user=admin, email="admin@default-adminmail.tandoor", primary=True, verified=True)
        # Recipes belong to a space, and meal plans and shopping lists to a household in it.
        membership = create_space_for_user(admin, "Recipes")
        membership.household = Household.objects.create(name="Home", space=membership.space)
        membership.save()
    print("Made the admin's account.")
