import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import banner1 from "../assets/banner1.jpeg";
import banner2 from "../assets/banner2.jpeg";

const slides = [
  {
    image: banner1,
    fallback: "radial-gradient(circle at 75% 30%, #4a5a2a 0%, var(--leaf-green) 60%, #1d2513 100%)",
  },
  {
    image: banner2,
    fallback: "radial-gradient(circle at 30% 70%, #5a3a1a 0%, var(--deep-maroon) 60%, #1d1010 100%)",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative diamond-pattern">
      {/* h-[100dvh] makes the banner fill the full screen height on
          every device, including mobile where 100vh leaves a gap
          because of the browser's address bar. */}
      <div className="relative w-full h-[75dvh] sm:h-[85dvh] overflow-hidden" style={{ background: "#000" }}>
        {slides.map((s, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-700"
            style={{
              opacity: active === i ? 1 : 0,
              pointerEvents: active === i ? "auto" : "none",
              background: s.image ? undefined : s.fallback,
            }}
          >
            {s.image && (
              <img
                src={s.image}
                alt={`Hero slide ${i + 1}`}
                className="absolute inset-0 w-full h-full object-contain sm:object-cover object-center"
              />
            )}
          </div>
        ))}

        <div className="absolute inset-0 bg-black/10 pointer-events-none" />

        <button
          onClick={() => setActive((a) => (a - 1 + slides.length) % slides.length)}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center border transition-transform hover:scale-110"
          style={{ borderColor: "var(--royal-gold)", color: "var(--gold-light)", background: "rgba(0,0,0,0.25)" }}
          aria-label="Previous slide"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => setActive((a) => (a + 1) % slides.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center border transition-transform hover:scale-110"
          style={{ borderColor: "var(--royal-gold)", color: "var(--gold-light)", background: "rgba(0,0,0,0.25)" }}
          aria-label="Next slide"
        >
          <ChevronRight size={18} />
        </button>

        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: active === i ? "22px" : "8px",
                background: active === i ? "var(--royal-gold)" : "rgba(255,255,255,0.4)",
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}