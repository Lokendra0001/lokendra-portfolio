"use client";

import { useEffect, useRef, useState } from "react";
import ReelPlayer from "./ReelPlayer";
import WipeLink from "./WipeLink";
import { initSite } from "@/lib/animations";
import { contact, facts, faqs, journey, manifesto, projects, promises, services, stack, steps } from "@/lib/data";
import { icons } from "@/lib/icons";

const pad = (n: number) => String(n).padStart(2, "0");
const vars = (v: Record<string, number | string>) => v as React.CSSProperties;
const links = [["About", "#about"], ["Services", "#services"], ["Work", "#work"], ["Process", "#process"]];
const BUILDS = ["websites", "Shopify stores", "web apps", "AI automations"];
const REEL = "/showreel.mp4?v=3"; // bump when the file is re-rendered, so browsers drop the cached one
const TOOLS = Object.values(stack).flat();

/* Brand colours that are too dark for this page are drawn in the text colour instead. */
function tint(hex: string) {
  const n = parseInt(hex, 16), l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return l < 0.28 ? "#f3f1ea" : `#${hex}`;
}
const colorOf = (name: string) => (icons[name] ? tint(icons[name][0]) : "#c9f24d");

/* A tool's brand mark; tools without one (e.g. "RESTful APIs") get a neutral code glyph. */
function Logo({ name }: { name: string }) {
  const ic = icons[name];
  return (
    <svg className="logo" viewBox="0 0 24 24" fill={ic ? tint(ic[0]) : "currentColor"} aria-hidden="true">
      <path d={ic ? ic[1] : "M8.7 6.3 3 12l5.7 5.7 1.4-1.4L5.8 12l4.3-4.3zM15.3 6.3l-1.4 1.4 4.3 4.3-4.3 4.3 1.4 1.4L21 12z"} />
    </svg>
  );
}
const Chips = ({ items }: { items: string[] }) => (
  <ul className="chips">{items.map((t) => <li key={t}><Logo name={t} />{t}</li>)}</ul>
);

/* A heading split into lines; each line rises from behind its own mask. */
function Lines({ lines }: { lines: React.ReactNode[] }) {
  return (
    <span data-lines>
      {lines.map((l, i) => (
        <span className="line" key={i}><span className="line__in">{l}</span></span>
      ))}
    </span>
  );
}

function Marquee({ items, className = "", dur = 30, logos }: { items: string[]; className?: string; dur?: number; logos?: boolean }) {
  return (
    <div className={"mq " + className} aria-hidden="true" data-dur={dur}>
      <div>{[0, 1].map((n) => items.map((t) => <span key={n + t}>{logos && <Logo name={t} />}{t}</span>))}</div>
    </div>
  );
}

function SuratTime() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <>{time}</>;
}

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2 12 12 2M4 2h8v8" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [faq, setFaq] = useState(0);
  const [copied, setCopied] = useState("Copy address");
  const [reel, setReel] = useState(false);
  const [menu, setMenu] = useState(false);
  // the phone menu covers the page: stop it scrolling underneath, close on Escape
  useEffect(() => {
    // toggled on the element, not through className: the intro script owns the other classes on it
    root.current!.classList.toggle("is-menu", menu);
    if (!menu) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", onKey); };
  }, [menu]);

  useEffect(() => initSite(root.current!), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied("Copied");
    } catch {
      setCopied("Select the address to copy");
    }
    setTimeout(() => setCopied("Copy address"), 2000);
  };

  const ways = [
    ["WhatsApp", "Chat with me now", contact.whatsapp],
    ["Email", contact.email, `mailto:${contact.email}`],
    ["LinkedIn", "lokendrarajpurohit", contact.linkedin],
    ["GitHub", "Lokendra0001", contact.github],
    ["Resume", "Download the PDF", contact.resume],
  ];

  return (
    <div ref={root} className="site is-loading">
      <div className="cursor" aria-hidden="true"><span /></div>
      <div className="progress" aria-hidden="true"><i /></div>

      <div className="loader" aria-hidden="true">
        {/* shutters: a dark set lifts first, a lime set follows it, then the page is underneath */}
        <div className="loader__cols">{[0, 1, 2, 3, 4].map((i) => <span key={i}><b /><i /></span>)}</div>
        <div className="loader__body">
          <p className="loader__top"><span>Portfolio 2026</span><span>Full-stack · Shopify · AI</span></p>
          {/* outlined name that fills with lime, letter by letter, as the count climbs */}
          <p className="loader__word">
            {[..."Lokendra"].map((c, i) => (
              <span key={i} style={vars({ "--i": i })}><em>{c}</em><em className="loader__ink">{c}</em></span>
            ))}
          </p>
          <div className="loader__foot">
            <span className="loader__label">Building the experience</span>
            <div className="loader__bar"><i /></div>
            <p className="loader__count"><span>0</span><i>%</i></p>
          </div>
        </div>
      </div>

      <header className="nav">
        <a className="nav__brand" href="#top">Lokendra</a>
        <nav aria-label="Sections">
          <span className="nav__pill" aria-hidden="true" />
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <WipeLink className="btn btn--sm" href="/contact">Let&apos;s talk</WipeLink>
        <button className="nav__burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}><i /><i /></button>
      </header>

      {/* back to top: appears after the first screen; its ring fills with how far down the page you are */}
      <a className="totop" href="#top" aria-label="Back to top">
        <svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24.5" /><circle className="totop__ring" cx="26" cy="26" r="24.5" pathLength="1" /></svg>
        <svg className="totop__rocket" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 1.8c3.1 2.6 4.7 6.200 4.700 9.900 0 1.700-.3 3.300-.9 4.700H8.200c-.6-1.400-.9-3-.9-4.700 0-3.700 1.600-7.300 4.700-9.900zM7.600 13.200 4.300 17.800l4.300-1.100zM16.400 13.200l3.300 4.600-4.300-1.100zM10.200 17.600h3.600l-.5 2h-2.600z" />
          <circle cx="12" cy="9.600" r="1.900" />
        </svg>
        <i className="totop__flame" />
      </a>

      {/* phone and tablet menu: opens as a circle growing out of the burger */}
      <div className="menu" id="menu" aria-hidden={!menu} data-lenis-prevent onClick={(e) => (e.target as HTMLElement).closest("a") && setMenu(false)}>
        <nav aria-label="Menu">
          {[...links, ["Contact", "#contact"]].map(([label, href], i) => (
            <a key={href} href={href} tabIndex={menu ? 0 : -1} style={vars({ "--i": i })}><span>{pad(i + 1)}</span>{label}</a>
          ))}
        </nav>
        <p className="menu__foot">
          <a href={contact.whatsapp} target="_blank" rel="noopener" tabIndex={menu ? 0 : -1}>WhatsApp</a>
          <a href={`mailto:${contact.email}`} tabIndex={menu ? 0 : -1}>Email</a>
          <a href={contact.linkedin} target="_blank" rel="noopener" tabIndex={menu ? 0 : -1}>LinkedIn</a>
          <a href={contact.github} target="_blank" rel="noopener" tabIndex={menu ? 0 : -1}>GitHub</a>
        </p>
      </div>

      {reel && <ReelPlayer src={REEL} poster="/showreel-poster.jpg?v=3" onClose={() => setReel(false)} />}

      <main>
        {/* ---------- hero: copy, then the showreel pops up and grows to full screen ---------- */}
        <section className="hero" id="top">
          <div className="aurora" aria-hidden="true"><i /><i /></div>
          <div className="hero__copy">
            <p className="chip" data-fade>Available for selected freelance projects</p>
            <h1 aria-label="I build websites, Shopify stores, web apps and AI automations that just work.">
              <Lines lines={[
                "I build",
                <span className="swap" key="s">{BUILDS.map((w) => <span key={w}>{w}</span>)}</span>,
                "that just work.",
              ]} />
            </h1>
            <div className="hero__row">
              <p className="lead" data-fade>
                I&apos;m Lokendra Rajpurohit, a full-stack developer in Surat. Business websites, Shopify storefronts and custom web apps that are fast, usable and easy to maintain.
              </p>
              <div className="hero__cta" data-fade>
                <a className="btn magnet" href="#work">View my work <Arrow /></a>
                <a className="btn btn--line magnet" href={contact.resume} target="_blank" rel="noopener">Resume</a>
              </div>
            </div>
          </div>
          <div className="stage">
            <div className="stage__pin">
              <div className="player">
                <div className="player__in">
                  {/* no autoplay: it starts from the beginning when scrolled into view (see animations.ts) */}
                  <video src={REEL} poster="/showreel-poster.jpg?v=3" muted loop playsInline preload="auto" />
                  <div className="player__top"><span>Showreel 2026</span><span>Lokendra Rajpurohit</span></div>
                  <button className="player__play magnet" onClick={() => setReel(true)} data-cursor="Play" aria-label="Play the showreel">
                    <svg viewBox="0 0 200 200" className="ring" aria-hidden="true">
                      <defs><path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
                      {/* textLength fits the copy to the circle exactly, so the ends never overlap */}
                      <text><textPath href="#ring" textLength="484" lengthAdjust="spacing">PLAY SHOWREEL • PLAY SHOWREEL •</textPath></text>
                    </svg>
                    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z" fill="currentColor" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Marquee className="band" items={["Websites", "Shopify stores", "Web apps", "AI automation", "REST APIs", "Dashboards"]} dur={26} />

        {/* ---------- about: bento ---------- */}
        <section className="about" id="about">
          <div className="bento">
            <article className="tile tile--bio glow">
              <p className="tag">About</p>
              <p className="manifesto">
                {manifesto.split(" ").map((w, i) => <span className="mw" key={i}>{w} </span>)}
              </p>
            </article>
            <article className="tile tile--stat glow" data-pop><strong data-count="7">7</strong><span>client and product builds shown here</span></article>
            <article className="tile tile--stat tile--lime" data-pop><strong data-count="8.85" data-dec="2">8.85</strong><span>CGPA in BCA at VNSGU, Surat</span></article>
            <article className="tile tile--stat glow" data-pop><strong>#<b data-count="1">1</b></strong><span>class rank, second year of BCA</span></article>
            <a className="tile tile--cta glow" href="#contact" data-pop data-cursor="Talk">
              <p className="tag">Freelance</p>
              <strong>Have a project in mind?</strong>
              <span>Start a conversation <i><Arrow /></i></span>
            </a>
            <article className="tile tile--facts glow" data-pop>
              <dl>
                {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </article>
          </div>
        </section>

        {/* ---------- services: one card at a time slides over the last ---------- */}
        <section className="services" id="services">
          <div className="head">
            <p className="tag" data-fade>Services</p>
            <h2><Lines lines={["What I build", <>for <em>clients</em></>]} /></h2>
          </div>
          <div className="pile" style={vars({ "--n": services.length })}>
            <div className="pile__pin">
              {services.map((s, i) => (
                <article className="svc" key={s.title}>
                  <span className="svc__no">{pad(i + 1)}<i> / {pad(services.length)}</i></span>
                  <h3><span>{s.kicker}</span> {s.title}</h3>
                  <div>
                    <p>{s.text}</p>
                    <Chips items={s.tags} />
                  </div>
                </article>
              ))}
            </div>
          </div>
          <ul className="promises">
            {promises.map(([t, d], i) => (
              <li key={t} data-fade><span>{pad(i + 1)}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
        </section>

        {/* ---------- work: one project at a time in a browser frame ---------- */}
        <section className="work" id="work">
          <div className="work__head">
            <div>
              <p className="tag" data-fade>Selected work</p>
              <h2><Lines lines={["Live projects,", <><em>real</em> clients</>]} /></h2>
            </div>
            <div className="work__count" data-fade>
              <strong>0<b data-count={projects.length}>{projects.length}</b></strong>
              <p>Builds across SaaS, corporate sites, publishing, education and e-commerce. Every one opens the working product.</p>
            </div>
          </div>
          <div className="deck" style={vars({ "--n": projects.length })}>
            <div className="deck__pin">
              <div className="deck__info">
                {projects.map((p, i) => (
                  <article className={"proj" + (i === 0 ? " is-on" : "")} key={p.name} data-host={new URL(p.url).host.replace("www.", "")}>
                    <p className="proj__no">{pad(i + 1)}<i> / {pad(projects.length)}</i></p>
                    <p className="tag">{p.kind}</p>
                    <h3>{p.name}</h3>
                    <p className="proj__text">{p.text}</p>
                    <Chips items={p.tags} />
                    <a className="btn" href={p.url} target="_blank" rel="noopener">{p.cta} <Arrow /></a>
                  </article>
                ))}
              </div>
              <div className="frame">
                <div className="frame__bar"><b /><b /><b /><span className="frame__url">{new URL(projects[0].url).host.replace("www.", "")}</span></div>
                <div className="frame__view">
                  {projects.map((p, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className={i === 0 ? "is-on" : ""} src={p.img} alt={`${p.name} screenshot`} width={1440} height={900} key={p.name} />
                  ))}
                </div>
              </div>
              <ol className="deck__dots" aria-hidden="true">
                {projects.map((p, i) => <li key={p.name} className={i === 0 ? "is-on" : ""} />)}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- stack + journey ---------- */}
        <section className="stackx" id="stack">
          <Marquee className="logos" items={TOOLS.filter((t) => icons[t]).slice(0, 14)} dur={46} logos />
          <Marquee className="logos logos--rev" items={TOOLS.filter((t) => icons[t]).slice(14)} dur={50} logos />
          <div className="inner">
            <div className="head">
              <p className="tag" data-fade>Stack</p>
              <h2><Lines lines={["Tools I use", <>every <em>day</em></>]} /></h2>
            </div>
            <div className="groups">
              {Object.entries(stack).map(([group, items], i) => (
                <div className="group" key={group}>
                  <div className="group__name" data-fade>
                    <span>{pad(i + 1)}</span>
                    <h3>{group}</h3>
                  </div>
                  <ul className="tools">
                    {items.map((t) => (
                      // the li is moved by the reveal; the inner span owns the hover lift, so the two never fight
                      <li className="tool" key={t} style={vars({ "--c": colorOf(t) })} data-pop><span className="tool__in"><Logo name={t} />{t}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="journey">
              <p className="tag" data-fade>Experience &amp; education</p>
              <ol className="timeline">
                <i className="timeline__line" />
                {journey.map((j) => (
                  <li key={j.what} data-fade>
                    <time>{j.when}</time>
                    <div><h3>{j.what}</h3><p className="timeline__where">{j.where}</p></div>
                    <p>{j.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- process: steps light up beside a sticky counter ---------- */}
        <section className="proc" id="process">
          <div className="proc__side">
            <p className="tag">Process</p>
            <h2><Lines lines={["From first call", <>to <em>handover</em></>]} /></h2>
            <p className="proc__num"><span>01</span><i> / {pad(steps.length)}</i></p>
          </div>
          <ol className="proc__list">
            {steps.map(([t, d], i) => (
              <li key={t} className={i === 0 ? "is-on" : ""}>
                <span>{pad(i + 1)}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- faq ---------- */}
        <section className="faq">
          <div className="head">
            <p className="tag" data-fade>FAQ</p>
            <h2><Lines lines={["Before", <em key="e">you ask</em>]} /></h2>
          </div>
          <div className="faq__list">
            {faqs.map(([q, a], i) => (
              <div className={"faq__item" + (faq === i ? " is-open" : "")} key={q} data-fade>
                <button id={`faq-q-${i}`} aria-expanded={faq === i} aria-controls={`faq-a-${i}`} onClick={() => setFaq(faq === i ? -1 : i)}>
                  <span>{q}</span><i />
                </button>
                <div className="faq__body" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <p>{a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- contact ---------- */}
        <section className="contact" id="contact">
          <Marquee className="huge" items={["Let's build it together"]} dur={22} />
          <div className="contact__grid">
            <div className="contact__lead">
              <p className="tag" data-fade>Contact</p>
              <h2><Lines lines={["Have a project", <>in <em>mind?</em></>]} /></h2>
              <p data-fade>Send a few lines about what you need. I&apos;ll reply with questions or a time to talk, then a written scope, timeline and estimate.</p>
              <div className="contact__cta" data-fade>
                <WipeLink className="btn" href="/contact">Send a message <Arrow /></WipeLink>
                <button className="btn btn--line" onClick={copy}>{copied}</button>
              </div>
            </div>
            <ul className="ways">
              {ways.map(([k, v, href], i) => (
                <li key={k}>
                  <a className="way" href={href} target="_blank" rel="noopener">
                    <span className="way__no">{pad(i + 1)}</span>
                    <span className="way__k">{k}</span>
                    <span className="way__v">{v}</span>
                    <span className="way__go"><Arrow /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <footer className="foot">
            <span>© 2026 Lokendra Rajpurohit</span>
            <span>Surat, <SuratTime /> IST</span>
            <a href="#top">Back to top ↑</a>
          </footer>
        </section>
      </main>
    </div>
  );
}
