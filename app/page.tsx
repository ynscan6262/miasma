"use client";

import { LanguageProvider } from "@/contexts/LanguageContext";
import { SettingsProvider } from "@/contexts/SettingsContext";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Founder from "@/components/Founder";
import Services from "@/components/Services";
import Approach from "@/components/Approach";
import Reservation from "@/components/Reservation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <LanguageProvider>
      <SettingsProvider>
        <main>
          <Navbar />
          <Hero />
          <About />
          <Founder />
          <Services />
          <Approach />
          <Reservation />
          <Contact />
          <Footer />
        </main>
      </SettingsProvider>
    </LanguageProvider>
  );
}
