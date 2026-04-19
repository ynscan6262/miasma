"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Lang } from "@/lib/translations";

const languages: { code: Lang; label: string }[] = [
  { code: "TR", label: "Türkçe" },
  { code: "EN", label: "English" },
  { code: "AR", label: "العربية" },
];

export default function Navbar() {
  const { lang, setLang, tr } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { label: tr.nav.about, href: "#about" },
    { label: tr.nav.founder, href: "#founder" },
    { label: tr.nav.services, href: "#services" },
    { label: tr.nav.approach, href: "#approach" },
    { label: tr.nav.contact, href: "#contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#F5F1E8]/95 backdrop-blur-sm shadow-sm border-b border-[#D9D3C1]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center"
          >
            <div className="relative h-9 w-32">
              <Image
                src="/images/logo.png"
                alt="MASOMA — Resilience & Wellness"
                fill
                className={`object-contain object-left transition-all duration-500 ${scrolled ? "" : "invert"}`}
                priority
              />
            </div>
          </a>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-sm tracking-widest uppercase font-light transition-colors duration-300 cursor-pointer ${
                  scrolled ? "text-[#2C2E25] hover:text-[#B87333]" : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Randevu Al + Dil seçici + Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick("#reservation")}
              className="hidden lg:block px-5 py-2.5 rounded-lg text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer bg-[#B87333] text-white hover:bg-[#D4A574]"
            >
              {tr.nav.cta}
            </button>

            {/* Dil seçici */}
            <div ref={langRef} className="hidden lg:block relative">
              <button
                onClick={() => setLangOpen((v) => !v)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium tracking-widest uppercase transition-all duration-300 cursor-pointer border ${
                  scrolled
                    ? "border-[#D9D3C1] text-[#5C6E52] hover:border-[#B87333] hover:text-[#B87333]"
                    : "border-white/30 text-white/80 hover:border-white hover:text-white"
                }`}
              >
                {lang}
                <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"
                  className={`transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}>
                  <path d="M5 7L1 3h8L5 7z" />
                </svg>
              </button>

              {langOpen && (
                <div className="absolute right-0 top-full mt-2 w-36 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg shadow-lg overflow-hidden z-50">
                  {languages.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-sans cursor-pointer transition-colors duration-150 ${
                        lang === l.code
                          ? "bg-[#EAE4D3] text-[#B87333] font-medium"
                          : "text-[#2C2E25] hover:bg-[#EAE4D3] hover:text-[#5C6E52]"
                      }`}
                    >
                      <span className="text-xs tracking-widest uppercase font-medium">{l.code}</span>
                      <span className="text-xs text-[#6B6B5E]">{l.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(true)}
              className={`lg:hidden p-2 transition-colors cursor-pointer ${scrolled ? "text-[#2C2E25]" : "text-white"}`}
              aria-label="Menüyü aç"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobil overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] bg-[#2C2E25] flex flex-col">
          <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
            <span className="font-serif text-white text-xl tracking-[0.3em] uppercase font-light">MASOMA</span>
            <button onClick={() => setMenuOpen(false)} className="text-white/70 hover:text-white transition-colors cursor-pointer" aria-label="Kapat">
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col items-center justify-center flex-1 gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="font-serif text-3xl text-white/80 hover:text-white font-light tracking-wide transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("#reservation")}
              className="mt-4 px-8 py-3 bg-[#B87333] text-white rounded-lg text-base font-medium tracking-wide hover:bg-[#D4A574] transition-colors cursor-pointer"
            >
              {tr.nav.cta}
            </button>
            <div className="flex gap-3 mt-2">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => { setLang(l.code); setMenuOpen(false); }}
                  className={`px-4 py-2 rounded-lg text-xs tracking-widest uppercase font-medium border transition-all duration-200 cursor-pointer ${
                    lang === l.code
                      ? "border-[#B87333] text-[#B87333] bg-[#B87333]/10"
                      : "border-white/20 text-white/50 hover:border-white/50 hover:text-white/80"
                  }`}
                >
                  {l.code}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
