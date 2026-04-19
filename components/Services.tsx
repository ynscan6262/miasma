"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

const images = [
  "/images/studio1.jpeg",
  "/images/studio2.jpeg",
  "/images/brand-art.jpeg",
  "/images/masoma-cream.jpeg",
  "/images/studio1.jpeg",
  "/images/studio2.jpeg",
  "/images/brand-art.jpeg",
  "/images/masoma-cream.jpeg",
];

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };

function ServiceRow({ service, index }: { service: { num: string; name: string; desc: string }; index: number }) {
  const { tr } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`grid lg:grid-cols-2 gap-10 lg:gap-20 items-center py-16 border-b border-[#D9D3C1] last:border-0 ${isEven ? "" : "lg:[direction:rtl]"}`}>
      <div className={`relative aspect-[4/3] rounded-xl overflow-hidden ${isEven ? "" : "lg:[direction:ltr]"}`}>
        <Image src={images[index]} alt={service.name} fill
          className="object-cover object-center transition-transform duration-700 hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#5C6E52]/10 to-transparent" />
      </div>

      <div className={`flex flex-col gap-4 ${isEven ? "" : "lg:[direction:ltr]"}`}>
        <span className="text-xs text-[#B87333] tracking-[0.4em] font-sans font-light">{service.num}</span>
        <h3 className="font-serif text-3xl lg:text-4xl text-[#2C2E25] font-light leading-tight">{service.name}</h3>
        <div className="w-8 h-px bg-[#B87333]" />
        <p className="text-[#6B6B5E] text-base leading-relaxed font-light font-sans">{service.desc}</p>
        <div className="mt-2">
          <a href="#reservation"
            onClick={(e) => { e.preventDefault(); document.querySelector("#reservation")?.scrollIntoView({ behavior: "smooth" }); }}
            className="inline-flex items-center gap-2 text-sm text-[#5C6E52] hover:text-[#B87333] transition-colors duration-300 font-medium tracking-wide font-sans group cursor-pointer">
            {tr.services.bookCta}
            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const { tr } = useLanguage();
  const headRef = useRef(null);
  const headInView = useInView(headRef, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-32 lg:py-40 bg-[#F5F1E8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div ref={headRef}>
          <motion.p initial={{ opacity: 0, y: 32 }} animate={headInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
            className="text-xs tracking-[0.4em] uppercase text-[#B87333] font-light mb-6 font-sans">
            {tr.services.label}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 32 }} animate={headInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#2C2E25] max-w-2xl leading-tight mb-16">
            {tr.services.title}
          </motion.h2>
          <motion.div initial={{ scaleX: 0 }} animate={headInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }} style={{ originX: 0 }} className="h-px bg-[#D9D3C1] mb-4" />
        </div>

        <div>
          {tr.services.list.map((service, i) => (
            <ServiceRow key={service.num} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
