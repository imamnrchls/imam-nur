/* Shared behaviour: smooth scroll, split titles, menu, page transitions, reveals */
(function () {
  const S = window.SITE;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = !!window.gsap;
  if (hasGsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    // ScrollTrigger re-measures the whole page by itself when the HTML is parsed and when everything has loaded.
    // Both land in the middle of the homepage intro (about 40 ms each on a phone). The pages already measure when
    // they are built and when fonts arrive, and the load handler below re-measures only if the height changed.
    ScrollTrigger.config({ autoRefreshEvents: "visibilitychange,resize" });
  }

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Icons: inline SVG so they look identical on every device (text arrows can turn into emoji on phones) ---------- */
  const ICONS = {
    ne: "M2.5 11.5l9-9M4 2.5h7.5V10",
    left: "M12 7H2M6 3L2 7l4 4",
    right: "M2 7h10M8 3l4 4-4 4",
    close: "M3 3l8 8M11 3l-8 8",
  };
  const icon = (name) => `<svg class="ico" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="${ICONS[name]}"/></svg>`;

  /* ---------- Split a title into masked characters ---------- */
  function splitTitle(el, lines) {
    el.setAttribute("aria-label", lines.join(" "));
    el.innerHTML = lines.map((line) =>
      `<span class="line" aria-hidden="true"><span class="line-inner">${[...line].map((ch) =>
        ch === " " ? `<span class="mask">&nbsp;</span>` : `<span class="mask"><span class="char"><span class="ci">${esc(ch)}</span></span></span>`
      ).join("")}</span></span>`).join("");
    return el.querySelectorAll(".char");
  }

  /* ---------- Fit a title so its widest line fills a share of the box ---------- */
  function fitTitle(el, { width = 0.86, height = 0.62, box } = {}) {
    const b = box || el.parentElement;
    el.style.fontSize = "100px";
    const inners = el.querySelectorAll(".line-inner");
    let w = 0;
    inners.forEach((n) => (w = Math.max(w, n.getBoundingClientRect().width)));
    const h = el.getBoundingClientRect().height;
    if (!w || !h) return;
    const byW = (b.clientWidth * width / w) * 100;
    const byH = (b.clientHeight * height / h) * 100;
    el.style.fontSize = Math.max(28, Math.min(byW, byH)) + "px";
  }

  /* ---------- Smooth scrolling ---------- */
  let lenis = null;
  if (!reduced && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    if (hasGsap && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  /* ---------- Frame, wipe, menu (injected on every page) ---------- */
  document.body.insertAdjacentHTML("afterbegin", `
    <div class="wipe is-cover" aria-hidden="true"></div>
    <button class="plus" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span></button>
    <nav class="menu" id="menu" aria-label="Main">
      <ol>
        <li><a href="index.html"><span class="code">00 — Home</span><span class="inner">Home</span><span class="arrow">${icon("ne")}</span></a></li>
        ${S.menu.map((m, i) => `<li><a href="${esc(m.href)}"><span class="code">${String(i + 1).padStart(2, "0")} — ${esc(m.code)}</span><span class="inner">${esc(m.label)}</span><span class="arrow">${icon("ne")}</span></a></li>`).join("")}
      </ol>
      <div class="menu-foot small"><span>${esc(S.name.join(" "))}</span><span>${esc(S.role)}</span><span>${esc(S.location)}</span></div>
    </nav>`);

  const plus = document.querySelector(".plus");
  const menu = document.querySelector(".menu");
  let menuOpen = false;
  function toggleMenu(open = !menuOpen) {
    menuOpen = open;
    document.body.classList.toggle("menu-open", open);
    plus.setAttribute("aria-expanded", open);
    plus.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) lenis?.stop(); else if (!document.body.classList.contains("lb-open")) lenis?.start();
    if (!hasGsap) { menu.style.visibility = open ? "visible" : "hidden"; menu.style.clipPath = open ? "none" : ""; return; }
    gsap.killTweensOf([menu, ".menu .inner"]);
    if (open) {
      gsap.set(menu, { visibility: "visible" });
      gsap.to(menu, { clipPath: "inset(0 0 0% 0)", duration: reduced ? 0 : 0.9, ease: "expo.inOut" });
      gsap.fromTo(".menu .inner", { yPercent: 110 }, { yPercent: 0, duration: reduced ? 0 : 1, ease: "expo.out", stagger: 0.05, delay: reduced ? 0 : 0.35 });
    } else {
      gsap.to(menu, { clipPath: "inset(0 0 100% 0)", duration: reduced ? 0 : 0.8, ease: "expo.inOut", onComplete: () => gsap.set(menu, { visibility: "hidden" }) });
    }
  }
  plus.addEventListener("click", () => toggleMenu());
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menuOpen) toggleMenu(false); });

  /* ---------- Footer (shared by every page) ---------- */
  const F = S.footer || {};
  const isHome = document.body.classList.contains("home");
  const niceName = S.name.join(" ").replace(/\b(\w)(\w*)/g, (m, x, y) => x.toUpperCase() + y.toLowerCase());
  const words = (t) => String(t).split(" ").map((w) => `<span class="w"><span>${esc(w)}</span></span>`).join(" ");
  const footer = document.createElement("footer");
  footer.className = "site-foot";
  footer.innerHTML = `
    ${F.art ? `<div class="foot-art" aria-hidden="true"><div class="foot-pic"><img src="${esc(F.art)}" alt="" loading="lazy" decoding="async"></div></div>` : ""}
    <div class="foot-lines" aria-hidden="true"><i class="v v1"></i><i class="v v2"></i></div>
    <div class="foot-inner">
      ${isHome && F.cta ? `<p class="foot-big">${words(F.cta)} ${words("—")} <a href="about.html#contact">${words(F.ctaLink || "say hello")}</a><span class="w"><span>.</span></span></p>` : ""}
      ${S.motto ? `<p class="foot-sign" lang="fr" aria-label="${esc(S.motto)}"><span aria-hidden="true">${[...S.motto].map((ch) => ch === " " ? '<span class="fs-sp"> </span>' : `<span class="fs-m"><span class="fs-c">${esc(ch)}</span></span>`).join("")}</span><svg class="fs-swash" viewBox="0 0 300 26" aria-hidden="true" focusable="false"><path d="M3 17 C 46 9, 88 21, 134 15 S 214 5, 252 11 C 270 14, 284 12, 297 7"/></svg></p>` : ""}
      <div class="foot-row small">
        <span>© ${new Date().getFullYear()} ${esc(niceName)}</span>
        <nav>${S.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</nav>
      </div>
    </div>`;
  (document.querySelector("main") || document.body).insertAdjacentElement("afterend", footer);

  // Footer motion: the line rises word by word, the picture drifts with scroll and follows the pointer
  if (hasGsap && !reduced && window.ScrollTrigger) {
    const ws = footer.querySelectorAll(".foot-big .w > span");
    if (ws.length) {
      gsap.set(ws, { yPercent: 120 });
      ScrollTrigger.create({ trigger: footer, start: "top 78%", once: true, onEnter: () => gsap.to(ws, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.045 }) });
    }
    // The motto signs off the page: its letters rise one by one, then a pen stroke draws itself underneath
    const sc = footer.querySelectorAll(".foot-sign .fs-c"), sw = footer.querySelector(".fs-swash path");
    if (sc.length) {
      gsap.set(sc, { yPercent: 118 });
      const len = sw ? sw.getTotalLength() : 0;
      if (sw) gsap.set(sw, { strokeDasharray: len, strokeDashoffset: len });
      ScrollTrigger.create({ trigger: footer, start: "top 72%", once: true, onEnter: () => {
        gsap.to(sc, { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.045, delay: ws.length ? 0.5 : 0 });
        if (sw) gsap.to(sw, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", delay: (ws.length ? 0.5 : 0) + 0.55 });
      } });
    }
    const fl = footer.querySelectorAll(".foot-lines i");
    if (fl.length) gsap.from(fl, { scaleY: 0, transformOrigin: "top", duration: 1.8, ease: "expo.inOut", stagger: 0.12, scrollTrigger: { trigger: footer, start: "top 80%", once: true } });
    const img = footer.querySelector(".foot-pic");   // the frame moves; the picture fills it
    if (img) {
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: footer, start: "top bottom", end: "bottom bottom", scrub: true } });
      if (matchMedia("(hover: hover)").matches) {
        const xTo = gsap.quickTo(img, "x", { duration: 1.2, ease: "power3" });
        footer.addEventListener("mousemove", (e) => { const r = footer.getBoundingClientRect(); xTo(((e.clientX - r.left) / r.width - 0.5) * -28); });
        footer.addEventListener("mouseleave", () => xTo(0));
      }
    }
  }
  {
    // The fixed label at the top of inner pages would sit on top of the footer; hide it only once the footer actually reaches the top of the screen.
    // (On a short page the footer is visible from the start, and the label should stay.)
    const bar = () => document.body.classList.toggle("foot-in-view", footer.getBoundingClientRect().top < 90);
    window.addEventListener("scroll", bar, { passive: true });
    window.addEventListener("resize", bar);
    bar();
  }
  // Once everything has loaded, measure the page again, but only if its height actually changed since the last
  // measurement: a needless refresh (about 100 ms on a phone) would otherwise land in the middle of the homepage intro.
  if (window.ScrollTrigger) {
    let measured = -1;
    ScrollTrigger.addEventListener("refresh", () => { measured = document.documentElement.scrollHeight; });
    window.addEventListener("load", () => { if (document.documentElement.scrollHeight !== measured) ScrollTrigger.refresh(); });
  }

  /* ---------- Custom cursor (mouse only): a disc that follows the pointer and grows over anything clickable ---------- */
  if (!matchMedia("(pointer: coarse)").matches) {
    document.documentElement.classList.add("has-custom-cursor");
    const dot = document.createElement("span");
    dot.className = "cursor-dot";
    dot.setAttribute("aria-hidden", "true");
    document.body.appendChild(dot);
    const HOT = "a, button, input, textarea, select, label, summary, [role=button], .photo, .tile";
    let tx = -100, ty = -100, x = -100, y = -100, raf = 0;
    const loop = () => {
      x += (tx - x) * 0.32; y += (ty - y) * 0.32;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    addEventListener("mousemove", (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!dot.classList.contains("visible")) { x = tx; y = ty; dot.classList.add("visible"); }
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener("mouseover", (e) => { if (e.target.closest?.(HOT)) dot.classList.add("hovered"); });
    document.addEventListener("mouseout", (e) => { if (e.target.closest?.(HOT) && !e.relatedTarget?.closest?.(HOT)) dot.classList.remove("hovered"); });
    document.addEventListener("mousedown", () => dot.classList.add("pressed"));
    document.addEventListener("mouseup", () => dot.classList.remove("pressed"));
    document.documentElement.addEventListener("mouseleave", () => dot.classList.remove("visible"));
  }

  /* ---------- Phones: keep a gap in the centre grid line around the plus while scrolling ---------- */
  (function () {
    const mq = matchMedia("(max-width: 700px)");
    const lines = () => document.querySelectorAll(".lines .v1, .home .foot-lines .v1");
    let queued = false;
    const update = () => {
      queued = false;
      if (!mq.matches) { lines().forEach((l) => l.style.removeProperty("--gy")); return; }
      const p = plus.getBoundingClientRect();
      const cy = p.top + p.height / 2;
      lines().forEach((l) => l.style.setProperty("--gy", (cy - l.getBoundingClientRect().top).toFixed(1) + "px"));
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    addEventListener("load", queue);
    queue();
  })();

  /* ---------- Page transitions ---------- */
  const wipe = document.querySelector(".wipe");
  document.documentElement.classList.add("has-wipe");   // the real cover is in place: drop the stand-in drawn by CSS (style.css, .js body::before)
  function reveal() {
    if (!hasGsap || reduced) { wipe.classList.remove("is-cover"); wipe.style.transform = "scaleY(0)"; return Promise.resolve(); }
    return new Promise((res) => {
      gsap.fromTo(wipe, { scaleY: 1, transformOrigin: "top" }, { scaleY: 0, duration: 0.9, ease: "expo.inOut", onComplete: () => { wipe.classList.remove("is-cover"); res(); } });
    });
  }
  function leave(href) {
    if (!hasGsap || reduced) { location.href = href; return; }
    gsap.fromTo(wipe, { scaleY: 0, transformOrigin: "bottom" }, { scaleY: 1, duration: 0.7, ease: "expo.inOut", onComplete: () => (location.href = href) });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    const url = new URL(a.href, location.href);
    if (!/^https?:$/.test(url.protocol) || url.origin !== location.origin || a.hasAttribute("download")) return;
    const samePage = url.pathname === location.pathname && url.search === location.search;
    if (samePage && url.hash) { // in-page anchor
      e.preventDefault(); if (menuOpen) toggleMenu(false);
      let t = null; try { t = document.getElementById(decodeURIComponent(url.hash.slice(1))); } catch (e) { /* malformed hash */ } if (t) lenis ? lenis.scrollTo(t, { offset: -80 }) : t.scrollIntoView();
      return;
    }
    e.preventDefault();
    leave(url.href);
  });
  // Coming back with the browser's back button (bfcache): uncover again
  window.addEventListener("pageshow", (e) => { if (e.persisted && hasGsap) gsap.set(wipe, { scaleY: 0 }); });

  /* ---------- Scroll reveals ---------- */
  function initReveals(root = document) {
    const els = root.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    if (!hasGsap || !window.ScrollTrigger || reduced) { els.forEach((el) => { el.style.opacity = 1; el.style.transform = "none"; }); return; }
    ScrollTrigger.batch(els, {
      start: "top 99%", // near the bottom of the page an element may never rise above a stricter line
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08 }),
    });
  }

  /* ---------- Debounced resize ---------- */
  function onResize(fn) {
    let t, w = innerWidth;
    addEventListener("resize", () => {
      clearTimeout(t);
      t = setTimeout(() => { if (Math.abs(innerWidth - w) < 2 && matchMedia("(hover: none)").matches) return; w = innerWidth; fn(); }, 150);
    });
  }

  window.UI = { esc, icon, splitTitle, fitTitle, reveal, initReveals, onResize, reduced, hasGsap, get lenis() { return lenis; } };
})();
