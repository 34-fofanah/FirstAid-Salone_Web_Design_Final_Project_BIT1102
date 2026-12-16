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

/* ===== Nearest hospitals page ===== */
const H = [
  { n: "Connaught Hospital", a: "Central Freetown", r: "Freetown", t: "Main referral", d: "The country's main adult referral and teaching hospital.", img: "main", photo: "connaught" },
  { n: "Ola During Children's Hospital", a: "Fourah Bay Road, Freetown", r: "Freetown", t: "Children", d: "The main hospital for children.", img: "children", photo: "ola-during" },
  { n: "Princess Christian Maternity Hospital (PCMH)", a: "Fourah Bay Road, Freetown", r: "Freetown", t: "Maternity", d: "Pregnancy and birth emergencies.", img: "maternity", photo: "pcmh" },
  { n: "34 Military Hospital", a: "Wilberforce, Freetown", r: "Freetown", t: "General", d: "Large hospital in the west of Freetown.", img: "military", photo: "34-military" },
  { n: "EMERGENCY Surgical and Paediatric Centre", a: "Goderich, Freetown", r: "Freetown", t: "Surgery", d: "Free surgery for injuries and emergencies.", img: "surgery", photo: "emergency-goderich" },
  { n: "Rokupa Government Hospital", a: "Rokupa, East Freetown", r: "Freetown", t: "General", d: "Serves the east end of Freetown.", img: "general", photo: "rokupa" },
  { n: "King Harman Road Hospital", a: "Brookfields, Freetown", r: "Freetown", t: "General", d: "Government hospital in central-west Freetown.", img: "general", photo: "king-harman" },
  { n: "Lumley Government Hospital", a: "Lumley, Freetown", r: "Freetown", t: "General", d: "Close to Lumley Beach and Aberdeen.", img: "general", photo: "lumley" },
  { n: "Choithram Memorial Hospital", a: "Hill Station, Freetown", r: "Freetown", t: "Private", d: "Private hospital – fees apply.", img: "private", photo: "choithram" },
  { n: "Bo Government Hospital", a: "Bo", r: "Regions", t: "Regional", d: "Main hospital for the Southern Province.", img: "regional", photo: "bo" },
  { n: "Kenema Government Hospital", a: "Kenema", r: "Regions", t: "Regional", d: "Main hospital for the Eastern Province.", img: "regional", photo: "kenema" },
  { n: "Makeni Regional Hospital", a: "Makeni", r: "Regions", t: "Regional", d: "Main hospital for the Northern Province.", img: "regional", photo: "makeni" }
];
const FILTERS = ["All", "Freetown", "Regions", "Children", "Maternity"];
let filt = "All";
function draw() {
  const q = $("#hs").value.trim().toLowerCase();
  const list = H.filter(h => (filt === "All" || h.r === filt || h.t === filt) && (h.n + " " + h.a + " " + h.t).toLowerCase().includes(q));
  $("#hlist").innerHTML = list.map(h => {
    const map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(h.n + ", " + h.a + ", Sierra Leone");
    const embed = "https://www.google.com/maps?q=" + encodeURIComponent(h.n + ", " + h.a + ", Sierra Leone") + "&output=embed";
    return `<div class="card h info" tabindex="0" role="button">
      <img class="h-img" src="${h.photo ? `images/hospital-${h.photo}.jpg` : `images/hospital-${h.img}.png`}" alt="${h.photo ? h.n : ""}" loading="lazy"><span class="type">${h.t}</span>
      <div class="h-bd"><h3>${h.n}</h3><span class="area">${ic("pin",16)} ${h.a}</span><p>${h.d}</p><span class="more-link">View details &amp; map →</span>
      <div class="more" hidden><div class="h-more"><div><p><b>Area:</b> ${h.a}<br><b>Type:</b> ${h.t}</p><p>${h.d}</p><p class="tipbox">${ic("alert",18)} Before you go, call ahead if you can, or ask at the gate which entrance handles emergencies. In an emergency call <b>112</b> or our helpline <b>+232 34 821518</b>.</p></div>
        <div class="h-map"><iframe title="Map: ${h.n}" data-src="${embed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><div class="map-off">${ic("offline",24)}<span>Map needs internet</span></div></div></div></div>
      <div class="acts"><a class="dir" href="${map}" target="_blank" rel="noopener">${ic("nav",18)} Directions</a><button class="shr" type="button" data-n="${h.n}" data-m="${map}">${ic("share",18)} Share</button></div></div></div>`;
  }).join("") || `<p class="note">No hospital matches your search.</p>`;
}
document.addEventListener("DOMContentLoaded", () => {
  $("#chips").innerHTML = FILTERS.map(f => `<button type="button" class="${f === filt ? "on" : ""}">${f}</button>`).join("");
  $("#chips").addEventListener("click", e => { if (e.target.tagName !== "BUTTON") return; filt = e.target.textContent; $$("#chips button").forEach(b => b.classList.toggle("on", b === e.target)); draw(); });
  $("#hs").addEventListener("input", draw); draw();
  $("#hlist").addEventListener("click", async e => { const b = e.target.closest(".shr"); if (!b) return;
    const text = b.dataset.n + " – directions: " + b.dataset.m;
    if (navigator.share) { try { await navigator.share({ title: b.dataset.n, text }); } catch (err) {} }
    else { try { await navigator.clipboard.writeText(text); toast("Link copied"); } catch (err) { toast("Copy not allowed here"); } } });
  $("#near").addEventListener("click", () => {
    const open = url => { location.href = url; };
    if (!navigator.geolocation) return open("https://www.google.com/maps/search/hospital+near+me");
    toast("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      p => open(`https://www.google.com/maps/search/hospital/@${p.coords.latitude},${p.coords.longitude},14z`),
      () => open("https://www.google.com/maps/search/hospital+near+me"), { timeout: 8000 });
  });
});
