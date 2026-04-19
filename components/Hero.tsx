"use client";

import { useEffect, useState } from "react";
import { ShaderAnimation } from "@/components/ui/shader-lines";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Hero() {
  const { tr } = useLanguage();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
  }, []);

  return (
    <section id="hero" className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden">
      {reducedMotion ? <div className="absolute inset-0 bg-[#1a1f15]" /> : <ShaderAnimation />}
      <div className="absolute inset-0 bg-black/50 z-[1]" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        <span className="text-white/60 text-xs tracking-[0.5em] uppercase font-light mb-6 font-sans">
          {tr.hero.label}
        </span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white tracking-wide mb-6 leading-tight">
          {tr.hero.title1}
          <br />
          <em className="italic">{tr.hero.title2}</em>
        </h1>
        <div className="w-12 h-px bg-[#B87333] mb-6" />
        <p className="text-white/70 text-base md:text-lg font-light max-w-2xl mb-10 leading-relaxed font-sans">
          {tr.hero.sub}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#reservation"
            onClick={(e) => { e.preventDefault(); document.querySelector("#reservation")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-8 py-3.5 rounded-lg bg-[#B87333] text-white hover:bg-[#D4A574] transition-colors duration-400 font-medium text-sm tracking-wide font-sans"
          >
            {tr.hero.cta1}
          </a>
          <a
            href="#approach"
            onClick={(e) => { e.preventDefault(); document.querySelector("#approach")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-8 py-3.5 rounded-lg border border-white/50 text-white hover:border-white hover:bg-white/10 transition-all duration-400 font-light text-sm tracking-wide font-sans"
          >
            {tr.hero.cta2}
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <ChevronDown size={20} className="text-white/40" />
      </div>
    </section>
  );
}
