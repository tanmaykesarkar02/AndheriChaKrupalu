import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { pool } from "./db.js";
import { transporter } from "./mailer.js";

// Load .env from this file's own folder (server/), no matter which
// directory the "npm start" command was actually run from.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env") });

if (!process.env.DB_PASSWORD && !process.env.DB_USER) {
  console.warn(
    "\n⚠️  DB_USER/DB_PASSWORD are empty — server/.env was not found or not read.\n" +
    "    Make sure a file literally named '.env' (not '.env.example' or '.env.txt')\n" +
    "    exists directly inside the server folder.\n"
  );
}

const app = express();
app.use(cors());
app.use(express.json());

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Called by the "Subscribe to Our Newsletter" form on the website.
 * Saves the email into the MySQL `subscribers` table.
 */
app.post("/api/subscribe", async (req, res) => {
  const { email } = req.body || {};

  if (!email || !EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
  }

  try {
    await pool.query(
      "INSERT INTO subscribers (email) VALUES (?) ON DUPLICATE KEY UPDATE is_active = 1",
      [email]
    );

    // send a short welcome confirmation (optional but nice UX)
    transporter
      .sendMail({
        from: process.env.FROM_EMAIL,
        to: email,
        subject: "You're subscribed — Andherichakrupalu",
        text: "Thank you for subscribing! You'll now receive event announcements and updates from Andherichakrupalu mandal directly in your inbox.",
      })
      .catch((err) => console.error("Welcome email failed to send:", err.message));

    return res.json({ ok: true, message: "Subscribed successfully." });
  } catch (err) {
    console.error("Subscribe error:", err);
    return res.status(500).json({ ok: false, error: "Something went wrong. Please try again." });
  }
});

/**
 * Admin-only: broadcast an update to every active subscriber.
 * Requires the ADMIN_API_KEY in the x-api-key header.
 * Called by server/sendUpdate.js, or by any admin tool you build later.
 */
app.post("/api/send-update", async (req, res) => {
  if (req.headers["x-api-key"] !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ ok: false, error: "Unauthorized." });
  }

  const { subject, message } = req.body || {};
  if (!subject || !message) {
    return res.status(400).json({ ok: false, error: "subject and message are required." });
  }

  try {
    const [rows] = await pool.query(
      "SELECT email FROM subscribers WHERE is_active = 1"
    );

    if (rows.length === 0) {
      return res.json({ ok: true, sent: 0, message: "No active subscribers yet." });
    }

    const emails = rows.map((r) => r.email);

    // BCC everyone in one send so no subscriber sees anyone else's address
    await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: process.env.FROM_EMAIL, // sender as the visible "to"
      bcc: emails,
      subject,
      text: message,
    });

    return res.json({ ok: true, sent: emails.length });
  } catch (err) {
    console.error("Send-update error:", err);
    return res.status(500).json({ ok: false, error: "Failed to send update." });
  }
});

app.get("/api/health", (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
