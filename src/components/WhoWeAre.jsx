import React from "react";
import emblemImg from "../assets/logo1.png";

export function WhoWeAreIntro() {
  return (
    <section className="text-center pt-12 pb-6 px-6">
      <h2
        className="font-display text-3xl sm:text-4xl tracking-[0.25em]"
        style={{ color: "var(--deep-maroon)" }}
      >
        WHO WE ARE
      </h2>
      <div className="w-14 h-[3px] mx-auto mt-4 rounded-full" style={{ background: "var(--royal-gold)" }} />
      {/*<p className="mt-5 max-w-md mx-auto text-sm leading-relaxed" style={{ color: "#5c4a3a" }}>
        For over three decades, our mandal has carried the devotion of
        Jogeshwari forward — one hand-painted banner, one crafted idol, and
        one festival at a time.
      </p>*/}
    </section>
  );
}

export function Crest() {
  return (
    <div className="flex flex-col items-center py-10 lg:py-0 shrink-0">
      <img
        src={emblemImg}
        alt="Andhericha Krupalu emblem"
        className="w-72 h-72 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] object-contain"
      />

      <p className="mt-6 text-sm tracking-wide" style={{ color: "#8a7561" }}>
        Est. 1989 &nbsp;·&nbsp; Andheri, Mumbai
      </p>
    </div>
  );
}

export default function WhoWeAre() {
  return (
    <>
      <WhoWeAreIntro />
      <section className="flex flex-col items-center py-10 lg:hidden">
        <Crest />
      </section>
    </>
  );
}
