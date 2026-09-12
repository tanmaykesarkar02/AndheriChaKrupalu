import React from "react";
import { Clock, MapPin } from "lucide-react";

export function EventCard() {
  return (
    <div
      className="w-full max-w-xl lg:max-w-none lg:flex-1 rounded-3xl shadow-2xl px-6 sm:px-9 py-8 fade-up"
      style={{ background: "#FFFDF8", border: "1px solid rgba(212,175,55,0.35)" }}
    >
      <span
        className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em]"
        style={{ background: "var(--night-navy)", color: "var(--gold-light)" }}
      >
        CELEBRATE WITH US
      </span>

      <h3
        className="font-display text-xl sm:text-2xl font-bold mt-4 leading-snug"
        style={{ color: "var(--night-navy)" }}
      >
        "Grand Ganesh Ji Aagman Andherichakrupalu" 2026 Celebration
      </h3>

      <div className="mt-6 space-y-4">
        <div className="flex items-start gap-4 rounded-xl px-4 py-4" style={{ border: "1px solid rgba(212,175,55,0.4)" }}>
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
            style={{ background: "var(--night-navy)" }}
          >
            <Clock size={16} style={{ color: "var(--gold-light)" }} />
          </span>
          <div>
            <p className="text-xs font-bold tracking-[0.15em] mb-1" style={{ color: "var(--saffron)" }}>
              TIME &amp; DATE
            </p>
            <p className="text-sm sm:text-base" style={{ color: "#3a2f1f" }}>
              13 September at 08:30 PM
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-xl px-4 py-4" style={{ border: "1px solid rgba(212,175,55,0.4)" }}>
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
            style={{ background: "var(--night-navy)" }}
          >
            <MapPin size={16} style={{ color: "var(--gold-light)" }} />
          </span>
          <div>
            <p className="text-xs font-bold tracking-[0.15em] mb-1" style={{ color: "var(--saffron)" }}>
              VENUE
            </p>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: "#3a2f1f" }}>
              AARVI ARTS, GANESH NAGAR NO.1 , ZAGADE PADA, PUMPHOUSE, JIJAMATA MARG, ANDHERI-EAST, MUMBAI-400093
            </p>
          </div>
        </div>
      </div>

      <a
        href="https://maps.app.goo.gl/StfM3majL9fGe9mb6"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-7 block w-full text-center py-3.5 rounded-full text-sm sm:text-base font-semibold shadow-lg transition-transform hover:scale-[1.02]"
        style={{ background: "var(--royal-gold)", color: "var(--night-navy)" }}
      >
        Get Directions
      </a>
    </div>
  );
}

export default function EventDetails() {
  return (
    <section className="relative pb-16 px-5 sm:px-10 z-20 lg:hidden">
      <div className="max-w-xl mx-auto">
        <EventCard />
      </div>
    </section>
  );
}
