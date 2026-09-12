import React from "react";

const messages = [
  "SUDHAR MITRA MANDAL SARVAJANIK GANESHUTSAV",
  "ANDHERI CHA KRUPALU",
  "ZAGADE PADA, PUMPHOUSE, ANDHERI-EAST, MUMBAI-400093",
  "|~~~~~|",
  "सुधार मित्र मंडळ सार्वजनिक गणेशोत्सव",
  "अंधेरीचा कृपाळू",
  "झगडे चाळ, पंप हाऊस, अंधेरी पूर्व, मुंबई-४०००९३",
];

const line = messages.join("   •   ");

export default function AnnouncementBar() {
  return (
    <div
      className="relative w-full h-7 flex items-center overflow-hidden"
      style={{ background: "#2a1550" }}
    >
      <div className="marquee-track flex whitespace-nowrap">
        <span className="marquee-text text-xs sm:text-sm font-medium tracking-wide px-8" style={{ color: "var(--gold-light)" }}>
          {line}
        </span>
        <span className="marquee-text text-xs sm:text-sm font-medium tracking-wide px-8" style={{ color: "var(--gold-light)" }}>
          {line}
        </span>
      </div>
    </div>
  );
}
