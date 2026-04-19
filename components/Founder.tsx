"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } };

export default function Founder() {
  const { tr } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="founder" ref={ref} className="relative py-32 lg:py-40 bg-[#EAE4D3] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.p initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.4em] uppercase text-[#B87333] font-light mb-12 font-sans">
          {tr.founder.label}
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.1 }} className="relative">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/images/studio1.jpeg" alt="Ali Can Peker" fill className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C2E25]/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-8 -right-4 lg:-right-10 w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-4 border-[#EAE4D3] shadow-lg">
              <Image src="/images/alicanpeker.jpeg" alt="Ali Can Peker" fill className="object-cover object-top" sizes="160px" />
            </div>
          </motion.div>

          <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.25 }} className="pt-4 lg:pt-0">
            <h2 className="font-serif text-5xl lg:text-6xl text-[#2C2E25] font-light mb-2">{tr.founder.name}</h2>
            <p className="text-[#B87333] text-sm tracking-widest uppercase font-light mb-8 font-sans">{tr.founder.title}</p>

            <div className="space-y-5 text-[#2C2E25] font-light leading-relaxed font-sans">
              <p className="text-base">{tr.founder.p1}</p>
              <p className="text-[#6B6B5E] text-sm">{tr.founder.p2}</p>
              <p className="text-[#6B6B5E] text-sm">{tr.founder.p3}</p>
            </div>

            <div className="mt-10 p-6 border-l-2 border-[#B87333] bg-[#F5F1E8]/60 rounded-r-lg">
              <p className="font-serif text-xl text-[#2C2E25] font-light italic leading-relaxed">{tr.founder.quote}</p>
              <p className="mt-3 text-xs text-[#6B6B5E] tracking-widest uppercase font-sans">{tr.founder.quoteAuthor}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
