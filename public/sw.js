/* عامل خدمة ببو ماركت — بسيط وآمن.
   الهدف: التثبيت كتطبيق + صفحة تفتح لو النت قطع.
   الشبكة أولاً دائماً للصفحات والسكربتات، عشان الزبون ما يتحبس
   في نسخة قديمة بعد أي نشر جديد. الكاش احتياطي بس. */
var VERSION = "babo-market-v2";
var CORE = ["/", "/index.html", "/app.js", "/pwa.js", "/logo-navy-orange.png", "/manifest.webmanifest",
            "/icons/icon-192.png", "/icons/icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(VERSION)
      .then(function (c) { return Promise.allSettled(CORE.map(function (u) { return c.add(u); })); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; })
                             .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("message", function (e) {
  if (e.data === "skip-waiting") self.skipWaiting();
});

function put(req, res) {
  if (res && res.ok) {
    var copy = res.clone();
    caches.open(VERSION).then(function (c) { c.put(req, copy); });
  }
  return res;
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  /* ما نلمس Firestore أو أي مصدر خارجي إطلاقاً */
  if (url.origin !== self.location.origin) return;

  /* التنقل بين الصفحات: الشبكة أولاً، والكاش لو النت قاطع بس.
     الاحتياطي للرئيسية وحدها، عشان صفحات الإدارة ما تتأثر. */
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(function (res) {
        return (url.pathname === "/" || url.pathname === "/index.html") ? put(req, res) : res;
      }).catch(function () {
        if (url.pathname === "/" || url.pathname === "/index.html") {
          return caches.match("/index.html").then(function (r) { return r || caches.match("/"); });
        }
        return caches.match(req);
      })
    );
    return;
  }

  /* الصور والأيقونات: الكاش أولاً مع تحديث في الخلفية */
  if (req.destination === "image") {
    e.respondWith(
      caches.match(req).then(function (hit) {
        var net = fetch(req).then(function (res) { return put(req, res); }).catch(function () { return hit; });
        return hit || net;
      })
    );
    return;
  }

  /* السكربتات والمانيفست وباقي الملفات: الشبكة أولاً دائماً */
  e.respondWith(
    fetch(req).then(function (res) { return put(req, res); })
      .catch(function () { return caches.match(req); })
  );
});
