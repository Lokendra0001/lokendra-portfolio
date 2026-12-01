import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

// The loader plays once per page load. Coming back from another page (contact) in the same visit skips it;
// a real refresh starts over, because this module is loaded afresh.
let introSeen = false;

export function initSite(root: HTMLElement) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const q = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = root) => r.querySelector(s) as T;
  const qa = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = root) => Array.from(r.querySelectorAll(s)) as T[];

  // a reload always starts at the hero, wherever the page was scrolled to before
  history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  const toTop = () => window.scrollTo(0, 0);
  addEventListener("pagehide", toTop); // leave from the top, so there is nothing to restore
  const lenis = reduce ? null : new Lenis({ lerp: 0.1 });
  const raf = (t: number) => lenis?.raf(t * 1000);
  if (lenis) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    lenis.stop();
  }

  const onAnchor = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
    const target = a && document.querySelector(a.getAttribute("href")!);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
    else target.scrollIntoView();
  };
  root.addEventListener("click", onAnchor);

  let alive = true;
  const ctx = gsap.context(() => {
    const rise = { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.09 };

    /* ---------- loader: count up, wipe away, then the showreel pops up ---------- */
    if (reduce) {
      gsap.set(".loader", { display: "none" });
      root.classList.remove("is-loading");
    } else {
      const count = { v: 0 }, countEl = q(".loader__count span"), loader = q(".loader");
      const fromCentre = { each: 0.07, from: "center" as const };
      const intro = gsap.timeline({ paused: true, onComplete: () => { introSeen = true; lenis?.start(); ScrollTrigger.refresh(); } });
      if (introSeen) {
        // no loader: just the hero arriving, timed to start as the page-change curtain lifts
        gsap.set(".loader", { display: "none" });
        root.classList.remove("is-loading");
        intro.addLabel("hero", 0.25);
      } else intro
        .from(".loader__word span", { yPercent: 115, duration: 1, ease: "expo.out", stagger: 0.05 })
        .from(".loader__top span, .loader__foot > *", { opacity: 0, y: 14, duration: 0.7, ease: "power2.out", stagger: 0.06 }, 0.2)
        // one number drives the count, the bar and the lime rising inside the letters (--p)
        .to(count, { v: 100, duration: 2.1, ease: "power2.inOut", onUpdate: () => { countEl.textContent = String(Math.round(count.v)); loader.style.setProperty("--p", String(count.v / 100)); } }, 0.3)
        .to(".loader__word", { scale: 1.04, duration: 0.5, ease: "power2.out" }, ">")
        .to(".loader__word span", { yPercent: -115, duration: 0.8, ease: "expo.in", stagger: 0.035 }, ">-0.2")
        .to(".loader__top span, .loader__foot > *", { opacity: 0, y: -14, duration: 0.4, ease: "power2.in" }, "<")
        .add(() => root.classList.remove("is-loading"))
        .to(".loader__cols i", { yPercent: -101, duration: 0.9, ease: "expo.inOut", stagger: fromCentre }, ">-0.25")
        .to(".loader__cols b", { yPercent: -101, duration: 0.9, ease: "expo.inOut", stagger: fromCentre }, "<0.14")
        .set(".loader", { display: "none" })
        .addLabel("hero", "-=0.5");
      intro
        .from(".hero .line__in", rise, "hero")
        .from(".hero [data-fade]", { y: 26, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out" }, "-=0.9")
        .from(".nav", { opacity: 0, duration: 1, ease: "power2.out" }, "<") // opacity only: its transform belongs to the CSS hide/show
        .from(".player__in", { yPercent: 45, scale: 0.35, rotateX: 38, opacity: 0, duration: 1.6, ease: "expo.out" }, "-=1.1")
        .from(".player__play", { scale: 0, duration: 1, ease: "back.out(1.6)" }, "-=0.7");
      document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => { if (!alive) return; window.scrollTo(0, 0); lenis?.scrollTo(0, { immediate: true, force: true }); intro.play(); })));
    }

    /* ---------- hero video: plays only while it is on screen, from the start the first time ---------- */
    const heroVid = q<HTMLVideoElement>(".player video");
    ScrollTrigger.create({
      trigger: ".player", start: "top 55%", end: "bottom 15%",
      onToggle: (self) => { if (self.isActive) heroVid.play().catch(() => {}); else heroVid.pause(); },
    });

    /* ---------- chrome: progress, nav, rotating headline word ---------- */
    gsap.to(".progress i", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
    // nav bubble: sits behind the link of the section on screen, slides there on scroll or click
    const navLinks = qa(".nav nav a") as HTMLAnchorElement[], pill = q(".nav__pill");
    const navSecs = navLinks.map((a) => q(a.getAttribute("href")!)), navEnd = q("#contact");
    let navCur = -2, navLock = 0;
    const navGo = (i: number) => {
      if (i === navCur) return;
      const first = navCur < 0; navCur = i;
      navLinks.forEach((a, k) => a.classList.toggle("is-active", k === i));
      const a = navLinks[i];
      if (!a || !a.offsetWidth) { gsap.to(pill, { opacity: 0, duration: 0.3, overwrite: true }); return; }
      // coming from nothing it grows in place; otherwise it slides over with a little overshoot
      if (first) gsap.set(pill, { x: a.offsetLeft, width: a.offsetWidth, scale: 0.6 });
      gsap.to(pill, { x: a.offsetLeft, width: a.offsetWidth, scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.6)", overwrite: true });
    };
    const navSpy = () => {
      if (performance.now() < navLock) return; // a click already chose; don't flicker through the sections in between
      const line = innerHeight * 0.45;
      let i = -1;
      navSecs.forEach((s, k) => { if (s.getBoundingClientRect().top <= line) i = k; });
      if (navEnd.getBoundingClientRect().top <= line) i = -1;
      navGo(i);
    };
    // on small screens the bar gets out of the way while reading down and returns on the way up
    // it hides as soon as you read down, and only comes back after a deliberate scroll up (not a twitch)
    let navTurn = 0, navDir = 0, navLast = 0;
    const navHide = (self: ScrollTrigger) => {
      const y = self.scroll(), nav = q(".nav");
      if (self.direction !== navDir) { navDir = self.direction; navTurn = navLast; } // where the scroll last changed direction
      navLast = y;
      if (innerWidth >= 900 || y < 160 || root.classList.contains("is-menu")) nav.classList.remove("is-hidden");
      else if (navDir === 1 && y - navTurn > 12) nav.classList.add("is-hidden");
      else if (navDir === -1 && navTurn - y > 90) nav.classList.remove("is-hidden");
    };
    const toTopBtn = q(".totop");
    let toTopGone = false;
    // click: a short rumble, then the button lifts off like a rocket while the page scrolls up under it
    toTopBtn.addEventListener("click", () => {
      if (reduce || toTopBtn.classList.contains("is-launch")) return;
      toTopBtn.classList.add("is-launch");
      toTopGone = true;
      // once it has flown off it stays gone: it must not pop back into its corner while the page is still scrolling up
      gsap.timeline({ onComplete: () => {
        // snap it out of sight before putting it back in its corner, so there is no fade-out down there
        toTopBtn.classList.add("is-gone"); toTopBtn.classList.remove("is-on", "is-launch"); gsap.set(toTopBtn, { clearProps: "transform" });
        setTimeout(() => toTopBtn.classList.remove("is-gone"), 100);
      } })
        .to(toTopBtn, { x: "random(-3, 3)", y: "random(-2, 2)", duration: 0.045, repeat: 7, repeatRefresh: true, ease: "none" })
        .to(toTopBtn, { x: 0, y: () => -(innerHeight + 160), scaleX: 0.88, scaleY: 1.18, duration: 0.95, ease: "power3.in" });
    });
    const toTopSpy = (self: ScrollTrigger) => {
      const far = self.scroll() > innerHeight * 0.8;
      if (!far) toTopGone = false; // back near the top: the next scroll down may show it again
      toTopBtn.classList.toggle("is-on", far && !toTopGone); toTopBtn.style.setProperty("--sp", self.progress.toFixed(4)); };
    ScrollTrigger.create({ onUpdate: (self) => { navSpy(); navHide(self); toTopSpy(self); }, onRefresh: () => { const i = navCur; navCur = -2; navGo(i); if (i < 0) navCur = i; } });
    navLinks.forEach((a, i) => a.addEventListener("click", () => { navLock = performance.now() + 1500; navGo(i); }));
    const words = qa(".swap span");
    if (!reduce) {
      gsap.set(words.slice(1), { yPercent: 110 });
      const swap = gsap.timeline({ repeat: -1, delay: 4.5 });
      words.forEach((w, i) => {
        const next = words[(i + 1) % words.length];
        // immediateRender off: otherwise the last pair would park the first word off-screen before the loop starts
        swap.to(w, { yPercent: -110, duration: 0.7, ease: "expo.inOut" }, "+=1.7").fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "expo.inOut", immediateRender: false }, "<");
      });
      gsap.to(".ring", { rotation: 360, duration: 14, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
    } else gsap.set(words.slice(1), { display: "none" });

    /* ---------- marquees: always moving, faster while you scroll ---------- */
    if (!reduce) {
      const loops = qa(".mq > div").map((el) => {
        const rev = el.parentElement!.className.includes("--rev");
        return gsap.fromTo(el, { xPercent: rev ? -50 : 0 }, { xPercent: rev ? 0 : -50, duration: Number(el.parentElement!.dataset.dur), ease: "none", repeat: -1 });
      });
      ScrollTrigger.create({
        onUpdate: (self) => {
          const boost = 1 + Math.min(5, Math.abs(self.getVelocity()) / 500);
          loops.forEach((l) => { gsap.to(l, { timeScale: boost, duration: 0.2, overwrite: true }); gsap.to(l, { timeScale: 1, duration: 1, delay: 0.2 }); });
        },
      });
    }

    const mm = gsap.matchMedia();

    /* ---------- hero: the player grows to fill the screen, then holds ---------- */
    mm.add("(min-width: 900px)", () => {
      gsap.fromTo(".player", { scale: 0.7, borderRadius: 32 }, {
        scale: 1, borderRadius: 0, ease: "none",
        scrollTrigger: { trigger: ".stage", start: "top 85%", end: "top top", scrub: true },
      });
      gsap.to(".hero__copy", { opacity: 0, y: -60, ease: "none", scrollTrigger: { trigger: ".stage", start: "top 60%", end: "top 10%", scrub: true } });
    });
    if (!reduce) gsap.to(".aurora i", { xPercent: (i) => (i ? -30 : 30), yPercent: (i) => (i ? 20 : -15), duration: 9, ease: "sine.inOut", repeat: -1, yoyo: true });

    /* ---------- shared reveals ---------- */
    if (!reduce) {
      qa("main > section:not(.hero) [data-lines]").forEach((el) => gsap.from(qa(".line__in", el), { ...rise, scrollTrigger: { trigger: el, start: "top 88%" } }));
      // hidden up front, so nothing flashes visible before its reveal starts
      const reveal = (els: HTMLElement[], from: gsap.TweenVars, ease: string) => {
        gsap.set(els, from);
        ScrollTrigger.batch(els, {
          start: "top 94%", once: true,
          onEnter: (batch) => gsap.to(batch, { y: 0, scale: 1, opacity: 1, duration: 1, ease, stagger: 0.07, overwrite: true }),
        });
      };
      reveal(qa("main > section:not(.hero) [data-fade]"), { y: 36, opacity: 0 }, "power3.out");
      reveal(qa("[data-pop]"), { y: 50, scale: 0.9, opacity: 0 }, "expo.out");
      gsap.from(".tile--bio", { y: 60, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".bento", start: "top 85%" } });
    }
    qa("[data-count]").forEach((el) => {
      const end = parseFloat(el.dataset.count!), dec = Number(el.dataset.dec || 0), o = { v: 0 };
      if (!reduce) el.textContent = (0).toFixed(dec); // start from zero, not from the final value
      ScrollTrigger.create({
        trigger: el, start: "top 90%", once: true,
        onEnter: () => gsap.to(o, { v: end, duration: reduce ? 0 : 1.8, ease: "power3.out", onUpdate: () => { el.textContent = o.v.toFixed(dec); } }),
      });
    });
    gsap.fromTo(".manifesto .mw", { opacity: 0.22 }, {
      opacity: 1, stagger: 0.1, ease: "none",
      scrollTrigger: { trigger: ".manifesto", start: "top 80%", end: "bottom 50%", scrub: true },
    });

    /* ---------- services: pinned; each card slides up over the pile, which sinks back ---------- */
    const pile = qa(".svc");
    if (reduce) gsap.set(pile.slice(0, -1), { display: "none" });
    else {
      const tl = gsap.timeline({ defaults: { ease: "none", duration: 1 }, scrollTrigger: { trigger: ".pile", start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true } });
      // Cards under the pile are dimmed by an overlay (--dim), not a CSS filter: toggling a
      // filter re-rasterises the card and made it blink the moment the next one landed.
      // each card rests at its own slight angle, as if tossed onto the pile
      const TILT = [-2.4, 1.8, -1.4, 2.6, -1.9, 1.3].map((t) => (innerWidth < 700 ? t * 0.45 : t)); // gentler on a phone, where a tilted card runs off the screen
      // the first card arrives straight with the page and tips over as the section pins
      gsap.fromTo(pile[0], { rotation: 0 }, { rotation: TILT[0], ease: "back.out(2.5)", immediateRender: false, scrollTrigger: { trigger: ".pile", start: "top 35%", end: "top top", scrub: 0.5 } });
      pile.forEach((card, i) => {
        if (!i) return;
        const tilt = TILT[i % TILT.length];
        // comes up straight, then drops onto the pile at its own angle right as it lands
        tl.fromTo(card, { y: () => innerHeight }, { y: 0, duration: 0.72, ease: "power2.out" }, i - 1);
        tl.fromTo(card, { rotation: 0 }, { rotation: tilt, duration: 0.34, ease: "back.out(2.5)" }, i - 1 + 0.62);
        // depth is capped so a long pile doesn't climb off the top of the screen
        pile.slice(0, i).forEach((under, j) => { const d = Math.min(i - j, 3); tl.to(under, { scale: 1 - 0.07 * d, y: -30 * d, "--dim": 0.28 * d }, i - 1); });
      });
      tl.to({}, { duration: 0.5 }); // hold on the last card
    }

    /* ---------- work: pinned; scroll steps through the projects, each wiping in over the last ---------- */
    const projs = qa(".proj"), shots = qa(".frame__view img"), dots = qa(".deck__dots li"), url = q(".frame__url");
    let cur = 0;
    projs.forEach((el, n) => { el.inert = n !== 0; });
    ScrollTrigger.create({
      trigger: ".deck", start: "top top", end: "bottom bottom",
      onUpdate: (self) => {
        const i = Math.min(projs.length - 1, Math.floor(self.progress * projs.length));
        if (i === cur) return;
        cur = i;
        projs.forEach((el, n) => { el.classList.toggle("is-on", n === i); el.inert = n !== i; });
        shots.forEach((el, n) => { el.classList.toggle("is-on", n === i); el.classList.toggle("is-past", n < i); });
        dots.forEach((el, n) => el.classList.toggle("is-on", n <= i));
        url.textContent = projs[i].dataset.host!;
      },
    });
    if (!reduce) gsap.from(".frame", { y: 80, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".deck", start: "top 75%" } });

    /* ---------- journey line + process counter ---------- */
    if (!reduce) gsap.from(".timeline__line", { scaleY: 0, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: true } });
    const stepsEl = qa(".proc__list li"), num = q(".proc__num span");
    stepsEl.forEach((li, i) =>
      ScrollTrigger.create({
        trigger: li, start: "top 55%", end: "bottom 55%",
        onToggle: (self) => {
          if (!self.isActive) return;
          stepsEl.forEach((o, n) => o.classList.toggle("is-on", n === i));
          num.textContent = String(i + 1).padStart(2, "0");
          if (!reduce) gsap.fromTo(num, { y: 24 * self.direction, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "expo.out", overwrite: true });
        },
      }),
    );

    /* ---------- contact ---------- */
    if (!reduce) gsap.from(".way", { yPercent: 60, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.09, scrollTrigger: { trigger: ".ways", start: "top 85%" } });

    /* ---------- pointer: cursor, card spotlight, magnets ---------- */
    if (fine && !reduce) {
      const cursor = q(".cursor"), label = q(".cursor span");
      gsap.set(cursor, { xPercent: -50, yPercent: -50 });
      const cx = gsap.quickTo(cursor, "x", { duration: 0.4, ease: "power3" }), cy = gsap.quickTo(cursor, "y", { duration: 0.4, ease: "power3" });
      const move = (e: PointerEvent) => {
        cx(e.clientX); cy(e.clientY);
        cursor.classList.add("is-live");
        const el = e.target as HTMLElement, t = el.closest?.("[data-cursor]") as HTMLElement | null;
        cursor.classList.toggle("is-label", !!t);
        cursor.classList.toggle("is-link", !t && !!el.closest?.("a, button"));
        if (t) label.textContent = t.dataset.cursor!;
        const g = el.closest?.(".glow") as HTMLElement | null;
        if (g) { const r = g.getBoundingClientRect(); g.style.setProperty("--mx", `${e.clientX - r.left}px`); g.style.setProperty("--my", `${e.clientY - r.top}px`); }
      };
      addEventListener("pointermove", move, { passive: true });
      qa(".magnet").forEach((el) => {
        const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" }), y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.3);
        });
        el.addEventListener("pointerleave", () => { x(0); y(0); });
      });
      return () => removeEventListener("pointermove", move);
    }
  }, root);

  return () => {
    alive = false;
    root.removeEventListener("click", onAnchor);
    removeEventListener("pagehide", toTop);
    ctx.revert();
    gsap.ticker.remove(raf);
    lenis?.destroy();
  };
}
