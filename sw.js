/* ============================================================
   Service worker — rend le site utilisable sans réseau.
   Au premier chargement, tout est mis en cache. Ensuite la salle
   peut être un sous-sol sans signal : l'app démarre quand même.
   Change VERSION à chaque mise à jour des fichiers.
   ============================================================ */

const VERSION = "zop-v2";
const CORE = [
  "./",
  "./index.html",
  "./config.js",
  "./photos.js",
  "./sync.js",
  "./auth.js",
  "./app.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;

  // Les appels à l'API Supabase ne sont jamais mis en cache.
  if (req.url.includes("supabase.co")) return;

  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && (res.type === "basic" || res.type === "cors")) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
    })
  );
});
