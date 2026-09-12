import React from "react";
import banner2 from "../assets/welcome.jpeg";

export function PosterCard() {
  return (
    <div
      className="relative w-full max-w-xl lg:max-w-none lg:flex-1 rounded-3xl overflow-hidden border fade-up"
      style={{ borderColor: "var(--royal-gold)" }}
    >
      <img
        src={banner2}
        alt="Andhericha Krupalu — Bhavya Aagman Utsav"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export default function FestivalPoster() {
  return (
    <section className="px-6 sm:px-16 pb-16 lg:hidden">
      <div className="max-w-xl mx-auto">
        <PosterCard />
      </div>
    </section>
  );
}