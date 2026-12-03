(() => {
  document.documentElement.classList.add("js");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Mobile navigation */
  const toggle = $(".menu-toggle"), nav = $("#site-nav");
  const setMenu = open => { toggle.setAttribute("aria-expanded", open); nav.classList.toggle("open", open); if (!open) closeDds(); };
  toggle.hidden = false;
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
    $$(".b-panel:not([hidden])").forEach(p => { p.hidden = true; const b = $(".b-shield", p.closest(".browser")); b.setAttribute("aria-expanded", "false"); b.focus(); });
  });

  /* Dropdown menus: hover or click on desktop, accordion on mobile */
  const dds = $$("[data-dd]"), wide = () => !matchMedia("(max-width:920px)").matches;
  let leaveTimer;
  function setDd(dd, open) { dd.classList.toggle("open", open); $(".dd-btn", dd).setAttribute("aria-expanded", open); }
  function closeDds(except) { dds.forEach(d => d !== except && setDd(d, false)); }
  dds.forEach(dd => {
    const btn = $(".dd-btn", dd), links = $$(".dd-panel a", dd);
    btn.addEventListener("click", e => {
      const open = wide() && e.detail > 0 ? true : !dd.classList.contains("open");
      if (wide()) closeDds(dd);
      setDd(dd, open);
    });
    dd.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && wide()) { clearTimeout(leaveTimer); closeDds(dd); setDd(dd, true); } });
    dd.addEventListener("pointerleave", e => { if (e.pointerType === "mouse" && wide()) leaveTimer = setTimeout(() => setDd(dd, false), 220); });
    dd.addEventListener("focusout", e => { if (wide() && !dd.contains(e.relatedTarget)) setDd(dd, false); });
    btn.addEventListener("keydown", e => { if (e.key === "ArrowDown") { e.preventDefault(); setDd(dd, true); links[0].focus(); } });
    links.forEach((a, i) => a.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") { e.preventDefault(); links[(i + 1) % links.length].focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); (i ? links[i - 1] : btn).focus(); }
    }));
  });
  document.addEventListener("click", e => { if (!e.target.closest("[data-dd]")) closeDds(); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const open = dds.find(d => d.classList.contains("open"));
    if (!open) return;
    const inside = open.contains(document.activeElement);
    setDd(open, false); if (inside) $(".dd-btn", open).focus();
  });


  /* Interactive new-tab concept preview (homepage only) */
  const newtab = $("[data-newtab]");
  if (newtab) {
    const clock = $("[data-newtab-clock]", newtab), date = $("[data-newtab-date]", newtab);
    const updateNewtabClock = () => {
      const now = new Date();
      clock.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      date.textContent = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }).toUpperCase();
    };
    updateNewtabClock(); setInterval(updateNewtabClock, 15000);
    $$('[data-newtab-theme]', newtab).forEach(button => button.addEventListener('click', () => {
      const theme = button.dataset.newtabTheme;
      newtab.dataset.theme = theme;
      $$('[data-newtab-theme]', newtab).forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    }));
    $('[data-newtab-search]', newtab).addEventListener('submit', event => {
      event.preventDefault();
      const query = new FormData(event.currentTarget).get('q')?.toString().trim();
      if (query) window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank', 'noopener,noreferrer');
    });
  }

  /* Interface preview (there can be one per page view) */
  const clock = () => { const t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); $$("[data-clock]").forEach(c => (c.textContent = t)); };
  clock(); setInterval(clock, 15000);

  $$("[data-demo]").forEach(demo => {
    const scope = demo.closest(".studio") || demo;
    const browser = $(".browser", demo), shield = $(".b-shield", demo), panel = $(".b-panel", demo);
    shield.addEventListener("click", () => { panel.hidden = !panel.hidden; shield.setAttribute("aria-expanded", !panel.hidden); });

    /* Assistant drawer (scripted) and camera prompt */
    const ai = $(".b-ai", demo), chat = $(".b-chat", demo), msgs = $(".b-msgs", demo), prompt = $(".b-prompt", demo);
    const cam = $("[data-cam]", demo), camStatus = $("[data-cam-status]", demo);
    const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setChat = open => { chat.classList.toggle("open", open); ai.setAttribute("aria-expanded", open); if (open) { panel.hidden = true; shield.setAttribute("aria-expanded", "false"); } };
    ai.addEventListener("click", () => setChat(!chat.classList.contains("open")));
    shield.addEventListener("click", () => { if (!panel.hidden) setChat(false); });
    const say = (cls, text) => { const li = document.createElement("li"); li.className = cls; li.textContent = text || ""; msgs.append(li); msgs.scrollTop = msgs.scrollHeight; return li; };
    const replies = { "Summarise this page": "This is a concept, so I cannot read real pages. The planned assistant would summarise the page you are on here.", "Explain it simply": "Same here: this panel only shows how the assistant might look. Nothing is sent anywhere." };
    $$("[data-ask]", demo).forEach(b => b.addEventListener("click", () => {
      say("me", b.dataset.ask); const dots = say("bot typing"); dots.innerHTML = "<i></i><i></i><i></i>";
      setTimeout(() => { dots.className = "bot"; dots.textContent = replies[b.dataset.ask]; msgs.scrollTop = msgs.scrollHeight; }, quick ? 0 : 1300);
    }));
    const hidePrompt = note => { prompt.classList.remove("show"); if (note) camStatus.textContent = note; };
    $("[data-cam-test]", demo).addEventListener("click", () => {
      if (!cam.checked) { camStatus.textContent = "Protection is off, so this request is not stopped by TREE SHIELD."; return; }
      camStatus.textContent = ""; prompt.classList.add("show"); $("[data-cam-block]", demo).focus({ preventScroll: true });
    });
    $("[data-cam-block]", demo).addEventListener("click", () => hidePrompt("Last request: blocked."));
    $("[data-cam-allow]", demo).addEventListener("click", () => hidePrompt("Last request: allowed once."));
    cam.addEventListener("change", () => { if (!cam.checked) hidePrompt(); });
    addEventListener("keydown", e => { if (e.key === "Escape") { setChat(false); hidePrompt(); } });

    let url = null;
    const media = $(".b-media", demo), input = $("[data-wallpaper]", scope), clear = $("[data-clear]", scope), status = $("[data-file-status]", scope);
    const reset = () => { media.replaceChildren(); if (url) URL.revokeObjectURL(url); url = null; if (clear) { clear.hidden = true; status.textContent = ""; } };

    $$("[data-set]", scope).forEach(btn => btn.addEventListener("click", () => {
      const { set, value } = btn.dataset;
      if (set === "scene") reset();
      browser.dataset[set] = value;
      $$(`[data-set="${set}"]`, scope).forEach(b => b.setAttribute("aria-pressed", b === btn));
    }));
    $$("[data-show]", scope).forEach(box => box.addEventListener("change", () => ($(box.dataset.show, demo).hidden = !box.checked)));

    $("[data-shortcut]", scope)?.addEventListener("submit", e => {
      e.preventDefault();
      const field = $("input", e.target), name = field.value.trim(), list = $(".b-shortcuts", demo);
      if (!name) return;
      if (list.children.length >= 8) list.children[list.children.length - 2].remove();
      const li = document.createElement("li"), b = document.createElement("b");
      b.textContent = [...name][0].toUpperCase(); li.append(b, name); list.lastElementChild.before(li); field.value = "";
    });

    input?.addEventListener("change", () => {
      const file = input.files[0];
      if (!file) return;
      if (!/^(image|video)\//.test(file.type)) { status.textContent = "Choose an image, GIF, MP4 or WebM file."; return; }
      reset();
      url = URL.createObjectURL(file);
      const el = document.createElement(file.type.startsWith("video/") ? "video" : "img");
      if (el.tagName === "VIDEO") Object.assign(el, { muted: true, loop: true, autoplay: !matchMedia("(prefers-reduced-motion: reduce)").matches, playsInline: true, controls: matchMedia("(prefers-reduced-motion: reduce)").matches });
      else el.alt = "";
      el.addEventListener("error", () => { reset(); status.textContent = "This file could not be displayed. Try another format."; });
      el.src = url; media.append(el); clear.hidden = false;
      status.textContent = `Showing ${file.name}. It stays on your device.`;
    });
    clear?.addEventListener("click", () => { reset(); input.value = ""; input.focus(); });
  });

  /* FAQ accordion */
  $$(".faq").forEach(list => list.addEventListener("click", e => {
    const q = e.target.closest(".faq-q"); if (!q) return;
    const item = q.closest(".faq-item"), open = !item.classList.contains("open");
    $$(".faq-item.open", list).forEach(i => { i.classList.remove("open"); $(".faq-q", i).setAttribute("aria-expanded", "false"); });
    item.classList.toggle("open", open); q.setAttribute("aria-expanded", open);
  }));

  /* Copy checksum */
  $$("[data-copy]").forEach(btn => btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(document.getElementById(btn.dataset.copy).textContent); btn.textContent = "Copied"; }
    catch { btn.textContent = "Select and copy manually"; }
  }));

  /* Contact form: composes an email draft, sends nothing itself */
  $("#contact-form")?.addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target, q = encodeURIComponent;
    location.href = `mailto:${f.dataset.email}?subject=${q("TREE BROWSER: " + f.topic.value)}&body=${q(f.message.value)}`;
  });

  /* ---------- Motion ---------- */
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = ".head,[data-rv],.rows li,.columns article,.tile,.roadmap li,.shield-list article,.steps li,.panel,.split>.prose,.split>div:first-child,.facts,.hash,.limit,.fcard,.faq-item";
  const mark = () => $$(targets).forEach(el => { if (el.closest(".browser,.hero-head") || el.classList.contains("rv") || el.querySelector("h1")) return; el.classList.add("rv"); const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0; el.style.setProperty("--d", Math.min(sib, 5)); });
  mark();
  if ("IntersectionObserver" in window && !calm) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
    const watch = () => $$(".rv:not(.in)").forEach(el => io.observe(el));
    watch(); addEventListener("hashchange", () => setTimeout(watch, 50));
  } else $$(".rv").forEach(el => el.classList.add("in"));

  if (!calm) {
    const bar = document.createElement("div"); bar.className = "progress"; bar.setAttribute("aria-hidden", "true"); document.body.prepend(bar);

    /* Pointer glow, card tilt, banner parallax */
    if (matchMedia("(hover: hover)").matches) {
      $$(".page-head,.hero").forEach(h => h.addEventListener("pointermove", e => { const r = h.getBoundingClientRect(); h.style.setProperty("--mx", e.clientX - r.left + "px"); h.style.setProperty("--my", e.clientY - r.top + "px"); }));
      document.addEventListener("pointermove", e => {
        const c = e.target.closest?.(".card,.fcard"); if (!c) return;
        const r = c.getBoundingClientRect();
        c.style.setProperty("--ty", ((e.clientX - r.left) / r.width - .5) * 7 + "deg"); c.style.setProperty("--tx", (.5 - (e.clientY - r.top) / r.height) * 6 + "deg");
      });
      document.addEventListener("pointerout", e => { const c = e.target.closest?.(".card,.fcard"); if (c && !c.contains(e.relatedTarget)) { c.style.setProperty("--tx", "0deg"); c.style.setProperty("--ty", "0deg"); } });
    }
    const header = $(".site-header"); let last = 0, tick = false;
    const frame = () => {
      tick = false;
      const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      const hide = y > last && y > 240 && !nav.classList.contains("open"); header.classList.toggle("hide", hide); if (hide) closeDds(); last = y;
      $$(".banner img").forEach(im => { const r = im.parentElement.getBoundingClientRect(); if (im.offsetParent === null || r.bottom < 0 || r.top > innerHeight) return; im.style.transform = `translate3d(0,${Math.max(-26, Math.min(26, (r.top + r.height / 2 - innerHeight / 2) * -.08))}px,0) scale(1.2)`; });
      $$("[data-band]").forEach(b => {
        if (b.offsetParent === null) return;
        const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
        const off = r.top + r.height / 2 - innerHeight / 2;
        $$(".layer", b).forEach(l => (l.style.transform = `translate3d(0,${off * +l.dataset.speed}px,0)`));
      });
    };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
    addEventListener("hashchange", () => { last = 0; frame(); });
    frame();
    $$(".hero .browser").forEach(b => {
      const area = b.closest(".demo");
      area.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 5 + "deg"); b.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 4 + "deg"); });
      area.addEventListener("pointerleave", () => { b.style.setProperty("--ry", "0deg"); b.style.setProperty("--rx", "0deg"); });
    });
  }
})();
