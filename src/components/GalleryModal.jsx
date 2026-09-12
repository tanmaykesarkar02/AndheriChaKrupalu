import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const years = [2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 1992];

// Auto-imports every photo in src/assets/gallery/ at build time.
// Naming convention: <year>-<number>.<ext>  e.g. "2025-3.jpeg"
const imageModules = import.meta.glob(
  "../assets/gallery/*.{jpeg,jpg,png,webp}",
  { eager: true, import: "default" }
);

function buildPalettes() {
  const grouped = {};

  for (const path in imageModules) {
    const filename = path.split("/").pop();      // "2025-3.jpeg"
    const [year, rest] = filename.split("-");    // "2025", "3.jpeg"
    const index = parseInt(rest, 10);            // 3

    if (!grouped[year]) grouped[year] = [];
    grouped[year][index - 1] = imageModules[path];
  }

  for (const y of years) {
    if (!grouped[y]) grouped[y] = [];
    else grouped[y] = grouped[y].filter(Boolean);
  }

  return grouped;
}

const palettes = buildPalettes();

export default function GalleryModal({ onClose }) {
  const [activeYear, setActiveYear] = useState(years[0]);
  const [lightboxIndex, setLightboxIndex] = useState(null); // null = closed

  const activePhotos = palettes[activeYear] || [];
  const isLightboxOpen = lightboxIndex !== null;

  const showPrev = () =>
    setLightboxIndex((i) => (i - 1 + activePhotos.length) % activePhotos.length);
  const showNext = () =>
    setLightboxIndex((i) => (i + 1) % activePhotos.length);

  // Keyboard support: Esc to close, arrow keys to navigate
  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, activePhotos.length]);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col"
      style={{ background: "rgba(10,6,20,0.92)" }}
    >
      {/* header */}
      <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b" style={{ borderColor: "rgba(212,175,55,0.25)" }}>
        <h2 className="font-display text-lg sm:text-2xl tracking-[0.15em]" style={{ color: "var(--gold-light)" }}>
          GALLERY
        </h2>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.1)", color: "var(--gold-light)" }}
          aria-label="Close gallery"
        >
          <X size={18} />
        </button>
      </div>

      {/* year tabs */}
      <div className="flex gap-2 overflow-x-auto px-5 sm:px-8 py-4 shrink-0" style={{ scrollbarWidth: "none" }}>
        {years.map((y) => (
          <button
            key={y}
            onClick={() => {
              setActiveYear(y);
              setLightboxIndex(null);
            }}
            className="shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors"
            style={{
              background: activeYear === y ? "var(--royal-gold)" : "rgba(255,255,255,0.08)",
              color: activeYear === y ? "var(--night-navy)" : "rgba(255,255,255,0.75)",
            }}
          >
            {y}
          </button>
        ))}
      </div>

      {/* image grid */}
      <div className="flex-1 overflow-y-auto px-5 sm:px-8 pb-10 gallery-scroll">
        {activePhotos.length === 0 ? (
          <div className="max-w-3xl mx-auto flex flex-col items-center justify-center text-center py-20">
            <span
              className="px-5 py-2 rounded-full text-sm font-semibold tracking-[0.15em]"
              style={{ background: "rgba(212,175,55,0.15)", color: "var(--gold-light)", border: "1px solid rgba(212,175,55,0.4)" }}
            >
              COMING SOON
            </span>
            <p className="mt-4 text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
              Photos for {activeYear} will be added here soon.
            </p>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
            {activePhotos.map((src, i) => (
              <button
                key={`${activeYear}-${i}`}
                onClick={() => setLightboxIndex(i)}
                className="aspect-square rounded-xl overflow-hidden fade-up cursor-zoom-in"
              >
                <img
                  src={src}
                  alt={`${activeYear} event photo ${i + 1}`}
                  className="w-full h-full object-cover transition-transform hover:scale-105"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* lightbox: full-size single image view */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center px-4"
          style={{ background: "rgba(0,0,0,0.95)" }}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.1)", color: "var(--gold-light)" }}
            aria-label="Close image"
          >
            <X size={20} />
          </button>

          {activePhotos.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                className="absolute left-3 sm:left-6 w-11 h-11 rounded-full flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.1)", color: "var(--gold-light)" }}
                aria-label="Previous image"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                className="absolute right-3 sm:right-6 w-11 h-11 rounded-full flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.1)", color: "var(--gold-light)" }}
                aria-label="Next image"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <img
            src={activePhotos[lightboxIndex]}
            alt={`${activeYear} event photo ${lightboxIndex + 1} full view`}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          <span
            className="absolute bottom-5 text-xs sm:text-sm"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            {lightboxIndex + 1} / {activePhotos.length}
          </span>
        </div>
      )}
    </div>
  );
}