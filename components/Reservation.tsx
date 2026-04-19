"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const timeSlots = [
  "09:00","09:30","10:00","10:30","11:00","11:30",
  "12:00","12:30","13:00","13:30","14:00","14:30",
  "15:00","15:30","16:00","16:30","17:00","17:30",
  "18:00","18:30","19:00",
];

const fadeUp = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } };

export default function Reservation() {
  const { tr } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", date: "", time: "", message: "", kvkk: false });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const f = tr.reservation.fields;

  return (
    <section id="reservation" ref={ref} className="relative py-32 lg:py-40 bg-[#EAE4D3] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <motion.p initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.4em] uppercase text-[#B87333] font-light mb-6 font-sans">
          {tr.reservation.label}
        </motion.p>
        <motion.h2 initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#2C2E25] max-w-xl leading-tight mb-4">
          {tr.reservation.title}
        </motion.h2>
        <motion.p initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#6B6B5E] text-base font-light mb-12 font-sans">
          {tr.reservation.sub}
        </motion.p>

        {submitted ? (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center gap-6 py-24 text-center">
            <CheckCircle size={56} className="text-[#5C6E52]" />
            <h3 className="font-serif text-3xl text-[#2C2E25] font-light">{tr.reservation.success.title}</h3>
            <p className="text-[#6B6B5E] font-light font-sans max-w-sm">{tr.reservation.success.sub}</p>
          </motion.div>
        ) : (
          <motion.form initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.3 }} onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">{f.name} *</label>
              <input type="text" name="name" required value={form.name} onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">{f.email} *</label>
              <input type="email" name="email" required value={form.email} onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">{f.phone} *</label>
              <input type="tel" name="phone" required value={form.phone} onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">{f.service}</label>
              <select name="service" value={form.service} onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors appearance-none cursor-pointer">
                <option value="">{f.servicePlaceholder}</option>
                {tr.services.list.map((s) => <option key={s.num} value={s.name}>{s.name}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">{f.date}</label>
              <input type="date" name="date" value={form.date} onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors cursor-pointer" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">{f.time}</label>
              <select name="time" value={form.time} onChange={handleChange}
                className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors appearance-none cursor-pointer">
                <option value="">{f.timePlaceholder}</option>
                {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-xs uppercase tracking-widest text-[#6B6B5E] font-sans font-light">{f.message}</label>
              <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                placeholder={f.messagePlaceholder}
                className="w-full px-4 py-3 bg-[#F5F1E8] border border-[#D9D3C1] rounded-lg text-[#2C2E25] placeholder-[#6B6B5E]/50 text-sm font-sans focus:outline-none focus:border-[#8A9A7B] transition-colors resize-none" />
            </div>

            <div className="flex items-start gap-3 md:col-span-2">
              <input type="checkbox" name="kvkk" id="kvkk" required checked={form.kvkk} onChange={handleChange}
                className="mt-1 w-4 h-4 accent-[#5C6E52] cursor-pointer" />
              <label htmlFor="kvkk" className="text-xs text-[#6B6B5E] leading-relaxed font-sans cursor-pointer">
                {f.kvkk} *
              </label>
            </div>

            <div className="md:col-span-2">
              <button type="submit" disabled={loading}
                className="w-full sm:w-auto px-10 py-4 bg-[#5C6E52] text-white rounded-lg text-sm font-medium tracking-wide hover:bg-[#B87333] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed font-sans cursor-pointer">
                {loading ? f.submitting : f.submit}
              </button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  );
}
