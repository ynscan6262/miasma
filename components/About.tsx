"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

export default function About() {
  const { tr } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="relative py-32 lg:py-40 bg-[#F5F1E8] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(ellipse 80% 60% at 70% 50%, #5C6E52 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.p initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.4em] uppercase text-[#B87333] font-light mb-6 font-sans">
          {tr.about.label}
        </motion.p>

        <motion.h2 initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#2C2E25] max-w-3xl leading-tight mb-16">
          {tr.about.title}
        </motion.h2>

        <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }} style={{ originX: 0 }}
          className="h-px bg-[#D9D3C1] mb-16" />

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.3 }} className="space-y-6">
            <p className="text-[#2C2E25] text-lg leading-relaxed font-light font-sans">{tr.about.p1}</p>
            <p className="text-[#6B6B5E] text-base leading-relaxed font-light font-sans">{tr.about.p2}</p>
            <div className="pt-4">
              <a href="#services"
                onClick={(e) => { e.preventDefault(); document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" }); }}
                className="inline-flex items-center gap-2 text-sm text-[#5C6E52] hover:text-[#B87333] transition-colors duration-300 font-medium tracking-wide uppercase font-sans group cursor-pointer">
                {tr.about.cta}
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.45 }} className="grid grid-cols-2 gap-6">
            {tr.about.stats.map((stat, i) => (
              <motion.div key={stat.label} initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="bg-[#EAE4D3] rounded-xl p-6 flex flex-col gap-2 border border-[#D9D3C1]">
                <span className="font-serif text-4xl text-[#5C6E52] font-light">{stat.value}</span>
                <span className="text-xs text-[#6B6B5E] uppercase tracking-widest font-light font-sans">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
