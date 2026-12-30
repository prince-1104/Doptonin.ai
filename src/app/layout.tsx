import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { brand, hero } from "@/lib/content";
import "./globals.css";

const display = Outfit({ subsets: ["latin"], variable: "--font-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#03050B",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://doptonin.ai"),
  title: `${brand.name} — ${brand.tagline}`,
  description: hero.subhead,
  openGraph: {
    title: `${brand.name} — ${brand.tagline}`,
    description: hero.headline,
    images: [{ url: "/brand/share.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-clip">
      <body
        className={`${display.variable} ${body.variable} overflow-x-clip font-sans text-ink antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
