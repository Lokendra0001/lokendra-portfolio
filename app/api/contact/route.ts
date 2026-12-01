import nodemailer from "nodemailer";
import { contact } from "@/lib/data";

export const runtime = "nodejs";

/* Contact form -> an email in the owner's inbox.
   Sends through Resend when RESEND_API_KEY is set, otherwise through SMTP (SMTP_USER + SMTP_PASS, Gmail by default).
   The visitor's address goes in Reply-To, so answering the email answers them. */

const TOPICS = ["Website", "Shopify store", "Web app", "AI automation", "SEO", "Something else"];
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim(); // nothing user-typed may add a header line

// at most 5 messages per address per 10 minutes (per server instance; enough to stop a script hammering the form)
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now); hits.set(ip, recent);
  return recent.length > 5;
}

const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return fail("That request could not be read.", 400); }
  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");

  if (str("company")) return Response.json({ ok: true }); // hidden field only bots fill in: pretend it worked
  const name = oneLine(str("name")), email = oneLine(str("email")), topic = str("topic"), message = str("message");
  if (name.length < 2 || name.length > 80) return fail("Please enter your name.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) return fail("Please enter a valid email address.", 400);
  if (!TOPICS.includes(topic)) return fail("Please choose what you need.", 400);
  if (message.length < 10 || message.length > 4000) return fail("Please write a few lines about the project (10 to 4000 characters).", 400);
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown")) return fail("Too many messages in a short time. Please try again in a few minutes.", 429);

  const to = process.env.CONTACT_TO || contact.email;
  const subject = `Portfolio enquiry: ${topic} — ${name}`;
  const text = `Name: ${name}\nEmail: ${email}\nNeeds: ${topic}\n\n${message}`;
  const html = `<div style="font:15px/1.6 system-ui,sans-serif;color:#111"><h2 style="margin:0 0 12px">New enquiry from your portfolio</h2><p style="margin:0"><b>Name:</b> ${esc(name)}<br><b>Email:</b> <a href="mailto:${esc(email)}">${esc(email)}</a><br><b>Needs:</b> ${esc(topic)}</p><p style="margin:16px 0 0;white-space:pre-wrap;padding:14px 16px;background:#f4f4f1;border-radius:10px">${esc(message)}</p><p style="margin:16px 0 0;color:#666">Reply to this email to answer ${esc(name)} directly.</p></div>`;

  try {
    if (process.env.RESEND_API_KEY) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>", to: [to], reply_to: email, subject, text, html }),
      });
      if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
    } else if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      const port = Number(process.env.SMTP_PORT || 465);
      const mail = nodemailer.createTransport({ host: process.env.SMTP_HOST || "smtp.gmail.com", port, secure: port === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
      await mail.sendMail({ from: process.env.CONTACT_FROM || `"Portfolio contact" <${process.env.SMTP_USER}>`, to, replyTo: `"${name.replace(/"/g, "")}" <${email}>`, subject, text, html });
    } else {
      console.error("Contact form: no mail provider configured. Set RESEND_API_KEY, or SMTP_USER and SMTP_PASS.");
      return fail("The form isn't connected to email yet. Please use WhatsApp or email for now.", 503);
    }
  } catch (err) {
    console.error("Contact form: sending failed.", err);
    return fail("The message could not be sent. Please try again, or use WhatsApp or email.", 502);
  }
  return Response.json({ ok: true });
}
