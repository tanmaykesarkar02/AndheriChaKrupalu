import React, { useState } from "react";
import GalleryModal from "./GalleryModal";
import tile1 from "../assets/gallery/2025-2.jpeg";
import tile2 from "../assets/gallery/2025-5.jpeg";
import tile3 from "../assets/gallery/2024-1.jpeg";
import tile4 from "../assets/gallery/2024-5.jpeg";
import tile5 from "../assets/gallery/2025-4.jpeg";
import tile6 from "../assets/gallery/2024-3.jpeg";

const tiles = [
  tile1, tile2, tile3, tile4, tile5, tile6
];

export default function Gallery() {
  const [showFullGallery, setShowFullGallery] = useState(false);

  return (
    <section id="gallery" className="text-center pt-4 pb-20 px-6 scroll-mt-20">
      <h2
        className="font-display text-3xl sm:text-4xl tracking-[0.25em]"
        style={{ color: "var(--deep-maroon)" }}
      >
        GALLERY
      </h2>
      <div className="w-14 h-[3px] mx-auto mt-4 rounded-full" style={{ background: "var(--royal-gold)" }} />
      <p className="mt-5 text-sm sm:text-base" style={{ color: "#8a7561" }}>
        Moments from our celebrations over the years.
      </p>

      <div className="max-w-sm sm:max-w-lg md:max-w-xl mx-auto mt-12">
        <div className="grid grid-cols-3 gap-4 sm:gap-6">
          {tiles.map((src, i) => (
            <div
              key={i}
              className="fade-up"
              style={{
                marginTop: i >= 3 ? "-16%" : "0",
                marginBottom: i < 6 ? "-16%" : "0",
              }}
            >
              <button
                onClick={() => setShowFullGallery(true)}
                className="block w-full aspect-square rounded-2xl overflow-hidden shadow-lg rotate-45 transition-transform duration-300 ease-out hover:scale-110 hover:shadow-2xl cursor-pointer"
                style={{
                  border: "3px solid rgba(212,175,55,0.6)",
                }}
                aria-label="Open full gallery"
              >
                <img
                  src={src}
                  alt={`Gallery photo ${i + 1}`}
                  className="w-full h-full object-cover -rotate-45 scale-150"
                />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={() => setShowFullGallery(true)}
          className="mt-28 px-7 py-3 rounded-full text-sm sm:text-base font-semibold shadow-lg transition-transform hover:scale-105"
          style={{ background: "var(--royal-gold)", color: "var(--night-navy)" }}
        >
          View full gallery &rarr;
        </button>
      </div>

      {showFullGallery && <GalleryModal onClose={() => setShowFullGallery(false)} />}
    </section>
  );
}