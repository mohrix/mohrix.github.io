(() => {
  "use strict";
  const C = window.MOHRIX_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const okUrl = u => typeof u === "string" && /^(https:\/\/|http:\/\/|mailto:)/.test(u);
  const ico = (id, c = "ic") => `<svg class="${c}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const ICONS = ["i-cyber", "i-code", "i-linux", "i-ai", "i-tech", "i-proj"];
  const ext = 'target="_blank" rel="noopener noreferrer"';

  let lang = C.languages.default;
  try { const s = localStorage.getItem("mohrix-lang"); if (s && C.i18n[s]) lang = s; } catch (e) {}

  const get = (o, p) => p.split(".").reduce((a, k) => (a ? a[k] : undefined), o);
  const tr = v => (v && typeof v === "object" ? v[lang] || v.en || "" : v || "");
  const socials = () => C.socials.filter(s => okUrl(s.url));

  function render() {
    const t = C.i18n[lang];
    document.documentElement.lang = t.htmlLang;
    document.documentElement.dir = t.dir;
    document.title = t.title;
    $('meta[name="description"]').content = t.meta;
    $$("[data-i18n]").forEach(el => { const v = get(t, el.dataset.i18n); if (v) el.textContent = v; });
    $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", get(t, el.dataset.i18nAria)));
    $("#lang").textContent = t.switchTo;
    $("#burger").setAttribute("aria-label", t.menu);

    $("#interest-grid").innerHTML = t.interests.items.map((it, i) =>
      `<article class="card rv"><span class="ico">${ico(ICONS[i], "ic")}</span><h3>${esc(it[0])}</h3><p>${esc(it[1])}</p></article>`).join("");

    $("#social-grid").innerHTML = socials().map(s =>
      `<a class="card rv" href="${esc(s.url)}" ${ext} aria-label="${esc(s.name)} — ${esc(t.social.open)}">
        <span class="ico">${ico("s-" + s.id)}</span><span class="ext">${ico("i-ext")}</span>
        <h3>${esc(s.name)}</h3><p>${esc(t.social.d[s.id] || "")}</p></a>`).join("");

    const P = C.projects || [];
    $("#project-grid").innerHTML = P.length ? P.map(p => {
      const img = p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" decoding="async">` : `<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#m"/></svg>`;
      const tags = (p.tags || []).map(x => `<li>${esc(x)}</li>`).join("");
      const l = [okUrl(p.repo) && `<a href="${esc(p.repo)}" ${ext}>${esc(t.projects.repo)}</a>`, okUrl(p.demo) && `<a href="${esc(p.demo)}" ${ext}>${esc(t.projects.demo)}</a>`].filter(Boolean).join("");
      return `<article class="card proj rv"><div class="thumb">${img}</div><h3>${esc(p.title)}</h3><p>${esc(tr(p.description))}</p><ul class="tags">${tags}</ul><div class="links">${l}</div></article>`;
    }).join("") : `<div class="empty rv"><b>${esc(t.projects.empty)}</b><span>${esc(t.projects.emptyHint)}</span></div>`;

    const contacts = [];
    const ig = C.socials.find(s => s.id === "instagram" && okUrl(s.url));
    const tg = C.socials.find(s => s.id === "telegram" && okUrl(s.url));
    if (ig) contacts.push(`<a href="${esc(ig.url)}" ${ext}>${ico("s-instagram")}Instagram</a>`);
    if (tg) contacts.push(`<a href="${esc(tg.url)}" ${ext}>${ico("s-telegram")}Telegram</a>`);
    if (C.email) contacts.push(`<a href="mailto:${esc(C.email)}">${ico("i-mail")}${esc(t.contact.email)}</a>`);
    $("#contact-list").innerHTML = contacts.join("");

    $("#foot-social").innerHTML = socials().map(s => `<a href="${esc(s.url)}" ${ext} aria-label="${esc(s.name)}">${ico("s-" + s.id)}</a>`).join("");
    observe();
  }

  /* reveal + glow follow */
  let io;
  function observe() {
    if (!io) io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    $$(".rv:not(.in)").forEach(el => (reduce.matches ? el.classList.add("in") : io.observe(el)));
    $$(".card").forEach(c => { if (c._g) return; c._g = 1; c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); c.style.setProperty("--x", e.clientX - r.left + "px"); c.style.setProperty("--y", e.clientY - r.top + "px"); }); });
  }

  /* language */
  $("#lang").addEventListener("click", () => {
    lang = lang === "en" ? "ar" : "en";
    try { localStorage.setItem("mohrix-lang", lang); } catch (e) {}
    render();
  });

  /* mobile menu */
  const burger = $("#burger"), menu = $("#menu");
  const closeMenu = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  menu.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeMenu(); burger.focus(); } });
  document.addEventListener("click", e => { if (!e.target.closest("#menu,#burger")) closeMenu(); });

  /* active link */
  const links = $$("#menu a");
  const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => so.observe(s));

  /* progress + back to top */
  const bar = $("#bar"); let tick = false;
  const upd = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(scrollY / h, 1) : 0})`; tick = false; };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  $("#top-btn").addEventListener("click", () => scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" }));
  $("#year").textContent = new Date().getFullYear();

  /* cursor (fine pointers only) */
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !reduce.matches) {
    const cur = $("#cursor"); let x = 0, y = 0, cx = 0, cy = 0, run = false;
    const loop = () => { cx += (x - cx) * .22; cy += (y - cy) * .22; cur.style.transform = `translate(${cx}px,${cy}px)`; if (Math.abs(x - cx) + Math.abs(y - cy) > .3) requestAnimationFrame(loop); else run = false; };
    addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; cur.classList.add("on"); if (!run) { run = true; requestAnimationFrame(loop); } }, { passive: true });
    document.addEventListener("pointerover", e => cur.classList.toggle("big", !!e.target.closest("a,button")));
    document.addEventListener("mouseleave", () => cur.classList.remove("on"));
  }

  /* background constellation */
  const cv = $("#bg"), g = cv.getContext("2d"); let pts = [], W, H, raf;
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(Math.min(46, W * H / 22000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 }));
    draw(false);
  }
  function draw(move) {
    g.clearRect(0, 0, W, H);
    for (const p of pts) { if (move) { p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H; } g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(p.x, p.y, 1.5, 1.5); }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = dx * dx + dy * dy;
      if (d < 16000) { g.strokeStyle = `rgba(215,25,63,${.22 * (1 - d / 16000)})`; g.lineWidth = 1; g.beginPath(); g.moveTo(pts[i].x, pts[i].y); g.lineTo(pts[j].x, pts[j].y); g.stroke(); }
    }
  }
  function frame() { draw(true); raf = requestAnimationFrame(frame); }
  function start() { cancelAnimationFrame(raf); if (!reduce.matches && !document.hidden) frame(); }
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { size(); start(); }, 200); });
  document.addEventListener("visibilitychange", start);
  reduce.addEventListener("change", start);

  render(); size(); start();
})();
