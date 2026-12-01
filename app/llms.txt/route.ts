import { contact, faqs, projects, promises, services, stack } from "@/lib/data";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/* /llms.txt: a plain-text summary of the site for AI assistants, built from the same data the pages use. */
export function GET() {
  const text = `# ${site.name}

> ${site.description}

- Role: Full-stack developer and AI automations
- Based in: Surat, Gujarat, India. Works remotely with clients worldwide.
- Status: Open to selected freelance projects
- Website: ${site.url}
- Contact form: ${site.url}/contact
- Email: ${contact.email}
- LinkedIn: ${contact.linkedin}
- GitHub: ${contact.github}

## Services
${services.map((s) => `- ${s.kicker} ${s.title}: ${s.text}`).join("\n")}

## How projects run
${promises.map(([k, v]) => `- ${k}: ${v}`).join("\n")}

## Selected work
${projects.map((p) => `- ${p.name} (${p.kind}): ${p.text}${p.cta === "Visit live" ? ` ${p.url}` : ""}`).join("\n")}

## Tools
${Object.entries(stack).map(([k, v]) => `- ${k}: ${v.join(", ")}`).join("\n")}

## Frequently asked questions
${faqs.map(([q, a]) => `### ${q}\n${a}`).join("\n\n")}
`;
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
