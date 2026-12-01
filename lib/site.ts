/* One place for what search engines, link previews and answer engines are told about the site. */
export const site = {
  // Set NEXT_PUBLIC_SITE_URL to the real domain when deploying. On Vercel the production URL is picked up by itself.
  url:
    process.env.NEXT_PUBLIC_SITE_URL || // "||": an empty value in .env.local counts as not set
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3056"),
  name: "Lokendra Rajpurohit",
  role: "Full-Stack Developer",
  title: "Lokendra Rajpurohit — Full-Stack Developer for Websites, Shopify, Web Apps & AI Automation",
  description:
    "Lokendra Rajpurohit is a full-stack developer in Surat, India. He builds business websites, Shopify stores, custom web apps and AI automations, and handles SEO. Available for freelance projects worldwide.",
  locality: "Surat",
  region: "Gujarat",
  country: "IN",
};
