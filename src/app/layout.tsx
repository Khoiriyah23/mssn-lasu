import type { Metadata, Viewport } from "next";
import { Amiri, Fraunces, Manrope } from "next/font/google";
import { PrayerStrip } from "@/components/site/PrayerStrip";
import { SiteHeader } from "@/components/site/SiteHeader";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: ["400", "700"],
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "MSSN LASU | Muslim Students' Society of Nigeria, Lagos State University",
    template: "%s | MSSN LASU",
  },
  description:
    "The home of Muslim students at Lagos State University: prayer times, events, programmes and community.",
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0b1a2b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} ${amiri.variable}`}>
      <body>
        <PrayerStrip />
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}