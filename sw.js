/* FirstAid Salone – offline mode. Saves every page, font and picture on the phone after the first visit. */
const CACHE = "firstaid-salone-v8";
const FILES = ["./", "404.css", "404.html", "404.js", "about.css", "about.html", "about.js", "contact.css", "contact.html", "contact.js", "cpr.css", "cpr.html", "cpr.js", "data.js", "emergencies.css", "emergencies.html", "emergencies.js", "faq.css", "faq.html", "faq.js", "guide.css", "guide.html", "guide.js", "hospitals.css", "hospitals.html", "hospitals.js", "index.css", "index.html", "index.js", "kit.css", "kit.html", "kit.js", "manifest.json", "privacy.css", "privacy.html", "privacy.js", "quiz.css", "quiz.html", "quiz.js", "terms.css", "terms.html", "terms.js", "images/bleeding.jpg", "images/burns.jpg", "images/choking.jpg", "images/cpr-hands.png", "images/cpr-push.png", "images/cpr-recoil.png", "images/cpr-swap.png", "images/cpr.jpg", "images/drowning.jpg", "images/fainting.jpg", "images/fracture.jpg", "images/hero.jpg", "images/hospital-34-military.jpg", "images/hospital-bo.jpg", "images/hospital-choithram.jpg", "images/hospital-connaught.jpg", "images/hospital-emergency-goderich.jpg", "images/hospital-kenema.jpg", "images/hospital-king-harman.jpg", "images/hospital-lumley.jpg", "images/hospital-makeni.jpg", "images/hospital-ola-during.jpg", "images/hospital-pcmh.jpg", "images/hospital-rokupa.jpg", "images/kit-antiseptic.png", "images/kit-coldpack.png", "images/kit-crepe.png", "images/kit-gauze.png", "images/kit-gloves.png", "images/kit-numbers.png", "images/kit-ors.png", "images/kit-paracetamol.png", "images/kit-plasters.png", "images/kit-scissors.png", "images/kit-tape.png", "images/kit-thermometer.png", "images/kit-torch.png", "images/kit-triangular.png", "images/kit-tweezers.png", "images/logo-mark.png", "images/logo.png", "images/poisoning.jpg", "images/seizure.jpg", "images/snake.jpg", "images/social-card.png", "images/team-alusine.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const url = e.request.url;
  const isFont = url.startsWith("https://fonts.googleapis.com") || url.startsWith("https://fonts.gstatic.com");
  if (e.request.method !== "GET" || (!url.startsWith(self.location.origin) && !isFont)) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
    }).catch(() => caches.match("404.html")))
  );
});
