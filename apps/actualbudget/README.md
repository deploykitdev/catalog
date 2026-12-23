Actual Budget helps a household plan its money. You divide what you have over categories such as food and rent, and see what is left in each as you spend.

## What it does

- Keeps your bank accounts, cards and cash in one place, with every payment in a category.
- Imports files from your bank in the CSV, QIF, OFX, QFX and CAMT formats, and budgets from YNAB.
- Shows where your money goes with reports, and plans the payments that come back every month.
- Keeps your devices in sync, and works without a connection until you are back online.

## Good to know

- One password opens every budget, and it is made for you. To choose your own, open a budget, click "Server online" and then "Change password". Separate accounts for other people only work with a login provider of your own that supports OpenID.
- If you forget a password you chose, run `node scripts/reset-password.js` in the app's container to set a new one.
- After five wrong passwords, your address has to wait up to 15 minutes.
- It only works over HTTPS. Over plain HTTP it stops with an error, and the way around it that the page offers can lose data.
- Connecting a bank is optional. You need your own account with an outside service, whose keys you enter in the settings under Bank Sync: SimpleFIN for North America (paid), Enable Banking for Europe, Akahu for New Zealand or Pluggy.ai for Brazil. GoCardless takes no new customers. That service sees your bank data, and Actual only fetches new payments while you have it open.
- You can encrypt a budget with a second password, so that the server can't read it, but nobody can recover the budget if you lose that password and every device that has it open. The keys for connecting a bank aren't encrypted.
- Every browser you use keeps a full copy of the budget, so only log in on devices you trust.
- Your browser asks GitHub for new versions and news about Actual. You can turn both off in the settings.
- A new browser loads the whole app at once. If you set up several in the same minute, the last can be refused: wait a minute and reload.
- It doesn't send email. Everything is in one volume.
