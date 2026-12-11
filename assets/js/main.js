(() => {
  "use strict";
  const C = window.MOHRIX_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const okUrl = u => typeof u === "string" && /^(https:\/\/|http:\/\/|mailto:)/.test(u);
  const ico = (id, c = "ic") => `<svg class="${c}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const ICONS = ["i-cyber", "i-code", "i-linux", "i-ai", "i-tech", "i-proj", "i-shield"];
  const ext = 'target="_blank" rel="noopener noreferrer"';

  let lang = C.languages.default;
  try { const s = localStorage.getItem("mohrix-lang"); if (s && C.i18n[s]) lang = s; } catch (e) {}

  const get = (o, p) => p.split(".").reduce((a, k) => (a ? a[k] : undefined), o);
  const tr = v => (v && typeof v === "object" ? v[lang] || v.en || "" : v || "");
  const socials = () => C.socials.filter(s => okUrl(s.url));

  /* ---------- typing effect ---------- */
  let typeTimer = null;
  function typeLoop(words) {
    clearTimeout(typeTimer);
    const el = $("#typed");
    if (!el || reduce.matches) { if (el) el.textContent = words[0] || ""; return; }
    let w = 0, i = 0, del = false;
    const step = () => {
      const word = words[w % words.length] || "";
      i = del ? i - 1 : i + 1;
      el.textContent = word.slice(0, i);
      let delay = del ? 38 : 74;
      if (!del && i === word.length) { delay = 1500; del = true; }
      else if (del && i === 0) { del = false; w++; delay = 350; }
      typeTimer = setTimeout(step, delay);
    };
    step();
  }

  /* ---------- animated counters ---------- */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, target = +el.dataset.count, suf = el.dataset.suffix || "";
    if (reduce.matches) { el.textContent = target + suf; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1), ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * ease) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: .4 });
  function counters() { $$("[data-count]").forEach(el => cio.observe(el)); }

  /* ---------- render ---------- */
  function render() {
    const t = C.i18n[lang];
    document.documentElement.lang = t.htmlLang;
    document.documentElement.dir = t.dir;
    document.title = t.title;
    $('meta[name="description"]').content = t.meta;
    $$("[data-i18n]").forEach(el => { const v = get(t, el.dataset.i18n); if (v != null) el.textContent = v; });
    $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", get(t, el.dataset.i18nAria)));
    $("#lang").textContent = t.switchTo;
    $("#burger").setAttribute("aria-label", t.menu);

    /* hero typing */
    typeLoop(t.hero.type);

    /* role line in terminal + hero role chip */
    const role = tr(C.role);
    const heroRole = $("#hero-role"); if (heroRole) heroRole.textContent = role;
    const tDate = $("#t-date");
    if (tDate) {
      try { tDate.textContent = new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()); }
      catch (e) { tDate.textContent = ""; }
    }

    /* stats */
    $("#stat-grid").innerHTML = (t.stats || []).map(s =>
      `<div class="stat rv"><b data-count="${s.n}" data-suffix="${esc(s.suffix)}">0${esc(s.suffix)}</b><span>${esc(s.label)}</span></div>`).join("");

    /* about */
    $("#about-p1").textContent = t.about.p1;
    $("#about-p2").textContent = t.about.p2;
    $("#about-chips").innerHTML = (t.about.chips || []).map(c => `<span>${esc(c)}</span>`).join("");
    $("#about-k").textContent = t.about.kicker;
    $("#skills-k").textContent = t.skills.kicker;
    $("#arsenal-k").textContent = t.arsenal.kicker;
    $("#projects-k").textContent = t.projects.kicker;
    $("#connect-k").textContent = t.connect.kicker;

    /* skills */
    $("#skill-grid").innerHTML = t.skills.items.map((it, i) =>
      `<article class="card rv"><span class="ico">${ico(ICONS[i % ICONS.length])}</span><h3>${esc(it[0])}</h3><p>${esc(it[1])}</p><span class="pct">${it[2]}%</span><div class="bar" style="--v:${it[2]}%"><i></i></div></article>`).join("");

    /* arsenal */
    $("#cloud").innerHTML = (C.tools || []).map(x => `<span>${esc(x)}</span>`).join("");

    /* projects */
    const P = C.projects || [];
    $("#project-grid").innerHTML = P.length ? P.map(p => {
      const img = p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" decoding="async">` : `<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#m"/></svg>`;
      const tags = (p.tags || []).map(x => `<li>${esc(x)}</li>`).join("");
      const l = [okUrl(p.repo) && `<a href="${esc(p.repo)}" ${ext}>${esc(t.projects.repo)}</a>`, okUrl(p.demo) && `<a href="${esc(p.demo)}" ${ext}>${esc(t.projects.demo)}</a>`].filter(Boolean).join("");
      return `<article class="card proj rv"><div class="thumb">${img}</div><h3>${esc(p.title)}</h3><p>${esc(tr(p.description))}</p><ul class="tags">${tags}</ul><div class="links">${l}</div></article>`;
    }).join("") : `<div class="empty rv">${ico("i-proj")}<b>${esc(t.projects.empty)}</b><span>${esc(t.projects.emptyHint)}</span></div>`;

    /* socials */
    $("#social-grid").innerHTML = socials().map(s => {
      const isInvite = s.id === "discord";
      return `<a class="card rv" href="${esc(s.url)}" ${isInvite ? 'data-copy="1"' : ext} aria-label="${esc(s.name)} — ${esc(t.connect.d[s.id] || "")}">
        <span class="ico">${ico("s-" + s.id)}</span><span class="ext">${ico(isInvite ? "i-copy" : "i-ext")}</span>
        <h3>${esc(s.name)}</h3><p>${esc(t.connect.d[s.id] || "")}</p></a>`;
    }).join("");

    /* footer socials */
    $("#foot-social").innerHTML = socials().map(s => `<a href="${esc(s.url)}" ${ext} aria-label="${esc(s.name)}">${ico("s-" + s.id)}</a>`).join("");

    observe();
    counters();
  }

  /* ---------- reveal + glow follow + skill bars ---------- */
  let io;
  function observe() {
    if (!io) io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: .12 });
    $$(".rv:not(.in)").forEach(el => (reduce.matches ? el.classList.add("in") : io.observe(el)));
    $$(".bar:not(.in)").forEach(b => io2.observe(b));
    $$(".card").forEach(c => { if (c._g) return; c._g = 1; c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); c.style.setProperty("--x", e.clientX - r.left + "px"); c.style.setProperty("--y", e.clientY - r.top + "px"); }); });
  }
  const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io2.unobserve(e.target); } }), { threshold: .5 });

  /* ---------- discord invite copy ---------- */
  document.addEventListener("click", async e => {
    const a = e.target.closest('[data-copy="1"]');
    if (!a) return;
    e.preventDefault();
    try { await navigator.clipboard.writeText(a.href); toast(C.i18n[lang].connect.copied); }
    catch (err) { window.open(a.href, "_blank", "noopener"); }
  });
  function toast(msg) {
    let el = $("#toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  /* ---------- language ---------- */
  $("#lang").addEventListener("click", () => {
    lang = lang === "en" ? "ar" : "en";
    try { localStorage.setItem("mohrix-lang", lang); } catch (e) {}
    render();
  });

  /* ---------- mobile menu ---------- */
  const burger = $("#burger"), menu = $("#menu");
  const closeMenu = () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); };
  burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
  menu.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeMenu(); burger.focus(); } });
  document.addEventListener("click", e => { if (!e.target.closest("#menu,#burger")) closeMenu(); });

  /* ---------- active link + nav shade ---------- */
  const links = $$("#menu a");
  const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => so.observe(s));
  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });

  /* ---------- progress + back to top ---------- */
  const bar = $("#bar"); let tick = false;
  const upd = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(scrollY / h, 1) : 0})`; tick = false; };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  $("#top-btn").addEventListener("click", () => scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" }));
  $("#year").textContent = new Date().getFullYear();

  /* ---------- cursor (fine pointers only) ---------- */
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !reduce.matches) {
    const cur = $("#cursor"); let x = 0, y = 0, cx = 0, cy = 0, run = false;
    const loop = () => { cx += (x - cx) * .22; cy += (y - cy) * .22; cur.style.transform = `translate(${cx}px,${cy}px)`; if (Math.abs(x - cx) + Math.abs(y - cy) > .3) requestAnimationFrame(loop); else run = false; };
    addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; cur.classList.add("on"); if (!run) { run = true; requestAnimationFrame(loop); } }, { passive: true });
    document.addEventListener("pointerover", e => cur.classList.toggle("big", !!e.target.closest("a,button")));
    document.addEventListener("mouseleave", () => cur.classList.remove("on"));
  }

  /* ---------- background constellation ---------- */
  const cv = $("#bg"), g = cv.getContext("2d"); let pts = [], W, H, raf;
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(Math.min(50, W * H / 22000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 }));
    draw(false);
  }
  function draw(move) {
    g.clearRect(0, 0, W, H);
    for (const p of pts) { if (move) { p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H; } g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(p.x, p.y, 1.5, 1.5); }
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = dx * dx + dy * dy;
      if (d < 16000) { g.strokeStyle = `rgba(225,29,72,${.22 * (1 - d / 16000)})`; g.lineWidth = 1; g.beginPath(); g.moveTo(pts[i].x, pts[i].y); g.lineTo(pts[j].x, pts[j].y); g.stroke(); }
    }
  }
  function frame() { draw(true); raf = requestAnimationFrame(frame); }
  function start() { cancelAnimationFrame(raf); if (!reduce.matches && !document.hidden) frame(); }
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { size(); start(); }, 200); });
  document.addEventListener("visibilitychange", start);
  reduce.addEventListener("change", start);

  render(); size(); start();
})();
