import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import banner2 from "../assets/welcome1.jpeg";

export default function WelcomeModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 400);
    return () => clearTimeout(t);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      style={{ background: "rgba(10,6,20,0.7)", backdropFilter: "blur(2px)" }}
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-sm fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* close button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center shadow-lg"
          style={{ background: "#fff", color: "var(--night-navy)" }}
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {/* poster card */}
        <div
          className="relative rounded-2xl overflow-hidden shadow-2xl border"
          style={{ borderColor: "var(--royal-gold)" }}
        >
          <img
            src={banner2}
            alt="Andhericha Krupalu — Bhavya Aagman Utsav"
            className="w-full h-auto block"
          />
        </div>

        <a
          href="#"
          className="block text-center mt-4 text-sm font-semibold"
          style={{ color: "var(--gold-light)" }}
        >
         {/* Read more &rarr;*/}
        </a>
      </div>
    </div>
  );
}