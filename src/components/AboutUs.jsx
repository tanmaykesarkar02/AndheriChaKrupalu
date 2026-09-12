import React from "react";
import { Instagram, Youtube, Home, Mail, ExternalLink } from "lucide-react";
import mapLocationImg from "../assets/map-location.png";
import youtubeIcon from "../assets/youtubeicon.webp";

export default function AboutUs() {
  return (
    <footer id="about" className="scroll-mt-20" style={{ background: "#6B0033" }}>
      <div className="px-6 sm:px-10 pt-14 pb-10 max-w-2xl mx-auto lg:max-w-7xl lg:grid lg:grid-cols-3 lg:gap-12">
        <div>
          <h3 className="font-display text-2xl tracking-[0.2em]" style={{ color: "#FDF6E3" }}>
            ABOUT US
          </h3>
          <p className="mt-5 text-sm sm:text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.75)" }}>
            <span className="font-semibold" style={{ color: "#FDF6E3" }}>
              "Andherichakrupalu"
            </span>{" "}
            was established way back in the year 1989, 37 years ago, by the
            local resident and devotee of Ganpati Ji.
          </p>

          <div className="h-px w-full my-7 lg:hidden" style={{ background: "rgba(212,175,55,0.3)" }} />

          <div className="flex gap-3 mt-7">
            <a
              href="https://www.youtube.com/@sudharmitramandal"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "#FF0000" }}
            >
              <img src={youtubeIcon} alt="YouTube" className="w-15 h-15" />
            </a>
            <a
              href="https://www.instagram.com/andherichakrupalu"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background: "radial-gradient(circle at 30% 110%, #fdf497, #fd5949 45%, #d6249f 65%, #285AEB 100%)",
              }}
            >
              <Instagram size={18} style={{ color: "#fff" }} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-2xl tracking-[0.2em] mt-10 lg:mt-0" style={{ color: "#FDF6E3" }}>
            GET IN TOUCH
          </h3>

          <div className="mt-6 flex items-start gap-3">
            <Home size={18} className="mt-0.5 shrink-0" style={{ color: "var(--gold-light)" }} />
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>
              <span className="font-semibold" style={{ color: "#FDF6E3" }}>
                Sudhar Mitra Mandal
              </span>{" "}
              GANESH NAGAR NO.1 , ZAGADE PADA, PUMPHOUSE, JIJAMATA MARG, ANDHERI-EAST, MUMBAI-400093
            </p>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <Mail size={18} className="shrink-0" style={{ color: "var(--gold-light)" }} />
            <a href="mailto:andherichakrupalu@gmail.com" className="text-sm sm:text-base underline" style={{ color: "rgba(255,255,255,0.85)" }}>
              sudharmitramandal@gmail.com
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-2xl tracking-[0.2em] mt-10 lg:mt-0 mb-5" style={{ color: "#FDF6E3" }}>
            DIRECTION
          </h3>

          <a
            href="https://maps.app.goo.gl/StfM3majL9fGe9mb6"
            target="_blank"
            rel="noopener noreferrer"
            className="relative block rounded-xl overflow-hidden h-56"
          >
            <img
              src={mapLocationImg}
              alt="Andhericha Krupalu location map"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </a>
          <a
            href="https://maps.app.goo.gl/StfM3majL9fGe9mb6"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: "var(--gold-light)" }}
          >
            Maps <ExternalLink size={13} />
          </a>
        </div>
      </div>

      <div
        className="px-6 py-4 flex items-center justify-center border-t"
  style={{ borderColor: "rgba(212,175,55,0.3)" }}
      >
        
        <p className="text-xs sm:text-sm text-center" style={{ color: "rgba(255,255,255,0.6)" }}>
          © Copyright andherichakrupalu.com. All right reserved.
        </p>
        {/*
        <div className="flex gap-4">
          <a
            href="https://www.instagram.com/andherichakrupalu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <Instagram size={18} style={{ color: "var(--gold-light)" }} />
          </a>
          <a
            href="https://www.youtube.com/@sudharmitramandal"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <Youtube size={18} style={{ color: "var(--gold-light)" }} />
          </a>
        </div>*/}
      </div>
    </footer>
  );
}
