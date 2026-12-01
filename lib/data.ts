export const contact = {
  email: "rajpurohitlokendra62@gmail.com",
  whatsapp:
    "https://wa.me/919316816153?text=Hi%20Lokendra%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.",
  github: "https://github.com/Lokendra0001",
  linkedin: "https://www.linkedin.com/in/lokendrarajpurohit",
  resume: "/resume.pdf",
};

export const manifesto =
  "I'm a full-stack developer who takes a project from the first idea to the day it goes live. I build fast, clear websites, Shopify stores that are easy to run, custom web apps with solid APIs behind them, and AI automations that take repeat work off your plate. I also handle the SEO, so what I build gets found.";

export const facts = [
  ["Role", "Full-Stack Developer & AI Automations"],
  ["Focus", "Websites, Shopify, web apps, AI & SEO"],
  ["Based in", "Surat, India. Remote worldwide."],
  ["Studying", "MCA, Parul Institute of Engineering & Technology"],
  ["Status", "Open to selected freelance work"],
];

export const promises = [
  ["Written scope", "A scope, timeline and estimate on paper before any work starts."],
  ["Progress you can see", "Regular demos while the build is under way, not a reveal at the end."],
  ["Plain language", "Updates by email, WhatsApp or call, without the jargon."],
  ["You own it", "Source code, domain accounts and deployment are handed over to you."],
];

export const services = [
  {
    kicker: "Custom",
    title: "Websites & Web Apps",
    text: "Bespoke, mobile-first interfaces on Next.js and React, full-stack portals, and secure sign-in with user roles.",
    tags: ["React", "Next.js", "Node.js", "Express.js"],
  },
  {
    kicker: "Storefronts on",
    title: "Shopify",
    text: "Store setup, theme customisation, storefront design, and tidy product and collection structure on every screen.",
    tags: ["Shopify", "Liquid", "JavaScript", "CSS"],
  },
  {
    kicker: "Local & service",
    title: "Business Sites",
    text: "Sites for local and service businesses, salons, restaurants and cafes, plus landing pages that bring in enquiries.",
    tags: ["Next.js", "React", "Tailwind CSS", "Google Maps"],
  },
  {
    kicker: "Agents &",
    title: "AI Automation",
    text: "Instagram comment and DM auto-replies, WhatsApp keyword flows, lead capture, follow-up sequences and AI chatbots.",
    tags: ["Next.js", "Node.js", "Meta Graph API", "WhatsApp Cloud API"],
  },
  {
    kicker: "Search &",
    title: "SEO",
    text: "Technical SEO audits, on-page fixes, page speed and Core Web Vitals, schema markup and Search Console setup, so the site gets found on Google.",
    tags: ["Google Search Console", "Google Analytics", "Lighthouse", "Semrush"],
  },
  {
    kicker: "Claude &",
    title: "AI Skills",
    text: "Custom Claude skills and agent workflows that teach AI your own process, so repeat work like content, research and reports runs the same way every time.",
    tags: ["Claude", "Claude Code", "MCP", "n8n"],
  },
];

export const projects = [
  {
    name: "AuraChat",
    kind: "SaaS web app · Personal project",
    img: "/projects/aurachat.png",
    url: "https://aurachat-frontend-wz7l.vercel.app",
    cta: "Visit live",
    text: "An automation platform that answers Instagram comments, DMs, story replies and live chats, plus Facebook Page and WhatsApp messages, using keyword triggers.",
    tags: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    name: "Bhandari TechFab",
    kind: "Corporate product site · Client",
    img: "/projects/bhandari-techfab.png",
    url: "https://www.bhandaritechfab.com",
    cta: "Visit live",
    text: "Website for a GFRP rebar manufacturer with an interactive 3D product model, a GFRP-versus-steel comparison, a rebar calculator and a knowledge hub.",
    tags: ["Next.js", "React", "Three.js"],
  },
  {
    name: "IJARMY",
    kind: "Journal publishing platform · Client",
    img: "/projects/ijarmy.png",
    url: "https://www.ijarmy.com",
    cta: "Visit live",
    text: "Publishing platform for a peer-reviewed multidisciplinary research journal (ISSN 2583-794X) with online submission, author accounts and issue archives.",
    tags: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    name: "Shree Samarth Polytechnic",
    kind: "College website & portal · Client",
    img: "/projects/samarth.png",
    url: "https://samarth-institute-sage.vercel.app",
    cta: "Visit live",
    text: "Site for a diploma engineering institute in Parner, Ahmednagar, covering programs, admissions, placements, notices, online applications and portal login.",
    tags: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    name: "Ms Patil Construction",
    kind: "Corporate business site · Client",
    img: "/projects/ms-patil-construction.png",
    url: "https://ms-patil-client.vercel.app",
    cta: "Visit live",
    text: "Website for a PWD Class IV registered civil contractor in Dhule, Maharashtra, presenting 20+ years of work, in-house plants and projects across five states.",
    tags: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    name: "Gabriel Waves",
    kind: "Shopify store · Client",
    img: "/projects/gabriel-waves.png",
    url: "https://gabrielwaves.in",
    cta: "Visit live",
    text: "Wellness store for chakra pyramids, pendants and essential oils, with GST-inclusive pricing, reviews, chakra scanning and bulk-order enquiries.",
    tags: ["Shopify", "Liquid", "Theme Editor"],
  },
  {
    name: "Dauji Fashion",
    kind: "Shopify store · Client",
    img: "/projects/dauji.png",
    url: "https://www.linkedin.com/in/lokendrarajpurohit",
    cta: "View on LinkedIn",
    text: "Custom Shopify theme for a handwoven saree brand, with a bundle builder, wishlist and cash-on-delivery checkout.",
    tags: ["Shopify", "Liquid", "Theme Editor"],
  },
];

export const stack: Record<string, string[]> = {
  Frontend: ["React.js", "Next.js", "JavaScript (ES6+)", "TypeScript", "Redux Toolkit", "Tailwind CSS", "HTML5", "CSS3", "Vite"],
  Backend: ["Node.js", "Express.js", "RESTful APIs", "Socket.IO", "JWT Authentication"],
  Databases: ["MongoDB", "Mongoose ODM", "PostgreSQL"],
  "E-commerce": ["Shopify", "Shopify Liquid", "Theme Development", "App Development"],
  "DevOps & Tools": ["Git", "GitHub", "Docker", "Kubernetes", "Nginx", "PM2", "Vercel", "npm"],
  "AI & Automation": ["Claude", "Claude Skills", "MCP", "n8n", "AI Workflow Automation", "Webhooks"],
  SEO: ["Google Search Console", "Google Analytics", "Lighthouse", "Semrush"],
};

export const journey = [
  { when: "Mar 2026 – Now", what: "Full Stack Developer", where: "Tech Samrajya, Surat", text: "Client web apps, business websites and Shopify stores end to end, plus AI automation features and Docker-based CI/CD deployments." },
  { when: "Sep 2025 – Mar 2026", what: "Full Stack Developer Intern", where: "Tech Samrajya, Surat", text: "Responsive frontends and REST APIs on the MERN stack, and customised Shopify themes. Converted to full-time afterwards." },
  { when: "2026 – 2028", what: "MCA, Information Technology", where: "Parul Institute of Engineering & Technology, Vadodara", text: "Currently pursuing." },
  { when: "2022 – 2026", what: "BCA, Information Technology", where: "Veer Narmad South Gujarat University, Surat", text: "CGPA 8.85. Rank 1 in second year, Rank 2 in third year." },
];

export const steps = [
  ["Discovery", "We talk through the business, the goal and the requirements."],
  ["Scope & estimate", "You get a written scope, timeline and cost."],
  ["Structure & design", "Pages, flows and the look are agreed before any code."],
  ["Development", "I build in stages and share progress demos."],
  ["Testing & revisions", "Checked across devices, then refined with your feedback."],
  ["Deploy & handover", "It goes live on your accounts. Code and access are yours."],
  ["Maintenance", "Optional ongoing updates and support."],
];

export const faqs = [
  ["Who is Lokendra Rajpurohit?", "A full-stack developer based in Surat, India. I build business websites, Shopify stores, custom web apps and AI automations, and I also handle SEO. I take on selected freelance projects for clients anywhere."],
  ["What kinds of websites do you build?", "Business and local-service websites, Shopify stores, custom web apps and dashboards, and AI automation for Instagram and WhatsApp. I also do SEO work on new and existing sites, and build custom Claude skills and AI workflows."],
  ["Do you build and customise Shopify stores?", "Yes. Store setup, theme customisation in Liquid, product and collection structure, and custom features such as bundle builders and wishlists."],
  ["Do you offer SEO services?", "Yes. Technical SEO audits, on-page fixes, page speed and Core Web Vitals, schema markup and Search Console setup, for new builds and for sites that already exist."],
  ["Can you automate Instagram and WhatsApp replies?", "Yes. Instagram comment and DM auto-replies, WhatsApp keyword flows, lead capture and follow-up sequences, built on the official Meta Graph and WhatsApp Cloud APIs."],
  ["Do you work with clients outside India?", "Yes. I'm based in Surat and work remotely with clients anywhere, by email, WhatsApp or call."],
  ["How is the cost decided?", "After a short discussion about what you need, I send a written estimate with the scope and timeline. Nothing starts until you approve it."],
  ["Are domain and hosting fees included?", "No. Those are paid directly to the providers, on accounts that you own. I set everything up and hand over the access."],
  ["Who owns the website once it is built?", "You do. The source code, domain accounts and deployment are all handed over to you."],
  ["How do we get started?", "Send a message through the contact form, by email or on WhatsApp with a few lines about the project. I'll reply with questions or a time to talk."],
];

