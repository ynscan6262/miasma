"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSettings } from "@/contexts/SettingsContext";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
    </svg>
  );
}

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };

export default function Contact() {
  const { tr } = useLanguage();
  const settings = useSettings();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // Use DB values when set, fall back to translation defaults
  const phone = settings["contact.phone"] || tr.contact.phone.lines[0];
  const email = settings["contact.email"] || tr.contact.email.lines[0];
  const address1 = settings["contact.address1"] || tr.contact.address.lines[0];
  const address2 = settings["contact.address2"] || tr.contact.address.lines[1];
  const instagramUrl = settings["social.instagram"] || "https://instagram.com/masoma";
  const whatsappUrl = settings["social.whatsapp"] || "https://wa.me/1";

  const contactItems = [
    {
      icon: MapPin,
      data: { title: tr.contact.address.title, lines: [address1, address2, tr.contact.address.lines[2]] },
      link: undefined,
    },
    {
      icon: Phone,
      data: { title: tr.contact.phone.title, lines: [phone, tr.contact.phone.lines[1]] },
      link: phone ? `tel:${phone.replace(/\s/g, "")}` : undefined,
    },
    {
      icon: Mail,
      data: { title: tr.contact.email.title, lines: [email, tr.contact.email.lines[1]] },
      link: email ? `mailto:${email}` : undefined,
    },
  ];

  return (
    <section id="contact" ref={ref} className="relative py-32 lg:py-40 bg-[#F5F1E8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.p initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.4em] uppercase text-[#B87333] font-light mb-6 font-sans">
          {tr.contact.label}
        </motion.p>
        <motion.h2 initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl font-light text-[#2C2E25] max-w-xl leading-tight mb-16">
          {tr.contact.title}
        </motion.h2>
        <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }} style={{ originX: 0 }} className="h-px bg-[#D9D3C1] mb-16" />

        <div className="grid md:grid-cols-3 gap-10">
          {contactItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.data.title} initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.12 }} className="flex flex-col gap-4">
                <div className="w-10 h-10 rounded-full bg-[#EAE4D3] flex items-center justify-center">
                  <Icon size={18} className="text-[#5C6E52]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#B87333] font-light mb-2 font-sans">{item.data.title}</p>
                  {item.data.lines.map((line, j) => (
                    <p key={j} className={`font-sans font-light ${j === 0 ? "text-[#2C2E25] text-base" : "text-[#6B6B5E] text-sm mt-0.5"}`}>
                      {item.link && j === 0 ? <a href={item.link} className="hover:text-[#B87333] transition-colors">{line}</a> : line}
                    </p>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.65 }} className="mt-16 flex items-center gap-6">
          <p className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">{tr.contact.follow}</p>
          <div className="flex gap-4">
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#EAE4D3] flex items-center justify-center text-[#5C6E52] hover:bg-[#B87333] hover:text-white transition-all duration-300" aria-label="Instagram">
              <InstagramIcon size={18} />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#EAE4D3] flex items-center justify-center text-[#5C6E52] hover:bg-[#25D366] hover:text-white transition-all duration-300" aria-label="WhatsApp">
              <MessageCircle size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
