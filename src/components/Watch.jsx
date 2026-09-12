import React from "react";
import { Youtube, Play } from "lucide-react";
import DotDivider from "./DotDivider";
import YouTubeIcon from "./YouTubeIcon";
import youtubeImage from "../assets/youtube.jpeg";

export default function Watch() {
  return (
    <>
      <DotDivider />

      <section className="pt-10 pb-14 px-6 sm:px-10">
        <h2
          className="font-display text-3xl sm:text-4xl tracking-[0.25em] text-center"
          style={{ color: "var(--deep-maroon)" }}
        >
          WATCH
        </h2>
        <div className="w-14 h-[3px] mx-auto mt-4 mb-9 rounded-full" style={{ background: "var(--royal-gold)" }} />

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10">
          {/* video card */}
          <a
            href="https://youtu.be/dE16bcTuh6U?si=qADYZkeFQx1N161E"
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-full lg:w-1/2 rounded-2xl overflow-hidden relative fade-up shadow-xl shrink-0"
            style={{ border: "1px solid rgba(212,175,55,0.4)" }}
          >
            <div
              className="relative h-56 sm:h-72 lg:h-80 flex items-end p-5"
              style={{
                backgroundImage: `url(${youtubeImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.75) 100%)" }}
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="transition-transform group-hover:scale-110 drop-shadow-2xl">
                  <YouTubeIcon size={80} />
                </div>
              </div>

              <div className="relative z-10 text-left">
                <p
                  className="font-display text-lg sm:text-2xl font-bold leading-tight"
                  style={{ color: "#FDF6E3", textShadow: "0 2px 10px rgba(0,0,0,0.7)" }}
                >
                  Visarjan of Andheri cha Krupalu
                </p>
                {/*<p className="text-sm sm:text-base mt-1" style={{ color: "var(--gold-light)" }}>
                  The Viral Commissioner &middot; President Talks
                </p>*/}
                <span
                  className="inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold"
                  style={{ background: "rgba(255,255,255,0.12)", color: "#fff" }}
                >
                  <Youtube size={14} /> Watch on YouTube
                </span>
              </div>
            </div>
          </a>

          {/* text column (desktop: right side, mobile: below) */}
          <div className="w-full lg:w-1/2 text-left fade-up">
            <h3
              className="font-display text-xl sm:text-2xl font-bold"
              style={{ color: "var(--deep-maroon)" }}
            >
              ANDHERICHAKRUPALU VISARJAN 2016
            </h3>
            <p
              className="mt-4 text-sm sm:text-base leading-relaxed"
              style={{ color: "#5c4a3a" }}
            >
              Witness the grand Ganpati Visarjan procession — a vibrant 
              celebration filled with devotion, music, and tradition
            </p>

            <a
              href="https://youtu.be/dE16bcTuh6U?si=qADYZkeFQx1N161E"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-md text-sm sm:text-base font-semibold shadow-lg transition-transform hover:scale-105"
              style={{ background: "var(--deep-maroon)", color: "#fff" }}
            >
              <Play size={16} fill="#fff" /> Watch on YouTube
            </a>
          </div>
        </div>
      </section>

      <DotDivider />
    </>
  );
}
