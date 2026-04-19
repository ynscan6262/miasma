"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ScanLine, UserCog, Activity, Wind } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const icons = [ScanLine, UserCog, Activity, Wind];
const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } };

export default function Approach() {
  const { tr } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="approach" ref={ref} className="relative py-32 lg:py-40 bg-[#2C2E25] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-10"
        style={{ backgroundImage: "radial-gradient(ellipse 70% 60% at 50% 50%, #5C6E52 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.p initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.4em] uppercase text-[#B87333] font-light mb-6 font-sans">
          {tr.approach.label}
        </motion.p>

        <motion.h2 initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#F5F1E8] max-w-2xl leading-tight mb-16">
          {tr.approach.title}
        </motion.h2>

        <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }} style={{ originX: 0 }} className="h-px bg-[#5C6E52]/60 mb-20" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {tr.approach.steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <motion.div key={step.title} initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.12 }}
                className="flex flex-col gap-5 p-6 rounded-xl border border-[#5C6E52]/30 bg-white/5 hover:bg-white/8 transition-colors duration-300">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-5xl text-[#5C6E52]/40 font-light leading-none">0{i + 1}</span>
                  <div className="w-10 h-10 rounded-full bg-[#B87333]/20 flex items-center justify-center">
                    <Icon size={18} className="text-[#B87333]" />
                  </div>
                </div>
                <div className="h-px bg-[#5C6E52]/30" />
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-2xl text-[#F5F1E8] font-light">{step.title}</h3>
                  <p className="text-[#EAE4D3]/60 text-sm leading-relaxed font-light font-sans">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.p initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="mt-16 text-center font-serif text-xl text-[#D4A574] font-light italic">
          {tr.approach.tagline}
        </motion.p>
      </div>
    </section>
  );
}
