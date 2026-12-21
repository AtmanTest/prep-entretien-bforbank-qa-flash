/* Service worker — révision hors-ligne de la fiche de préparation.
   Cache d'application versionné : chaque mise à jour du contenu change la
   version, l'ancien cache est purgé à l'activation. Aucune requête tierce
   n'est mise en cache (les Google Fonts passent par le réseau, avec repli
   système). */
var VERSION = "bforprep-v2.6";
var CORE = [
  "./",
  "index.html",
  "memo.html",
  "charles.html",
  "postman.html",
  "assets/style.css",
  "assets/style2.css",
  "assets/app.js",
  "assets/d-meta.js",
  "assets/d-pitches.js",
  "assets/d-qa.js",
  "assets/d-qa2.js",
  "assets/d-metier.js",
  "assets/d-placeholders.js",
  "favicon.svg",
  "manifest.webmanifest"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Google Fonts etc. : réseau direct
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) {
        // revalidation en arrière-plan
        fetch(req).then(function (fresh) {
          if (fresh && fresh.status === 200) caches.open(VERSION).then(function (c) { c.put(req, fresh); });
        }).catch(function () {});
        return hit;
      }
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && (url.pathname.indexOf("/assets/") !== -1 || url.pathname.endsWith(".html") || url.pathname.endsWith(".webmanifest"))) {
          var copy = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
