import React from "react";
import { Calendar, Flag, MapPin } from "lucide-react";

const upcomingRows = [
  {
    icon: <Calendar size={18} style={{ color: "var(--saffron)" }} />,
    label: "DATE",
    value: "Sunday, 13th September 2026",
  },
  {
    icon: <MapPin size={18} style={{ color: "var(--saffron)" }} />,
    label: "WELCOME & JOIN US FROM",
    value: "08:30 PM",
    desc: "AARVI ARTS ,GANESH NAGAR NO.1 , ZAGADE PADA, PUMPHOUSE, JIJAMATA MARG, ANDHERI-EAST, MUMBAI-400093",
  },
];

export default function EventTable() {
  return (
    <section className="pt-4 pb-16 px-6">
      <div className="text-center">
        <h2
          className="font-display text-3xl sm:text-4xl tracking-[0.25em]"
          style={{ color: "var(--deep-maroon)" }}
        >
          EVENT TABLE
        </h2>
        <div className="w-14 h-[3px] mx-auto mt-4 rounded-full" style={{ background: "var(--royal-gold)" }} />
        <p className="mt-5 text-sm sm:text-base" style={{ color: "#8a7561" }}>
          Our schedule is updated regularly.
        </p>
      </div>

      <div className="max-w-7xl mx-auto mt-10 lg:grid lg:grid-cols-3 lg:gap-8 lg:items-start">
      {/* PAST */}
      <div
        className="max-w-xl mx-auto lg:max-w-none rounded-2xl overflow-hidden fade-up"
        style={{ background: "#F1EEFB", border: "1px solid rgba(90,60,180,0.15)" }}
      >
        <div className="px-6 pt-6 pb-5">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
            style={{ background: "#E1DAF7", color: "#5B3FBF" }}
          >
            Past
          </span>
          <p className="mt-3 text-sm sm:text-base" style={{ color: "#5B3FBF" }}>
            Previous events
          </p>
        </div>

        <div className="bg-white mx-1 mb-1 rounded-xl">
          <div className="px-6 py-5" style={{ color: "#4a4a4a" }}>
            <p className="text-sm sm:text-base">Ganesh Visarjan 2025, Tuesday, September 17</p>
          </div>
        </div>
      </div>

      {/* NOTIFY */}
      <div
        className="max-w-xl mx-auto lg:max-w-none mt-4 lg:mt-0 rounded-2xl px-6 py-5 fade-up"
        style={{ background: "#FBF4F4", border: "1px solid rgba(200,80,90,0.25)" }}
      >
        <span
          className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
          style={{ background: "#F6DEE0", color: "#B23A48" }}
        >
          Current
        </span>
        <p className="text-sm sm:text-base" style={{ color: "#5c4a3a" }}>
          We will notify you soon.
        </p>
      </div>

      {/* UPCOMING */}
      <div
        className="max-w-xl mx-auto lg:max-w-none mt-10 lg:mt-0 rounded-2xl overflow-hidden fade-up"
        style={{ border: "1px solid rgba(70,140,90,0.2)" }}
      >
        <div className="px-6 pt-6 pb-5" style={{ background: "#E9F6EC" }}>
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
            style={{ background: "#D3EFDA", color: "#2E7D46" }}
          >
            Upcoming
          </span>
          <p className="mt-3 text-sm sm:text-base font-medium" style={{ color: "#2E7D46" }}>
            Coming up
          </p>
        </div>

        <div className="bg-white px-6 py-8">
          <h3
            className="font-display text-xl sm:text-2xl font-bold text-center mb-7"
            style={{ color: "var(--night-navy)" }}
          >
            🥁 Grand Arrival Ceremony 🥁
          </h3>

          <div className="relative pl-5">
            <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full" style={{ background: "var(--royal-gold)" }} />
            <div className="rounded-2xl p-3 space-y-3" style={{ background: "#F3F1FB" }}>
              {upcomingRows.map((row) => (
                <div key={row.label} className="flex items-start gap-4 bg-white rounded-xl px-4 py-4">
                  <span
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "var(--gold-light)" }}
                  >
                    {row.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-[0.12em] mb-1" style={{ color: "var(--saffron)" }}>
                      {row.label}
                    </p>
                    <p className="text-base sm:text-lg font-semibold" style={{ color: "var(--night-navy)" }}>
                      {row.value}
                    </p>
                    {row.desc && (
                      <p className="text-xs sm:text-sm mt-1 leading-relaxed" style={{ color: "#6b6b6b" }}>
                        {row.desc}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl px-5 py-4" style={{ background: "#FBF6E9", border: "1px solid rgba(212,175,55,0.4)" }}>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--night-navy)" }}>
              Get ready to welcome our 'अंधेरीचा कृपाळू' amidst the beats of dhol-tasha
              and a sea of devotees.
            </p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
