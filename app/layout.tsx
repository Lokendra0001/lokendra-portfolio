import type { Metadata, Viewport } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";

const display = Syne({ subsets: ["latin"], variable: "--f-display", display: "swap" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--f-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Lokendra Rajpurohit — Full-Stack Developer & AI Automations",
  description:
    "Lokendra Rajpurohit is a full-stack developer in Surat building business websites, Shopify storefronts, custom web apps and AI automations.",
};

export const viewport: Viewport = { themeColor: "#09090b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        {/* before anything renders: stop the browser putting a reloaded page back where it was scrolled */}
        <script dangerouslySetInnerHTML={{ __html: 'history.scrollRestoration="manual";scrollTo(0,0)' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
