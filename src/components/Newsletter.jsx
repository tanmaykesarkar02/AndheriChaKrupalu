import React, { useState } from "react";

const stripTiles = [
  "linear-gradient(160deg,#0f2f3d,#2f7d8c)",
  "linear-gradient(160deg,#1c1c1c,#5c1024)",
  "linear-gradient(160deg,#101c2e,#3aa0b0)",
];

// Points at the Express server in /server. Set VITE_API_URL in a .env file
// at the project root if your server runs somewhere other than localhost:5000.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch(`${API_URL}/api/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setFeedback("You're subscribed! Check your inbox for a confirmation.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setFeedback(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <section className="px-5 sm:px-10 pb-2">
      <div
        className="mx-auto rounded-3xl px-6 sm:px-10 py-12 text-center fade-up"
        style={{ background: "#6B0033" }}
      >
        <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug" style={{ color: "#FDF6E3" }}>
          Subscribe to Our Newsletter
        </h2>
        <p className="mt-4 text-sm sm:text-base max-w-md mx-auto leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
          Stay informed about events, announcements, and important updates
          from the mandal.
        </p>

        <form className="mt-8 flex max-w-md mx-auto rounded-full overflow-hidden shadow-lg" onSubmit={handleSubmit}>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 min-w-0 px-5 py-3.5 text-sm sm:text-base outline-none"
            style={{ color: "#2a1550" }}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold shrink-0 transition-transform hover:scale-105 disabled:opacity-60 disabled:hover:scale-100"
            style={{ background: "var(--royal-gold)", color: "var(--night-navy)" }}
          >
            {status === "loading" ? "Subscribing..." : "Subscribe"}
          </button>
        </form>

        {feedback && (
          <p
            className="mt-4 text-sm"
            style={{ color: status === "error" ? "#f5a3a3" : "var(--gold-light)" }}
          >
            {feedback}
          </p>
        )}
      </div>

      {/*
      <div className="grid grid-cols-3 gap-2 mt-8">
        {stripTiles.map((g, i) => (
          <div key={i} className="aspect-[4/5] sm:aspect-square rounded-lg overflow-hidden" style={{ background: g }} />
        ))}
      </div>
      */}
    </section>
    
  );

}
