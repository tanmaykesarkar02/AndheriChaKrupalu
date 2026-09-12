// Usage:
//   node sendUpdate.js "Subject line here" "The message body goes here."
//
// This calls the running server's /api/send-update endpoint, which pulls
// every subscriber's email out of MySQL and emails them all.
// Make sure the server (npm start) is already running before you run this.

import dotenv from "dotenv";
dotenv.config();

const [, , subject, message] = process.argv;

if (!subject || !message) {
  console.error('Usage: npm run send-update -- "Subject" "Message body"');
  process.exit(1);
}

const PORT = process.env.PORT || 5000;

const res = await fetch(`http://localhost:${PORT}/api/send-update`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": process.env.ADMIN_API_KEY,
  },
  body: JSON.stringify({ subject, message }),
});

const data = await res.json();

if (!res.ok) {
  console.error("Failed:", data.error || data);
  process.exit(1);
}

console.log(`✅ Sent to ${data.sent} subscriber(s).`);
