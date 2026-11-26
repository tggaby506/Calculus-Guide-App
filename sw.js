/**
 * sw.js - Service Worker pentru Ghid Analiză Matematică (PWA & Offline)
 * Permite rularea 100% offline pe Telefon (iOS Safari / Android Chrome), Mac, Linux și Windows.
 */

const CACHE_NAME = "ghid-analiza-matematica-v2.2.0";

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./app.ico",
  "./app_icon.png",
  "./css/app.css",
  "./js/i18n.js",
  "./js/data/chapters.js",
  "./js/data/serii_numerice.js",
  "./js/data/siruri_functii.js",
  "./js/data/serii_functii.js",
  "./js/data/serii_puteri_taylor.js",
  "./js/data/calcul_diferential.js",
  "./js/data/extreme.js",
  "./js/data/functii_implicite.js",
  "./js/data/integrale_improprii.js",
  "./js/data/integrale_curbilinii.js",
  "./js/data/integrale_triple_suprafata.js",
  "./js/data/formule_integrale.js",
  "./js/course.js",
  "./js/theory.js",
  "./js/exercise_theory.js",
  "./js/db.js",
  "./js/nerdamer.bundle.min.js",
  "./js/app.js"
];

// Instalare Service Worker si stocare fisiere in Cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[Service Worker] Pre-caching resurse aplicatie...");
      return cache.addAll(PRECACHE_ASSETS).catch((err) => {
        console.warn("[Service Worker] Unele fisiere nu au putut fi pre-incarcate:", err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activare si curatare cache-uri vechi
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            console.log("[Service Worker] Stergere cache vechi:", name);
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Interceptare cereri de retea: Cache-First cu fallback dinamic si suport complet Offline
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  // Ignora extensiile Chrome / protocoale interne
  if (!req.url.startsWith("http://") && !req.url.startsWith("https://")) return;

  event.respondWith(
    caches.match(req).then((cachedResponse) => {
      if (cachedResponse) {
        // Resursa exista in cache, o returnam instant
        // In fundal, putem reimprospata resursa daca este disponibil accesul la retea
        fetch(req).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => cache.put(req, networkResponse));
          }
        }).catch(() => {});
        return cachedResponse;
      }

      // Daca nu e in cache, o descarcam din retea si o salvam in cache pentru viitor
      return fetch(req).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200) {
          return networkResponse;
        }
        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(req, responseToCache);
        });
        return networkResponse;
      }).catch(() => {
        // Fallback offline pentru navigare HTML
        if (req.mode === "navigate" || (req.headers.get("accept") && req.headers.get("accept").includes("text/html"))) {
          return caches.match("./index.html");
        }
      });
    })
  );
});
