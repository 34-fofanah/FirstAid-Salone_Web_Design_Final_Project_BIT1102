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

/* ===== Quiz page ===== */
const Q = [
  ["How long should you cool a burn under running water?", ["2 minutes", "20 minutes", "Until it stops hurting, then add palm oil"], 1, "Cool running water for 20 minutes. Never use oil, butter, ice or toothpaste."],
  ["Someone is choking and cannot cough. What first?", ["Give them water", "5 firm back blows", "Lay them down"], 1, "Give up to 5 back blows, then up to 5 belly thrusts."],
  ["How fast should you push during CPR?", ["40–60 per minute", "100–120 per minute", "200 per minute"], 1, "100–120 pushes a minute – the CPR Coach beats at this speed."],
  ["What should you put in the mouth of a person having a seizure?", ["A spoon", "Nothing", "A piece of cloth"], 1, "Never put anything in the mouth. Protect the head and time the seizure."],
  ["After a snake bite, you should…", ["Cut and suck the bite", "Tie the limb tightly", "Keep the person still and go to hospital"], 2, "Keep still and calm, remove rings, and get to hospital fast."],
  ["A wound is bleeding heavily. What do you do?", ["Press hard on it with a clean cloth", "Wash it for 10 minutes", "Put ash on it"], 0, "Firm pressure for 10 minutes stops most bleeding."],
  ["Someone has fainted. What helps?", ["Splash water on the face", "Lay them down and raise the legs", "Make them stand up"], 1, "Lay them flat and raise their legs about 30 cm."],
  ["Someone swallowed a poison. Should you make them vomit?", ["Yes, always", "No – keep the container and go to hospital", "Only with milk"], 1, "Do not make them vomit. Take the container to the hospital."],
  ["Which is the national emergency number in Sierra Leone?", ["112", "911", "100"], 0, "112 is the national emergency number."],
  ["A bone may be broken. What should you do?", ["Straighten it", "Keep it still and support it", "Massage it"], 1, "Keep it still, support it with a sling or splint, and go to hospital."]
];
let qi = 0, score = 0;
function show() {
  if (qi >= Q.length) return result();
  const [q, opts] = Q[qi];
  $("#qbox").innerHTML = `<div class="qbar"><i style="width:${qi / Q.length * 100}%"></i></div>
    <div class="qn">Question ${qi + 1} of ${Q.length}</div><h2 class="qq">${q}</h2>
    <div class="opts">${opts.map((o, k) => `<button class="opt" type="button" data-k="${k}">${o}</button>`).join("")}</div><div id="after"></div>`;
}
function pick(k) {
  const [, , right, why] = Q[qi];
  $$(".opt").forEach((b, j) => { b.disabled = true; if (j === right) b.classList.add("right"); else if (j === k) b.classList.add("wrong"); });
  if (k === right) score++; else if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
  $("#after").innerHTML = `<div class="fb">${k === right ? `<b class="okc">${ic("check",18)} Correct!</b> ` : `<b class="noc">${ic("x",18)} Not quite.</b> `}${why}</div>
    <button class="btn red qnext" type="button" id="qn">${qi === Q.length - 1 ? "See my score" : "Next question →"}</button>`;
  $("#qn").focus();
}
function result() {
  const pass = score >= 7;
  $("#qbox").innerHTML = `<div class="res"><div class="big">${score}/${Q.length}</div>
    <h2>${pass ? "You are ready to help!" : "Good try – practise and try again"}</h2>
    <p style="color:var(--muted)">${pass ? "Type your name to make your certificate." : "Read the emergency guides, then take the quiz again."}</p>
    ${pass ? `<input id="nm" placeholder="Your full name" maxlength="40"><div class="rb"><button class="btn red" id="mk" type="button">${ic("cap")} Make certificate</button></div><canvas id="cert" width="1600" height="1130"></canvas><div class="rb" style="margin-top:12px"><a class="btn green" id="dl" download="FirstAid-Salone-Certificate.png" style="display:none">${ic("download")} Download</a></div>` : ""}
    <div class="rb" style="margin-top:14px"><button class="btn ghost" id="again" type="button">Try again</button><a class="btn ghost" href="emergencies.html">Read the guides</a></div></div>`;
}
function cert() {
  const name = ($("#nm").value || "").trim(); if (!name) { toast("Please type your name"); $("#nm").focus(); return; }
  const c = $("#cert"), x = c.getContext("2d"), W = c.width, H = c.height;
  x.fillStyle = "#fff"; x.fillRect(0, 0, W, H);
  x.strokeStyle = "#D7263D"; x.lineWidth = 18; x.strokeRect(40, 40, W - 80, H - 80);
  x.strokeStyle = "#16141F"; x.lineWidth = 3; x.strokeRect(74, 74, W - 148, H - 148);
  x.fillStyle = "#D7263D"; x.beginPath(); x.roundRect(W / 2 - 60, 130, 120, 120, 26); x.fill();
  x.fillStyle = "#fff"; x.fillRect(W / 2 - 15, 155, 30, 70); x.fillRect(W / 2 - 35, 175, 70, 30);
  x.textAlign = "center"; x.fillStyle = "#16141F";
  x.font = "800 40px Segoe UI, Arial"; x.fillText("FIRSTAID SALONE", W / 2, 320);
  x.font = "700 86px Georgia, serif"; x.fillText("Certificate of Readiness", W / 2, 450);
  x.font = "400 36px Segoe UI, Arial"; x.fillStyle = "#5B5869"; x.fillText("This certifies that", W / 2, 560);
  x.font = "700 92px Georgia, serif"; x.fillStyle = "#D7263D"; x.fillText(name, W / 2, 690);
  x.fillStyle = "#16141F"; x.fillRect(W / 2 - 400, 720, 800, 3);
  x.font = "400 36px Segoe UI, Arial"; x.fillStyle = "#5B5869";
  x.fillText(`scored ${score} out of ${Q.length} in the FirstAid Salone first-aid quiz`, W / 2, 800);
  x.fillText("and is ready to help in the first 5 minutes of an emergency.", W / 2, 850);
  x.font = "600 30px Segoe UI, Arial"; x.fillText(new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }), W / 2, 960);
  c.style.display = "block"; const dl = $("#dl"); dl.href = c.toDataURL("image/png"); dl.style.display = "inline-flex";
}
document.addEventListener("DOMContentLoaded", () => {
  show();
  $("#qbox").addEventListener("click", e => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.classList.contains("opt")) pick(+t.dataset.k);
    else if (t.id === "qn") { qi++; show(); }
    else if (t.id === "again") { qi = 0; score = 0; show(); }
    else if (t.id === "mk") cert();
  });
  addEventListener("keydown", e => { const n = +e.key; const o = $$(".opt"); if (n >= 1 && n <= o.length && !o[0].disabled) pick(n - 1); else if (e.key === "Enter" && $("#qn")) $("#qn").click(); });
});
