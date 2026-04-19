"use client";

import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSettings } from "@/contexts/SettingsContext";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
    </svg>
  );
}

const hrefs = ["#about", "#founder", "#services", "#approach", "#reservation", "#contact"];

export default function Footer() {
  const { tr } = useLanguage();
  const settings = useSettings();
  const instagramUrl = settings["social.instagram"] || "https://instagram.com/masoma";
  const whatsappUrl = settings["social.whatsapp"] || "https://wa.me/1";

  return (
    <footer className="bg-[#2C2E25] text-[#EAE4D3]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-20 mb-16">
          <div className="flex flex-col gap-5">
            <div className="relative h-9 w-32">
              <Image src="/images/logo.png" alt="MASOMA" fill className="object-contain object-left invert" />
            </div>
            <p className="text-[#EAE4D3]/60 text-sm font-light leading-relaxed font-sans">{tr.footer.tagline}</p>
            <p className="text-[#8A9A7B] text-xs font-light font-sans italic">{tr.footer.sub}</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#B87333] font-light mb-6 font-sans">{tr.footer.links}</p>
            <ul className="flex flex-col gap-3">
              {tr.footer.nav.map((label, i) => (
                <li key={label}>
                  <a href={hrefs[i]}
                    onClick={(e) => { e.preventDefault(); document.querySelector(hrefs[i])?.scrollIntoView({ behavior: "smooth" }); }}
                    className="text-sm text-[#EAE4D3]/70 hover:text-[#D4A574] transition-colors duration-300 font-light font-sans cursor-pointer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#B87333] font-light mb-6 font-sans">{tr.footer.connect}</p>
            <div className="flex gap-4 mb-8">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#5C6E52]/50 flex items-center justify-center text-[#EAE4D3]/60 hover:border-[#B87333] hover:text-[#B87333] transition-all duration-300" aria-label="Instagram">
                <InstagramIcon size={16} />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#5C6E52]/50 flex items-center justify-center text-[#EAE4D3]/60 hover:border-[#25D366] hover:text-[#25D366] transition-all duration-300" aria-label="WhatsApp">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="h-px bg-[#5C6E52]/30 mb-8" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#EAE4D3]/40 font-sans font-light">
          <p>{tr.footer.copyright}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#D4A574] transition-colors">{tr.footer.privacy}</a>
            <a href="#" className="hover:text-[#D4A574] transition-colors">{tr.footer.kvkk}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
