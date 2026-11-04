/* सरकारी कागज़ गाइड — सर्विस वर्कर
   नेटवर्क पहले, फिर कैश — ऑफ़लाइन में भी पुरानी कॉपी चलेगी, पर अपडेट हमेशा मिलेगा। */

var CACHE = "skg-v7";
var ASSETS = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "data-hi-services.js",
  "data-situations.js",
  "data-directory.js",
  "data-maps.js",
  "data-roman-1.js",
  "data-roman-2.js",
  "data-roman-3.js",
  "data-roman-sits.js",
  "data-en-1.js",
  "data-en-2.js",
  "data-en-3.js",
  "data-en-sits.js",
  "data-mr-1.js",
  "data-mr-2.js",
  "data-mr-3.js",
  "data-mr-sits.js",
  "icon.svg",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "manifest.webmanifest"
];

self.addEventListener("install", function (event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS);
    }).catch(function () {})
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (cache) {
        cache.put(req, copy).catch(function () {});
      });
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") {
          return caches.match("index.html");
        }
        return new Response("ऑफ़लाइन", { status: 503, statusText: "Offline" });
      });
    })
  );
});
