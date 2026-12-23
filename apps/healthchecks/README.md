Healthchecks tells you when a backup, a cron job or any other scheduled task didn't run. The task requests an address of its own each time it finishes, and you get an alert when that request doesn't come in time.

## What it does

- Watches each job on a cron schedule or a simple interval, with some time to spare before the alert.
- Takes signals for start and failure too, so you see how long a run took, and keeps the output you send along.
- Alerts through webhooks, email, Slack, ntfy, Gotify, Microsoft Teams, PagerDuty and others.
- Keeps a log for each check, and makes badges that show its status.

## Healthchecks or Uptime Kuma

Uptime Kuma goes and looks at your sites and services to see if they answer. Healthchecks waits to hear from your jobs, which often have no address to look at. Uptime Kuma's push monitors do a simple version of this, without cron schedules or run times. It has status pages, and Healthchecks doesn't.

## Good to know

- Your account is made for you, and nobody can register. Invite people in a project's settings.
- If you leave the email settings empty, add another way to be alerted under Integrations. Don't add email there: it can't be sent, and it can stop the other alerts of the same check.
- If you set up email later, add the Email integration and turn on reports in your account yourself.
- Without email, the pages to change your password and to turn on two-factor login fail. Change your password under Account, Site Administration instead. That is also where you set one for a person you invited, since they get no message.
- Discord, Telegram, Pushover and many more work through Apprise, which you turn on in the app's settings. Healthchecks' own versions of them, with SMS and phone calls, aren't set up here.
- Checks can't be pinged by email here, so ignore the address that ends in `@localhost` on a check's page.
- The log keeps the last 100 pings of each check, with up to 10 kB of output each. You can raise the 100 in Site Administration, under Profiles.
- Run it on a different server from the jobs it watches. If they share one, both go down together and no alert is sent.
