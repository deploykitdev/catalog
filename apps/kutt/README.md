Kutt turns long addresses into short ones on your own domain, and counts how often each is opened.

## What it does

- Makes short links with a random or chosen ending, and a description, a password or an expiry date if you want.
- Shows each link's visits over time, with the visitors' countries, browsers and the sites they came from.
- Gives each person their own links, and lets the admin manage everyone's.
- Has an API for making and managing links from other tools.

## Good to know

- The domain you give it is the one in your short links, so pick a short one.
- Only people with an account can make links, and only the admin can create accounts. A shortener that is open to everyone soon gets used for spam.
- After you create the admin account, Kutt shows the login page. Log in with the email address and password you just chose.
- It works without email, but then nobody can reset a forgotten password or change their email address.
- Don't use it to hide something. Short links can be guessed, and Kutt doesn't limit how often someone tries a link's password.
- When a link expires, Kutt deletes it together with its statistics.
- It doesn't store visitors' IP addresses. It only uses them to look up the country, in a list that comes with Kutt.
- People can add domains of their own in the settings, but Kutt doesn't set them up. Each one also has to reach this app over HTTPS.
- Over HTTPS, Kutt tells browsers to use only HTTPS for its domain and every subdomain below it, for six months.
- Everything is in an SQLite database in one volume. A second volume, `custom`, is for your own styles and images.
