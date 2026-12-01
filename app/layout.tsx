import type { Metadata, Viewport } from "next";
import { DM_Sans, Syne } from "next/font/google";
import { contact, services, stack } from "@/lib/data";
import { site } from "@/lib/site";
import "./globals.css";

const display = Syne({ subsets: ["latin"], variable: "--f-display", display: "swap" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--f-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Lokendra Rajpurohit", "full-stack developer Surat", "freelance web developer India", "Next.js developer", "React developer",
    "Shopify developer", "Shopify theme customisation", "custom web app development", "AI automation", "Instagram automation",
    "WhatsApp automation", "SEO services", "business website development",
  ],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: site.name, title: site.title, description: site.description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  category: "technology",
};

export const viewport: Viewport = { themeColor: "#09090b" };

/* Structured data: who this is, what he offers and where, in the form search and answer engines read. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, description: site.description, inLanguage: "en", publisher: { "@id": `${site.url}/#person` } },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      jobTitle: "Full-Stack Developer",
      description: site.description,
      email: `mailto:${contact.email}`,
      sameAs: [contact.linkedin, contact.github],
      address: { "@type": "PostalAddress", addressLocality: site.locality, addressRegion: site.region, addressCountry: site.country },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Veer Narmad South Gujarat University" },
        { "@type": "CollegeOrUniversity", name: "Parul Institute of Engineering & Technology" },
      ],
      knowsAbout: [...new Set([...Object.values(stack).flat(), "Search engine optimization", "Web development", "E-commerce"])],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name} — Web Development & AI Automation`,
      url: site.url,
      description: site.description,
      founder: { "@id": `${site.url}/#person` },
      email: `mailto:${contact.email}`,
      areaServed: "Worldwide",
      address: { "@type": "PostalAddress", addressLocality: site.locality, addressRegion: site.region, addressCountry: site.country },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `${s.kicker} ${s.title}`.replace("Custom ", ""), description: s.text } })),
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <head>
        {/* before anything renders: stop the browser putting a reloaded page back where it was scrolled */}
        <script dangerouslySetInnerHTML={{ __html: 'history.scrollRestoration="manual";scrollTo(0,0)' }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
