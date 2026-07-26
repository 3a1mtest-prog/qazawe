import type { Metadata, Viewport } from "next";
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  variable: "--font-alexandria",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "غزاوي ستور | AL-GHAZAWE STORE — خدمات السوشيال ميديا والمنتجات الرقمية",
  description:
    "غزاوي ستور — نصنع حضورك الرقمي ونحول أفكارك إلى نجاح. متابعين، لايكات، مشاهدات لكل المنصات، شحن ألعاب واشتراكات مميزة. تسليم فوري، ضمان حقيقي، ودعم متواصل 24/7.",
  keywords: [
    "غزاوي ستور",
    "AL-GHAZAWE STORE",
    "متابعين انستقرام",
    "متابعين تيك توك",
    "مشاهدات",
    "شحن شدات ببجي",
    "خدمات سوشيال ميديا",
    "فلسطين",
  ],
  openGraph: {
    title: "غزاوي ستور | AL-GHAZAWE STORE",
    description:
      "نصنع حضورك الرقمي ونحول أفكارك إلى نجاح — متابعين، مشاهدات، شحن ألعاب واشتراكات مميزة بتسليم فوري.",
    type: "website",
    locale: "ar_PS",
    siteName: "غزاوي ستور",
    images: [{ url: "/logo-square.png", width: 512, height: 512, alt: "AL-GHAZAWE STORE" }],
  },
  icons: {
    icon: [{ url: "/logo-square.png", type: "image/png" }],
    apple: [{ url: "/logo-square.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1f1b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${alexandria.variable} ${plexArabic.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
