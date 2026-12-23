HeyForm makes forms, surveys and quizzes that ask one question at a time, and collects the answers.

## What it does

- Build forms from many kinds of questions, including ratings, dates, signatures and file uploads.
- Show different questions depending on earlier answers.
- Share a form by link, or put it on your own site.
- See the answers in a table with a report and completion rates, and export them to CSV.
- Work on forms together, in shared workspaces and projects.
- Email each answer to you, or send it to another app with a webhook.

## Good to know

- Anyone who can open the site can make an account, and publish forms on your domain, until you change "Who can sign up". After that, only people you invite by email can.
- HeyForm works without email, but then you can't invite people to your workspace, and nobody can reset a forgotten password or delete a workspace or an account.
- If you don't set up email, turn off email notifications in each form's settings. Otherwise HeyForm keeps a copy of every answer, as an email it couldn't send, even after you delete the answer.
- The database, MongoDB, needs a processor with AVX, or ARMv8.2-A on ARM. Some older servers and cheap virtual ones lack it, and so does a Raspberry Pi 4. HeyForm won't start there.
- People who fill in a form don't need an account. HeyForm keeps their IP address with their answers.
- Files can be up to 10 MB each. Anyone who has a file's link can open it, without logging in.
- There is no paid license to unlock, and you can take HeyForm's badge off your forms. But custom domains and the integrations with Slack, Notion and Airtable, which HeyForm's docs describe, aren't in this version. Webhooks are.
- Payments, Google Sheets, AI and logging in with another service need keys that this entry doesn't ask for.
- HeyForm sends no usage reports. It does ask GitHub for new versions and templates, and Gravatar for people's pictures. Forms load a style sheet from Cloudflare's cdnjs, and a new form starts with a photo from Unsplash until you change it.
