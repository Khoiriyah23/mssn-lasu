import type { Metadata, Viewport } from "next";
import { Amiri, Geist_Mono, Work_Sans } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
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
  themeColor: "#0f3a28",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
       <html
      lang="en"
      className={`${workSans.variable} ${geistMono.variable} ${amiri.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}