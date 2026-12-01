"use client";

import { useRouter } from "next/navigation";

/* A link that changes page behind a curtain: five lime shutters rise to cover the screen,
   the route changes underneath, and they lift away to reveal the new page.
   The curtain lives on <body>, which survives the navigation, so one element does both halves. */
export default function WipeLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const router = useRouter();
  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new tab / window: leave it to the browser
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.querySelector(".wipe")) return;
    e.preventDefault();
    const el = document.createElement("div");
    el.className = "wipe";
    el.innerHTML = [0, 1, 2, 3, 4].map((i) => `<i style="--i:${i}"></i>`).join("");
    document.body.appendChild(el);
    void el.offsetWidth; // let it render off-screen first, so the rise animates
    el.classList.add("is-in");
    router.prefetch(href);
    setTimeout(() => {
      router.push(href);
      const target = new URL(href, location.href).pathname, t0 = Date.now();
      const wait = () => {
        if (location.pathname !== target && Date.now() - t0 < 4000) return requestAnimationFrame(wait);
        setTimeout(() => { el.classList.add("is-out"); setTimeout(() => el.remove(), 1100); }, 120);
      };
      wait();
    }, 720);
  };
  return <a href={href} className={className} onClick={go}>{children}</a>;
}
