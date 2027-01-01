import type { Metadata, Viewport } from "next";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}