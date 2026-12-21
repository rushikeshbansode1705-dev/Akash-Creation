/* ==========================================================================
   Akash Creation — interactions
   Plain JS, no build step. Reads window.AC_DATA from js/data.js.
   ========================================================================== */
(() => {
  "use strict";

  const D = window.AC_DATA;
  const B = D.business;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const waLink = (text) => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(text)}`;
  const pad = (n) => String(n).padStart(2, "0");
  const catLabel = (id) => (D.categories.find((c) => c.id === id) || {}).label || "";

  /* ---------------- Toast ---------------- */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.innerHTML = `<svg class="ico"><use href="#i-check"/></svg>${msg}`;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      ta.remove();
      return ok;
    }
  }

  /* ---------------- Header, nav, drawer ---------------- */
  const header = $(".site-header");
  const actionBar = $(".action-bar");
  const hero = $("#hero");

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 20);
    actionBar.classList.toggle("show", y > hero.offsetHeight * 0.6);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Active section in the desktop nav
  const navLinks = $$(".nav-desktop a");
  const sectionIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["services", "work", "quote", "visit"].forEach((id) => { const s = document.getElementById(id); if (s) sectionIO.observe(s); });

  const drawer = $("#drawer");
  const menuBtn = $("#menuBtn");
  function setDrawer(open) {
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) setTimeout(() => $(".drawer-nav a", drawer).focus(), 200);
    else menuBtn.focus({ preventScroll: true });
  }
  menuBtn.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
  $$("[data-close-drawer]", drawer).forEach((el) => el.addEventListener("click", () => setDrawer(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("open")) setDrawer(false); });

  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Opening hours (IST) ---------------- */
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const fmtHour = (h) => `${((h + 11) % 12) + 1} ${h < 12 || h === 24 ? "AM" : "PM"}`;

  function nowIST() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23"
    }).formatToParts(new Date());
    const get = (t) => (parts.find((p) => p.type === t) || {}).value;
    return { day: DAYS.indexOf(get("weekday")), hour: Number(get("hour")), minute: Number(get("minute")) };
  }

  function openStatus() {
    const { day, hour, minute } = nowIST();
    const t = hour + minute / 60;
    const today = B.hours[day];
    if (today && t >= today[0] && t < today[1]) {
      return { open: true, short: "Open now · Kharadi, Pune", long: `Open now, closes at ${fmtHour(today[1])}`, day };
    }
    // Find the next opening time
    for (let i = 0; i < 8; i++) {
      const d = (day + i) % 7;
      const h = B.hours[d];
      if (!h) continue;
      if (i === 0 && t >= h[0]) continue;
      const when = i === 0 ? "today" : i === 1 ? "tomorrow" : DAYS[d];
      return { open: false, short: `Closed now · Opens ${when} ${fmtHour(h[0])}`, long: `Closed now, opens ${when} at ${fmtHour(h[0])}`, day };
    }
    return { open: false, short: "Kharadi, Pune", long: "Mon–Sat, 10 AM – 10 PM", day };
  }

  function renderHours() {
    const s = openStatus();
    $$("[data-open-dot]").forEach((d) => { d.classList.toggle("is-open", s.open); d.classList.toggle("is-closed", !s.open); });
    $$("[data-open-text]").forEach((el) => (el.textContent = s.short));
    $$("[data-open-long]").forEach((el) => (el.textContent = s.long));
    const order = [1, 2, 3, 4, 5, 6, 0];
    $("#hoursList").innerHTML = order.map((d) => {
      const h = B.hours[d];
      const cls = [h ? "" : "closed", d === s.day ? "today" : ""].join(" ").trim();
      return `<li class="${cls}"${d === s.day ? ' aria-current="date"' : ""}><b>${DAYS[d]}</b>${h ? "10–10" : "Closed"}</li>`;
    }).join("");
  }
  renderHours();
  setInterval(renderHours, 60 * 1000);

  /* ---------------- Hero ---------------- */
  // Lit word: build letters, then power them on one by one
  const litWord = $("#litWord");
  const lightSwitch = $("#lightSwitch");
  const LIT_TEXT = "light up";
  litWord.innerHTML = [...LIT_TEXT].map((c) => c === " " ? '<span class="ch space"> </span>' : `<span class="ch">${c}</span>`).join("");
  const chars = $$(".ch:not(.space)", litWord);

  function powerOn(delayBase = 0) {
    chars.forEach((ch, i) => {
      ch.classList.remove("on");
      if (reduceMotion) { ch.classList.add("on"); return; }
      ch.style.setProperty("--fd", `${0.6 + Math.random() * 0.7}s`);
      setTimeout(() => ch.classList.add("on"), delayBase + i * 120 + Math.random() * 120);
    });
    // Safety net: make sure every letter ends up lit
    setTimeout(() => {
      if (lightSwitch.getAttribute("aria-checked") === "true") chars.forEach((ch) => ch.classList.add("on"));
    }, delayBase + chars.length * 240 + 400);
  }

  window.addEventListener("load", () => document.body.classList.add("is-loaded"));
  // Fallback in case load is slow (big images)
  setTimeout(() => document.body.classList.add("is-loaded"), 900);
  requestAnimationFrame(() => document.body.classList.add("is-loaded"));
  powerOn(reduceMotion ? 0 : 650);

  // Light switch
  lightSwitch.addEventListener("click", () => {
    const on = lightSwitch.getAttribute("aria-checked") !== "true";
    lightSwitch.setAttribute("aria-checked", String(on));
    $("[data-ls-state]").textContent = on ? "ON" : "OFF";
    document.body.classList.toggle("lights-off", !on);
    if (on) powerOn(0);
  });

  // Pointer-follow glow + card tilt (desktop only)
  if (finePointer && !reduceMotion) {
    const glow = $(".hero-glow");
    const visual = $("#heroVisual");
    let mx = 0, my = 0, raf = 0;
    hero.addEventListener("pointermove", (e) => {
      mx = e.clientX; my = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = hero.getBoundingClientRect();
        glow.style.setProperty("--gx", `${mx - r.left}px`);
        glow.style.setProperty("--gy", `${my - r.top}px`);
        const v = visual.getBoundingClientRect();
        const tx = Math.max(-1, Math.min(1, (mx - (v.left + v.width / 2)) / (v.width)));
        const ty = Math.max(-1, Math.min(1, (my - (v.top + v.height / 2)) / (v.height)));
        visual.style.setProperty("--tx", tx.toFixed(3));
        visual.style.setProperty("--ty", ty.toFixed(3));
      });
    });
    hero.addEventListener("pointerleave", () => {
      visual.style.setProperty("--tx", 0);
      visual.style.setProperty("--ty", 0);
    });
  }

  /* ---------------- Scroll reveal ---------------- */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
  const observeReveal = (root = document) => $$(".reveal:not(.in)", root).forEach((el) => revealIO.observe(el));

  /* ---------------- Services ---------------- */
  const SVC_ICONS = {
    led: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
    "3d": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 10 4h2l6 16M7 14h8"/><path d="M12 4l2 1.5M18 20l2-1.5V17" opacity=".6"/></svg>',
    acp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6" rx="1"/><path d="M5 10v10h14V10M9 20v-5h6v5"/></svg>',
    branding: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="10" r="3"/><path d="M14 9h4M14 13h4M6 17h12"/></svg>',
    custom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>',
    glow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="10" rx="1.5"/><path d="M7 11h10M8 19h8M12 16v3M2 3l2 2M22 3l-2 2"/></svg>',
    neon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17c0-6 3-10 5-10s2 4 0 6-1 4 2 4 6-5 6-10"/><circle cx="20" cy="5" r="1.5"/></svg>',
    engrave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l7-7M14 4l6 6-8 8-6-6z"/><path d="M11 7l6 6"/></svg>',
    gifts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S9 8 12 8zM12 8c2-4 6-4 6-1.5S15 8 12 8z"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>'
  };

  const svcGrid = $("#servicesGrid");
  svcGrid.innerHTML = D.services.map((s, i) => {
    const filter = s.filter === null ? null : (s.filter || s.id);
    const msg = `Hi Akash Creation, I'd like to enquire about ${s.title}. Please share details.`;
    return `
      <article class="svc reveal" style="--d:${i % 3}">
        <div class="svc-top"><span class="svc-icon" aria-hidden="true">${SVC_ICONS[s.id] || ""}</span><span class="svc-num">${s.num}</span></div>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
        <div class="svc-tags">${s.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        <div class="svc-actions">
          <a class="btn btn-gold btn-sm" href="${waLink(msg)}" target="_blank" rel="noopener"><svg class="ico"><use href="#i-wa"/></svg>Inquire about this</a>
          ${filter ? `<button class="btn btn-ghost btn-sm" data-see="${filter}">See examples</button>` : ""}
        </div>
      </article>`;
  }).join("");

  if (finePointer) {
    svcGrid.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".svc");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
  }
  svcGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-see]");
    if (!btn) return;
    searchInput.value = "";
    setFilter(btn.dataset.see);
    $("#work").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------------- Day / Night ---------------- */
  const dn = $("#dayNight");
  const dnToggle = $("#dnToggle");
  function setDN(night) {
    dn.dataset.state = night ? "night" : "day";
    dnToggle.setAttribute("aria-pressed", String(night));
    dn.classList.remove("switching");
    void dn.offsetWidth; // restart animation
    if (night) dn.classList.add("switching");
  }
  dnToggle.addEventListener("click", () => setDN(dn.dataset.state !== "night"));
  // Switch on automatically once, the first time it scrolls into view
  if (!reduceMotion) {
    const dnIO = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setTimeout(() => { if (dn.dataset.state === "day" && !dn.dataset.touched) setDN(true); }, 1400);
        dnIO.disconnect();
      }
    }, { threshold: 0.6 });
    dnIO.observe(dn);
  }
  dnToggle.addEventListener("click", () => (dn.dataset.touched = "1"), { once: true });

  /* ---------------- Work / portfolio ---------------- */
  const projects = D.projects.map((p) => ({
    ...p,
    full: `assets/projects/project-${pad(p.n)}.jpg`,
    thumb: `assets/projects/thumbs/project-${pad(p.n)}.jpg`,
    wide: D.wideProjects.includes(p.n),
    search: `${p.title} ${p.detail} ${catLabel(p.cat)} project ${p.n}`.toLowerCase()
  }));

  const grid = $("#workGrid");
  const filtersEl = $("#workFilters");
  const searchInput = $("#workSearch");
  const countEl = $("#workCount");
  const emptyEl = $("#workEmpty");
  let currentFilter = "all";
  let visible = projects.slice();

  filtersEl.innerHTML = D.categories.map((c) => {
    const n = c.id === "all" ? projects.length : projects.filter((p) => p.cat === c.id).length;
    return `<button class="filter" role="tab" data-filter="${c.id}" aria-selected="${c.id === "all"}">${c.label}<small>${n}</small></button>`;
  }).join("");

  grid.innerHTML = projects.map((p, i) => `
    <figure class="tile${p.wide ? " wide" : ""}" data-n="${p.n}" data-cat="${p.cat}">
      <img src="${p.thumb}" alt="${p.title}: ${p.detail}, by Akash Creation" loading="lazy" decoding="async">
      <figcaption class="tile-cap"><span class="mono">${pad(p.n)} · ${catLabel(p.cat)}</span><strong>${p.title}</strong></figcaption>
      <span class="tile-zoom" aria-hidden="true"><svg class="ico"><use href="#i-expand"/></svg></span>
      <button aria-label="View ${p.title} larger"></button>
    </figure>`).join("");
  const tiles = $$(".tile", grid);

  // Animate tiles in as they scroll into view
  const tileIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("show"); tileIO.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -5% 0px" });

  function applyFilter() {
    const q = searchInput.value.trim().toLowerCase();
    visible = projects.filter((p) => (currentFilter === "all" || p.cat === currentFilter) && (!q || q.split(/\s+/).every((w) => p.search.includes(w))));
    const ids = new Set(visible.map((p) => p.n));
    let k = 0;
    tiles.forEach((t) => {
      const show = ids.has(Number(t.dataset.n));
      if (show) {
        const wasHidden = t.hidden;
        t.hidden = false;
        if (wasHidden || !t.classList.contains("show")) {
          t.classList.remove("show");
          t.style.setProperty("--i", Math.min(k, 12));
          tileIO.observe(t);
        }
        k++;
      } else {
        t.hidden = true;
        t.classList.remove("show");
        tileIO.unobserve(t);
      }
    });
    countEl.textContent = `Showing ${visible.length} of ${projects.length} projects`;
    emptyEl.hidden = visible.length > 0;
  }

  function setFilter(id) {
    currentFilter = id;
    $$(".filter", filtersEl).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.filter === id)));
    // Re-trigger the entrance for a lively filter change
    tiles.forEach((t) => { t.classList.remove("show"); t.hidden = true; });
    applyFilter();
  }

  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest(".filter");
    if (b) setFilter(b.dataset.filter);
  });
  // Arrow-key navigation between filter tabs
  filtersEl.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const btns = $$(".filter", filtersEl);
    const i = btns.indexOf(document.activeElement);
    const next = btns[(i + (e.key === "ArrowRight" ? 1 : -1) + btns.length) % btns.length];
    next.focus(); next.click();
  });
  let searchTimer;
  searchInput.addEventListener("input", () => { clearTimeout(searchTimer); searchTimer = setTimeout(applyFilter, 120); });
  $("#workReset").addEventListener("click", () => { searchInput.value = ""; setFilter("all"); });
  applyFilter();

  /* ---------------- Lightbox ---------------- */
  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbStage = $(".lb-stage", lb);
  let lbIndex = 0;
  let lastFocus = null;

  function lbShow(i) {
    if (!visible.length) return;
    lbIndex = (i + visible.length) % visible.length;
    const p = visible[lbIndex];
    lbStage.classList.add("is-loading");
    lbImg.classList.add("loading");
    const img = new Image();
    img.onload = img.onerror = () => {
      if (visible[lbIndex] !== p) return;
      lbImg.src = p.full;
      lbImg.alt = `${p.title}: ${p.detail}`;
      lbImg.classList.remove("loading");
      lbStage.classList.remove("is-loading");
    };
    img.src = p.full;
    $("#lbMeta").textContent = `${pad(p.n)} / 30 · ${catLabel(p.cat)} · ${lbIndex + 1} of ${visible.length} shown`;
    $("#lbTitle").textContent = p.title;
    $("#lbDetail").textContent = p.detail;
    $("#lbInquire").href = waLink(`Hi Akash Creation, I saw project ${pad(p.n)} (${p.title} – ${p.detail}) on your website. I'd like something similar for my business.`);
    // Preload neighbours
    [1, -1].forEach((d) => { const q = visible[(lbIndex + d + visible.length) % visible.length]; if (q) new Image().src = q.full; });
  }

  function lbOpen(n) {
    const i = visible.findIndex((p) => p.n === n);
    if (i < 0) return;
    lastFocus = document.activeElement;
    lb.hidden = false;
    lb.classList.remove("anim-in"); void lb.offsetWidth; lb.classList.add("anim-in");
    document.body.style.overflow = "hidden";
    lbShow(i);
    $(".lb-close", lb).focus();
  }
  function lbClose() {
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  grid.addEventListener("click", (e) => {
    const t = e.target.closest(".tile");
    if (t) lbOpen(Number(t.dataset.n));
  });
  $$("[data-lb-close]", lb).forEach((el) => el.addEventListener("click", lbClose));
  $("#lbPrev").addEventListener("click", () => lbShow(lbIndex - 1));
  $("#lbNext").addEventListener("click", () => lbShow(lbIndex + 1));
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    else if (e.key === "ArrowRight") lbShow(lbIndex + 1);
    else if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
    else if (e.key === "Tab") {
      // Keep focus inside the dialog
      const f = $$("button, a[href]", lb).filter((el) => el.offsetParent !== null);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // Swipe on touch
  let sx = 0, sy = 0;
  lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) lbShow(lbIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---------------- Quote helper ---------------- */
  const form = $("#quoteForm");
  const qState = { type: "", light: "", place: "", finish: [], when: "" };
  const qW = $("#qW"), qH = $("#qH"), qVisit = $("#qVisit"), qName = $("#qName"), qArea = $("#qArea");
  const qMsg = $("#qMessage"), qSend = $("#qSend");
  const sizeBox = $("#sizeBox"), sizeLabel = $("#sizeLabel");

  $$(".chips", form).forEach((group) => {
    const name = group.dataset.name;
    const single = group.hasAttribute("data-single");
    $$(".chip", group).forEach((c) => c.setAttribute("aria-pressed", "false"));
    group.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      const val = chip.dataset.value;
      if (single) {
        const wasOn = chip.getAttribute("aria-pressed") === "true";
        $$(".chip", group).forEach((c) => c.setAttribute("aria-pressed", "false"));
        chip.setAttribute("aria-pressed", String(!wasOn));
        qState[name] = wasOn ? "" : val;
      } else {
        const on = chip.getAttribute("aria-pressed") !== "true";
        chip.setAttribute("aria-pressed", String(on));
        qState[name] = on ? [...qState[name], val] : qState[name].filter((v) => v !== val);
      }
      updateQuote();
    });
  });
  [qW, qH, qName, qArea].forEach((el) => el.addEventListener("input", updateQuote));
  qVisit.addEventListener("change", () => {
    qW.disabled = qH.disabled = qVisit.checked;
    updateQuote();
  });

  function buildMessage() {
    const lines = ["Hi Akash Creation, I'd like a quote for a sign.", ""];
    const add = (label, v) => { if (v) lines.push(`• ${label}: ${v}`); };
    add("Business", qName.value.trim());
    add("Area", qArea.value.trim());
    add("Sign type", qState.type);
    add("Lighting", qState.light);
    add("Placement", qState.place);
    const w = parseFloat(qW.value), h = parseFloat(qH.value);
    if (qVisit.checked) add("Size", "Not sure, need a site visit to measure");
    else if (w > 0 && h > 0) add("Approx. size", `${w} ft × ${h} ft`);
    else if (w > 0) add("Approx. width", `${w} ft`);
    else if (h > 0) add("Approx. height", `${h} ft`);
    if (qState.finish.length) add("Finish", qState.finish.join(", "));
    add("Timeline", qState.when);
    if (lines.length === 2) lines.push("(Pick options above and your details will appear here.)");
    lines.push("", "I can share photos of the site and my logo here.");
    return lines.join("\n");
  }

  function updateSizeBox() {
    const w = parseFloat(qW.value), h = parseFloat(qH.value);
    const name = qName.value.trim();
    sizeLabel.textContent = name || "Your sign";
    if (qVisit.checked || !(w > 0) || !(h > 0)) {
      sizeBox.style.width = "160px"; sizeBox.style.height = "40px";
      return;
    }
    // Scale to fit a ~300×110 preview area, keeping ratio
    const maxW = Math.min(300, sizeBox.parentElement.clientWidth * 0.9), maxH = 110;
    const s = Math.min(maxW / w, maxH / h);
    sizeBox.style.width = `${Math.max(24, w * s)}px`;
    sizeBox.style.height = `${Math.max(16, h * s)}px`;
  }

  function updateQuote() {
    const msg = buildMessage();
    qMsg.textContent = msg;
    qSend.href = waLink(msg);
    updateSizeBox();
  }
  updateQuote();

  $("#qCopy").addEventListener("click", async (e) => {
    const ok = await copyText(buildMessage());
    toast(ok ? "Message copied" : "Couldn't copy. Please select the text manually");
    const label = $("span", e.currentTarget);
    if (ok) { label.textContent = "Copied!"; setTimeout(() => (label.textContent = "Copy message"), 1800); }
  });
  $("#qClear").addEventListener("click", () => {
    Object.assign(qState, { type: "", light: "", place: "", finish: [], when: "" });
    $$(".chip", form).forEach((c) => c.setAttribute("aria-pressed", "false"));
    [qW, qH, qName, qArea].forEach((el) => (el.value = ""));
    qVisit.checked = false; qW.disabled = qH.disabled = false;
    updateQuote();
  });
  form.addEventListener("submit", (e) => e.preventDefault());

  /* ---------------- Visit: address, directions, map ---------------- */
  $("#directionsLink").href = `https://www.google.com/maps/dir/?api=1&destination=${B.mapCoords}`;

  $("#copyAddress").addEventListener("click", async (e) => {
    const ok = await copyText(`${B.name}, ${B.address}`);
    toast(ok ? "Address copied" : "Couldn't copy. Please select the address manually");
    const btn = e.currentTarget;
    if (ok) {
      btn.querySelector("use").setAttribute("href", "#i-check");
      btn.querySelector("span").textContent = "Copied!";
      setTimeout(() => { btn.querySelector("use").setAttribute("href", "#i-copy"); btn.querySelector("span").textContent = "Copy address"; }, 2000);
    }
  });

  const mapFrame = $("#mapFrame");
  let mapLoaded = false;
  function loadMap() {
    if (mapLoaded) return;
    mapLoaded = true;
    const iframe = document.createElement("iframe");
    iframe.src = `https://maps.google.com/maps?q=${B.mapCoords}&z=17&output=embed`;
    iframe.title = "Map showing Akash Creation, Kharadi, Pune";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.allowFullscreen = true;
    iframe.addEventListener("load", () => { const b = $("#mapLoad"); if (b) b.remove(); });
    mapFrame.appendChild(iframe);
  }
  $("#mapLoad").addEventListener("click", loadMap);
  // Load the map automatically once the section is close
  const mapIO = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) { loadMap(); mapIO.disconnect(); }
  }, { rootMargin: "300px 0px" });
  mapIO.observe(mapFrame);

  /* ---------------- Go ---------------- */
  observeReveal();
})();
