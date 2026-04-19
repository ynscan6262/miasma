import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MASOMA — Resilience & Wellness | Neuro Muscular Movement",
  description:
    "MASOMA, nöro-muskuler egzersiz, fasya terapisi ve bütüncül hareket metodolojisi alanında uzmanlaşmış bir wellness markasıdır. Ali Can Peker önderliğinde 7+ yıl deneyim, 13.000+ seans.",
  keywords:
    "masoma, pilates, kontroloji, fasya terapisi, neuro muscular, wellness, Ali Can Peker, postür analizi, hareket terapisi",
  openGraph: {
    title: "MASOMA — Resilience & Wellness",
    description: "Bedenin kendine dönüşü. Nöro-muskuler egzersiz ve bütüncül hareket metodolojisi.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
