/* ===== Shared script (same on every page) ===== */
const ICONS = {"home": "<path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v10h14V10\"/><path d=\"M10 20v-6h4v6\"/>", "aid": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2.5\"/><path d=\"M9 7V5h6v2M12 10.5v6M9 13.5h6\"/>", "phone": "<path d=\"M5 4h3.5l2 5-2.3 1.4a11 11 0 0 0 5.4 5.4L15 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z\"/>", "heart": "<path d=\"M12 20s-7.5-4.5-9.2-9.4A4.9 4.9 0 0 1 12 7.3a4.9 4.9 0 0 1 9.2 3.3C19.5 15.5 12 20 12 20z\"/>", "menu": "<path d=\"M4 7h16M4 12h16M4 17h16\"/>", "volume": "<path d=\"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z\"/><path d=\"M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z\"/>", "offline": "<path d=\"M3 3l18 18M8.6 16.4a5 5 0 0 1 6.8 0M5.2 12.9a10 10 0 0 1 4.6-2.6M18.8 12.9a10 10 0 0 0-2.1-1.6M2 9.4a15 15 0 0 1 4.2-2.6M22 9.4a15 15 0 0 0-9.3-3.4\"/><circle cx=\"12\" cy=\"19.5\" r=\".6\" fill=\"currentColor\"/>", "share": "<circle cx=\"18\" cy=\"5.5\" r=\"2.5\"/><circle cx=\"6\" cy=\"12\" r=\"2.5\"/><circle cx=\"18\" cy=\"18.5\" r=\"2.5\"/><path d=\"M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1\"/>", "nav": "<path d=\"M3 11l18-8-8 18-2-8z\"/>", "pin": "<path d=\"M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>", "print": "<path d=\"M6 9V3h12v6M6 18H4v-7h16v7h-2\"/><path d=\"M7 14h10v7H7z\"/>", "hospital": "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M12 7v6M9 10h6M9.5 21v-4h5v4\"/>", "check": "<path d=\"M5 12.5l4.5 4.5L19 7.5\"/>", "x": "<path d=\"M6 6l12 12M18 6 6 18\"/>", "moon": "<path d=\"M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4\"/>", "ban": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M5.6 5.6l12.8 12.8\"/>", "expand": "<path d=\"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5\"/>", "cap": "<path d=\"M2 9.5 12 4.5l10 5-10 5z\"/><path d=\"M6 11.5v4.5c3.3 2.3 8.7 2.3 12 0v-4.5M22 9.5v5\"/>", "download": "<path d=\"M12 4v11M7 10.5l5 5 5-5M5 20h14\"/>", "list": "<path d=\"M9 6h11M9 12h11M9 18h11\"/><circle cx=\"4.5\" cy=\"6\" r=\"1\" fill=\"currentColor\"/><circle cx=\"4.5\" cy=\"12\" r=\"1\" fill=\"currentColor\"/><circle cx=\"4.5\" cy=\"18\" r=\"1\" fill=\"currentColor\"/>", "alert": "<path d=\"M12 3 2 20h20z\"/><path d=\"M12 10v4.5\"/><circle cx=\"12\" cy=\"17.2\" r=\".7\" fill=\"currentColor\"/>", "refresh": "<path d=\"M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7\"/>", "send": "<path d=\"M4 12 20 4l-6 16-2.5-6.5z\"/><path d=\"M11.5 13.5 20 4\"/>", "install": "<rect x=\"6\" y=\"2.5\" width=\"12\" height=\"19\" rx=\"2.5\"/><path d=\"M12 7v7M9 11l3 3 3-3M10.5 18.5h3\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.8-3.8\"/>", "arrowl": "<path d=\"M19 12H5M11 6l-6 6 6 6\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>"};
const ic = (n, s = 20) => `<svg class="ic" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const store = {
  get(k, d) { try { const v = localStorage.getItem("fas_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("fas_" + k, JSON.stringify(v)); } catch (e) {} }
};
let LANG = store.get("lang", "en");
function toast(msg) {
  let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
}
/* Voice: reads text aloud with the phone's built-in voice */
function speak(text) {
  if (!("speechSynthesis" in window)) { toast("Voice is not supported on this browser"); return; }
  if (navigator.vibrate) navigator.vibrate(15);
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.92; u.lang = "en-GB";
  speechSynthesis.speak(u);
}
/* Picture for an emergency: images/<id>.jpg if it is in the PHOTOS list, otherwise the illustration images/<id>.png */
function photo(id) { return (typeof PHOTOS !== "undefined" && PHOTOS.includes(id)) ? `images/${id}.jpg` : `images/${id}.png`; }
function pic(t) { return `<img src="${photo(t.id)}" alt="${t.title}" loading="lazy">`; }
function stopSpeak() { if ("speechSynthesis" in window) speechSynthesis.cancel(); }
document.addEventListener("DOMContentLoaded", () => {
  // dark mode
  if (store.get("dark", matchMedia("(prefers-color-scheme: dark)").matches)) document.body.classList.add("dark");
  const th = $("#themeBtn");
  if (th) { th.innerHTML = ic(document.body.classList.contains("dark") ? "sun" : "moon", 18);
    th.addEventListener("click", () => { document.body.classList.toggle("dark"); const d = document.body.classList.contains("dark"); store.set("dark", d); th.innerHTML = ic(d ? "sun" : "moon", 18); }); }
  // language
  const lb = $("#langBtn");
  if (lb) { lb.textContent = LANG === "en" ? "Krio" : "English";
    lb.addEventListener("click", () => { LANG = LANG === "en" ? "kr" : "en"; store.set("lang", LANG); lb.textContent = LANG === "en" ? "Krio" : "English";
      toast(LANG === "en" ? "Language: English" : "Langwej: Krio"); document.dispatchEvent(new Event("langchange")); }); }
  // menu (works with the ☰ button and the "More" tab on phones)
  const mb = $("#menuBtn"), nv = $("nav.main"), sc = $("#scrim");
  const setMenu = o => { nv.classList.toggle("open", o); sc && sc.classList.toggle("on", o); document.body.classList.toggle("no-scroll", o);
    if (mb) { mb.setAttribute("aria-expanded", o); mb.innerHTML = ic(o ? "x" : "menu", 26); } };
  if (mb && nv) mb.addEventListener("click", () => setMenu(!nv.classList.contains("open")));
  const more = $("#moreBtn"); if (more) more.addEventListener("click", () => { setMenu(!nv.classList.contains("open")); scrollTo({ top: 0 }); });
  if (sc) sc.addEventListener("click", () => setMenu(false));
  $$("nav.main a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  addEventListener("resize", () => { if (innerWidth > 1240) setMenu(false); });
  // ripple on buttons (mouse and touch)
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn, .call, .qb"); if (!b) return;
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), sp = document.createElement("span");
    sp.className = "ripple"; sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    b.appendChild(sp); setTimeout(() => sp.remove(), 600);
  });
  // cards slide in as you scroll
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
    $$("main .card, main h2").forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("reveal"); io.observe(el); } });
  }
  // Back button: return to the previous page on this site, otherwise go to the parent page
  $$("[data-back]").forEach(a => a.addEventListener("click", e => {
    try { if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) { e.preventDefault(); history.back(); } } catch (err) {}
  }));
  // info cards: tap to open the details inside the card (tap again to close)
  const toggleInfo = card => {
    const open = card.getAttribute("aria-expanded") !== "true";
    card.setAttribute("aria-expanded", open);
    const more = card.querySelector(".more"); if (more) more.hidden = !open;
    const link = card.querySelector(".more-link");
    if (link) { link.dataset.t = link.dataset.t || link.textContent; link.textContent = open ? "Show less ↑" : link.dataset.t; }
    if (open) $$("iframe[data-src]", card).forEach(f => { f.src = f.dataset.src; f.removeAttribute("data-src"); });
    card.dispatchEvent(new CustomEvent("infotoggle", { bubbles: true, detail: open }));
  };
  $$(".info").forEach(c => c.setAttribute("aria-expanded", "false"));
  document.addEventListener("click", e => { const c = e.target.closest(".info"); if (c && !e.target.closest("a, button, iframe, .more")) toggleInfo(c); });
  document.addEventListener("keydown", e => { const c = e.target.closest && e.target.closest(".info"); if (c && e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggleInfo(c); } });
  // back to top
  const tt = $("#totop");
  if (tt) { addEventListener("scroll", () => tt.classList.toggle("on", scrollY > 700), { passive: true }); tt.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" })); }
  // year
  $$(".year").forEach(e => e.textContent = new Date().getFullYear());
  // offline badge
  const setNet = () => document.body.classList.toggle("is-offline", !navigator.onLine);
  addEventListener("online", setNet); addEventListener("offline", setNet); setNet();
});
// "Install app" button (Android Chrome / desktop Chrome & Edge)
let deferredPrompt = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; const b = $("#installBtn"); if (b) b.classList.add("on"); });
document.addEventListener("click", async e => { if (e.target.id !== "installBtn" || !deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; e.target.classList.remove("on"); });
// Offline mode: save the site on the phone after the first visit
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}

/* ===== Step-by-step guide page ===== */
const id = new URLSearchParams(location.search).get("t") || "bleeding";
const T = TOPICS.find(t => t.id === id) || TOPICS[0];
let i = 0;
document.documentElement.style.setProperty("--topic", T.color);
function txt(s) { return LANG === "en" ? s[0] : s[1]; }
function draw() {
  const n = T.steps.length;
  document.title = (LANG === "en" ? T.title : T.kr) + " · FirstAid Salone";
  $("#crumbT").textContent = T.title;
  $("#gIcon").src = photo(T.id);
  $("#gTitle").textContent = LANG === "en" ? T.title : T.kr;
  $("#gShort").textContent = T.short;
  $("#dots").innerHTML = T.steps.map((_, k) => `<button type="button" aria-label="Step ${k + 1}" class="${k < i ? "done" : k === i ? "on" : ""}" data-k="${k}"></button>`).join("");
  $("#snum").textContent = (LANG === "en" ? "Step " : "Stɛp ") + (i + 1) + " / " + n;
  $("#stext").textContent = txt(T.steps[i]);
  $("#prev").disabled = i === 0; $("#prev").style.opacity = i === 0 ? .4 : 1;
  $("#next").textContent = i === n - 1 ? (LANG === "en" ? "Done" : "A dɔn") : (LANG === "en" ? "Next →" : "Nɛks →");
  $("#all").innerHTML = T.steps.map((s, k) => `<li class="${k === i ? "on" : ""}" data-k="${k}" tabindex="0" role="button">${txt(s)}</li>`).join("");
  $("#dont").innerHTML = T.dont.map(d => `<li>${d}</li>`).join("");
  $("#cprLink").hidden = !["cpr", "drowning", "choking"].includes(T.id);
  if ($("#auto").checked) speak(txt(T.steps[i]));
}
function go(k) {
  const n = Math.max(0, Math.min(T.steps.length - 1, k)); if (n === i) return;
  const dir = n > i ? "slide-l" : "slide-r"; i = n; draw();
  const s = $("#stext"); s.classList.remove("slide-l", "slide-r"); void s.offsetWidth; s.classList.add(dir);
  if (navigator.vibrate) navigator.vibrate(10);
}
document.addEventListener("DOMContentLoaded", () => {
  $("#auto").checked = store.get("auto", false);
  draw();
  $("#prev").addEventListener("click", () => go(i - 1));
  $("#next").addEventListener("click", () => {
    if (i === T.steps.length - 1) { toast(LANG === "en" ? "Well done. Keep watching the person until help arrives." : "Yu du fayn. Kɔntinyu fɔ wach di pɔsin te ɛp kam."); stopSpeak(); }
    else go(i + 1);
  });
  $("#read").addEventListener("click", () => { if (document.body.classList.contains("speaking")) stopSpeak(); else { speak(txt(T.steps[i])); toast(LANG === "en" ? "Reading step aloud…" : "A de rid di stɛp…"); } });
  document.addEventListener("speakchange", () => { const on = document.body.classList.contains("speaking");
    $("#read").innerHTML = ic(on ? "x" : "volume") + (on ? " Stop reading" : " Read aloud"); });
  $("#auto").addEventListener("change", e => { store.set("auto", e.target.checked); if (e.target.checked) speak(txt(T.steps[i])); else stopSpeak(); });
  $("#dots").addEventListener("click", e => { if (e.target.dataset.k) go(+e.target.dataset.k); });
  $("#all").addEventListener("click", e => { const li = e.target.closest("li"); if (li) { go(+li.dataset.k); $(".stepbox").scrollIntoView({ behavior: "smooth", block: "center" }); } });
  addEventListener("keydown", e => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); });
  // swipe on phones
  let sx = 0, sy = 0; const box = $(".stepbox");
  box.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? i + 1 : i - 1); }, { passive: true });
  // share (WhatsApp etc. on phones, copy link on computers)
  $("#share").addEventListener("click", async () => {
    const text = T.title + " – first aid steps:\n" + T.steps.map((s, k) => (k + 1) + ". " + s[0]).join("\n");
    if (navigator.share) { try { await navigator.share({ title: T.title + " · FirstAid Salone", text, url: location.href }); } catch (e) {} }
    else { try { await navigator.clipboard.writeText(text + "\n" + location.href); toast("Steps copied – paste them anywhere"); } catch (e) { toast("Copy not allowed here"); } }
  });
});
document.addEventListener("langchange", draw);
