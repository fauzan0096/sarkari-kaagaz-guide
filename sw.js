/* सरकारी कागज़ गाइड — सर्विस वर्कर
   हमेशा नेटवर्क से ताज़ा फ़ाइल (HTTP cache भी बायपास), कैश सिर्फ़ ऑफ़लाइन के लिए।
   नया वर्ज़न मिलते ही तुरंत चालू हो जाता है — पुरानी कॉपी नहीं अटकती। */

var CACHE = "skg-v9";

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
      // cache: "reload" — HTTP cache को भी छोड़कर सीधे सर्वर से लाओ
      return cache.addAll(ASSETS.map(function (url) {
        return new Request(url, { cache: "reload" });
      }));
    }).catch(function () {})
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req, { cache: "no-store" }).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (cache) {
        cache.put(req, copy).catch(function () {});
      });
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") return caches.match("index.html");
        return new Response("Offline", { status: 503, statusText: "Offline" });
      });
    })
  );
});
