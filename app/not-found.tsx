import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <div className="page nf">
      <header className="page__bar">
        <Link className="nav__brand" href="/">Lokendra</Link>
        <Link className="btn btn--line btn--sm" href="/contact">Contact</Link>
      </header>
      <main className="nf__main">
        <p className="nf__num" aria-hidden="true"><span>4</span><span className="nf__zero"><i /></span><span>4</span></p>
        <h1>This page <em>doesn&apos;t exist.</em></h1>
        <p>The link may be old or mistyped. Everything I build lives on the home page.</p>
        <div className="nf__cta">
          <Link className="btn" href="/">Back to the portfolio</Link>
          <Link className="btn btn--line" href="/#work">See my work</Link>
        </div>
      </main>
      <div className="nf__tape" aria-hidden="true"><div>{Array.from({ length: 12 }, (_, i) => <span key={i}>404 · Page not found ·</span>)}</div></div>
    </div>
  );
}
