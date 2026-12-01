import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import WipeLink from "@/components/WipeLink";
import { contact } from "@/lib/data";
import { icons } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Lokendra Rajpurohit about your website, Shopify store, web app, AI automation or SEO project. He replies with questions or a time to talk, then a written scope and estimate.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact Lokendra Rajpurohit", description: "Send a few lines about your project and get a reply by email." },
};

const MAIL = "M2 6.500A2.500 2.500 0 0 1 4.500 4h15A2.500 2.500 0 0 1 22 6.500v11a2.500 2.500 0 0 1-2.500 2.500h-15A2.500 2.500 0 0 1 2 17.500zm2.600-.5 7.400 5.400L19.400 6zM20 8.100l-8 5.800-8-5.800v9.400c0 .3.200.5.500.5h15c.3 0 .5-.2.5-.5z";
const LINKEDIN = "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.850 3.370-1.850 3.601 0 4.267 2.370 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.200 24 24 23.227 24 22.271V1.729C24 .774 23.200 0 22.222 0h.003z";

// name, what it says underneath, link, brand colour, 24x24 icon path
const socials: [string, string, string, string, string][] = [
  ["WhatsApp", "Chat with me now", contact.whatsapp, "#25D366", icons["WhatsApp Cloud API"][1]],
  ["Email", contact.email, `mailto:${contact.email}`, "#c9f24d", MAIL],
  ["LinkedIn", "lokendrarajpurohit", contact.linkedin, "#3b9cf5", LINKEDIN],
  ["GitHub", "Lokendra0001", contact.github, "#f3f1ea", icons["GitHub"][1]],
];

export default function ContactPage() {
  return (
    <div className="page">
      <header className="page__bar">
        <WipeLink className="nav__brand" href="/">Lokendra</WipeLink>
        <WipeLink className="back" href="/">
          <i><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M12 7H2M6.500 2.500 2 7l4.500 4.500" /></svg></i>
          Back to portfolio
        </WipeLink>
      </header>
      <main className="cpage">
        <div className="cpage__lead">
          <p className="tag">Contact</p>
          <h1>Tell me about <em>your project.</em></h1>
          <p>A few lines is enough. I&apos;ll reply by email with questions or a time to talk, then send a written scope, timeline and estimate. Nothing starts until you approve it.</p>
          <ul className="socials">
            {socials.map(([name, sub, href, color, path]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener" style={{ "--c": color } as React.CSSProperties}>
                  <span className="socials__logo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg></span>
                  <span className="socials__text"><b>{name}</b><small>{sub}</small></span>
                  <svg className="socials__go" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 12 12 2M4 2h8v8" stroke="currentColor" strokeWidth="1.8" /></svg>
                </a>
              </li>
            ))}
          </ul>
          <p className="cpage__where">Based in Surat, India. Working remotely with clients worldwide.</p>
        </div>
        <ContactForm />
      </main>
    </div>
  );
}
