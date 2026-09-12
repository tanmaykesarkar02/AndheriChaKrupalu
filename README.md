# Andherichakrupalu — Website + Newsletter

## What's in here

```
src/                  <- the React website (Vite)
server/               <- Node/Express API: saves emails to MySQL and sends updates
```

The "Subscribe to Our Newsletter" form on the site calls the server, which
saves the email into a MySQL table. When you want to announce something
new, you run one command and it emails everyone in that table.

---

## 1. Set up MySQL (via MySQL Workbench)

1. Open MySQL Workbench, connect to your local MySQL server.
2. Open `server/schema.sql` (File → Open SQL Script...) and run it
   (the lightning-bolt "Execute" button). This creates a database called
   `andherichakrupalu` with a `subscribers` table.
3. That's it — no need to add rows manually, the website will fill this
   table as people subscribe.

## 2. Set up email sending

You need an SMTP account to actually send emails. Easiest option: Gmail.

1. Turn on 2-Step Verification on the Gmail account you want to send from.
2. Go to Google Account → Security → **App Passwords**, create one for
   "Mail", and copy the 16-character password it gives you.
3. You'll use that (not your normal Gmail password) in the next step.

(Any other provider — Outlook, Zoho, SendGrid's SMTP, etc. — works too,
just use that provider's SMTP host/port/username/password instead.)

## 3. Configure the server

```
cd server
cp .env.example .env
```

Open `server/.env` and fill in:
- `DB_USER` / `DB_PASSWORD` — your MySQL Workbench login
- `SMTP_USER` / `SMTP_PASSWORD` — your email + the app password from step 2
- `ADMIN_API_KEY` — make up any long random string (this protects the
  "send update to everyone" endpoint from strangers)

Then install and start it:

```
npm install
npm start
```

You should see `Server running on http://localhost:5000`. Leave this
running in its own terminal.

## 4. Run the website

In a **second** terminal, from the project root:

```
npm install
npm run dev
```

Open the printed localhost URL. Try subscribing with a real email in the
newsletter section — you should get a confirmation email, and a row
should appear in the `subscribers` table (check it in MySQL Workbench:
`SELECT * FROM andherichakrupalu.subscribers;`).

## 5. Send an update to everyone

Whenever you have news (a new event, a schedule change, anything), with
the server still running, from the `server` folder run:

```
npm run send-update -- "Grand Arrival Ceremony — 30th August" "Join us Sunday 30th August at 11:00 AM for the Grand Arrival Ceremony. Departure from Kalagandha Arts, Parel Workshop, and welcome celebrations begin 6:00 PM at S.V. Road, Jogeshwari West."
```

This pulls every subscribed email out of MySQL and sends them all that
message (BCC'd, so no one sees anyone else's address).

---

## Notes

- The frontend reads the server's address from `VITE_API_URL` (see
  `.env.example` at the project root) — only needed if your server isn't
  on `localhost:5000`.
- `is_active` in the `subscribers` table lets you deactivate an address
  later (e.g. `UPDATE subscribers SET is_active = 0 WHERE email = '...'`)
  without deleting their history.
- This is a minimal setup — for production you'd want things like rate
  limiting on `/api/subscribe`, an unsubscribe link in emails, and hosting
  the server somewhere persistent (Railway, Render, etc.) instead of your
  own machine.
