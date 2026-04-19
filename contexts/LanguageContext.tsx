"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { type Lang, t } from "@/lib/translations";

type LanguageContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: (typeof t)[Lang];
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "TR",
  setLang: () => {},
  tr: t["TR"],
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("TR");

  const setLang = (l: Lang) => {
    setLangState(l);
    // RTL/LTR yönünü güncelle
    document.documentElement.dir = l === "AR" ? "rtl" : "ltr";
    document.documentElement.lang = l === "TR" ? "tr" : l === "EN" ? "en" : "ar";
  };

  // İlk yüklemede LTR varsayılan
  useEffect(() => {
    document.documentElement.dir = "ltr";
    document.documentElement.lang = "tr";
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, tr: t[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
