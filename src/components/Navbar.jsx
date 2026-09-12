import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import navbarLogo from "../assets/navbar.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Gallery", href: "#gallery"},
  { label: "Blog", href: "#blog" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        className="sticky top-0 z-40 flex items-center ml-auto px-5 sm:px-10 py-2 border-b"
        style={{
          background: "linear-gradient(90deg, var(--night-navy), #6B0033)",
          borderColor: "rgba(212,175,55,0.4)",
        }}
      >&nbsp;&nbsp;&nbsp;&nbsp;
        <img
          src={navbarLogo}
          alt="अंधेरीचा कृपाळू"
          className="h-10 sm:h-12 w-[500px] sm:w-[650px] object-contain object-left"
        />

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center gap-1 text-sm font-medium tracking-wide transition-colors hover:opacity-80"
              style={{ color: link.label === "Home" ? "#fff" : "rgba(255,255,255,0.75)" }}
            >
              {link.label}
              {link.hasDropdown && <ChevronDown size={14} />}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="p-2 rounded-md md:hidden"
          style={{ color: "var(--gold-light)" }}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div
          className="absolute right-4 top-16 z-50 rounded-lg shadow-2xl overflow-hidden border fade-up md:hidden"
          style={{ background: "var(--night-navy)", borderColor: "var(--royal-gold)" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3 text-sm tracking-wide hover:bg-white/5 transition-colors"
              style={{ color: "var(--gold-light)" }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
