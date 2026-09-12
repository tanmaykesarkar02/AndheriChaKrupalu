import React from "react";

export default function DotDivider() {
  return (
    <div className="w-full flex items-center gap-3 px-6 sm:px-14 py-4" style={{ background: "var(--cream)" }}>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, var(--royal-gold))" }} />
      <svg
        width="100%"
        height="26"
        viewBox="0 0 400 30"
        preserveAspectRatio="none"
        className="flex-[3] max-w-md"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 15 C 25 -2, 42 32, 68 15 C 80 5, 90 25 103 15 C 112 8, 120 20 133 15 C 148 8 163 22 190 15"
          stroke="var(--royal-gold)"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M400 15 C 375 -2, 358 32, 332 15 C 320 5, 310 25 297 15 C 288 8, 280 20 267 15 C 252 8 237 22 210 15"
          stroke="var(--royal-gold)"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <rect
          x="193"
          y="8"
          width="14"
          height="14"
          transform="rotate(45 200 15)"
          fill="var(--royal-gold)"
        />
      </svg>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, var(--royal-gold))" }} />
    </div>
  );
}
