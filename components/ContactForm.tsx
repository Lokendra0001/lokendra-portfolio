"use client";

import { useState } from "react";

// each kind of work with a small line icon (24x24 stroke paths)
const TOPIC_ICONS: Record<string, string> = {
  "Website": "M3 7a2.500 2.500 0 0 1 2.500-2.500h13A2.500 2.500 0 0 1 21 7v10a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 17zM3 9.500h18M6.500 7h.01M9.500 7h.01",
  "Shopify store": "M5 8.500h14l-1 11.500H6zM9 8.500V7a3 3 0 0 1 6 0v1.500",
  "Web app": "M4 5h16v14H4zM4 10h16M10 10v9",
  "AI automation": "M11 3.500l1.900 5.600L18.500 11l-5.600 1.900L11 18.500l-1.900-5.600L3.500 11l5.600-1.900zM18.500 15.500l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8z",
  "SEO": "M10.500 17a6.500 6.500 0 1 1 0-13 6.500 6.500 0 0 1 0 13zM15.300 15.300 21 21M7.500 11.500l2 -2 1.500 1.500 2.500-2.500",
  "Something else": "M4 5h16v11H10l-5 4v-4H4zM8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01",
};
const TOPICS = Object.keys(TOPIC_ICONS);

export default function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState("sending"); setError("");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, topic }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "The message could not be sent. Please try again.");
      form.reset(); setState("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "The message could not be sent. Please try again."); setState("error");
    }
  };

  if (state === "sent")
    return (
      <div className="cform cform--done" role="status">
        <span className="cform__tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.500" /></svg></span>
        <h2>Message sent.</h2>
        <p>Thanks for writing. It&apos;s in my inbox now, and I&apos;ll reply to your email with questions or a time to talk.</p>
        <button className="btn btn--line" onClick={() => setState("idle")}>Send another</button>
      </div>
    );

  return (
    <form className="cform" onSubmit={submit}>
      <div className="cform__row">
        <label>Your name<input name="name" type="text" autoComplete="name" required minLength={2} maxLength={80} placeholder="Full name" /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={120} placeholder="you@company.com" /></label>
      </div>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="cform__opts" role="radiogroup" aria-label="What do you need?">
          {TOPICS.map((t) => (
            <button type="button" key={t} role="radio" aria-checked={t === topic} className={t === topic ? "is-on" : ""} onClick={() => setTopic(t)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={TOPIC_ICONS[t]} /></svg>
              <span>{t}</span>
              <i />
            </button>
          ))}
        </div>
      </fieldset>
      <label>About the project<textarea name="message" required minLength={10} maxLength={4000} rows={6} placeholder="What it is, who it's for, and any deadline or budget you have in mind." /></label>
      {/* left empty by people; bots fill it in and are ignored */}
      <label className="cform__hp" aria-hidden="true">Company<input name="company" type="text" tabIndex={-1} autoComplete="off" /></label>
      <div className="cform__end">
        <button className="btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 12 12 2M4 2h8v8" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
        <p className="cform__note" role="alert">{state === "error" ? error : ""}</p>
      </div>
    </form>
  );
}
