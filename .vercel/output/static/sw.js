const CACHE = "tresurely-shell-v2";

function scopeBase() {
  return new URL("./", self.registration.scope);
}

function scoped(path) {
  return new URL(path, scopeBase()).href;
}

const SHELL = ["", "manifest.webmanifest", "favicon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-180.png"].map(scoped);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(scopeBase().pathname)) return;
  if (url.pathname.startsWith("/@") || url.pathname.includes("/src/") || url.pathname.includes("/node_modules/")) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        const shellFile =
          request.mode === "navigate" ||
          url.pathname.includes("/icons/") ||
          url.pathname.endsWith(".webmanifest") ||
          url.pathname.endsWith(".svg");
        if (response.ok && shellFile) {
          const copy = response.clone();
          void caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        if (request.mode === "navigate" && response.status === 404) {
          return caches.match(scoped("")).then((cached) => cached || response);
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === "navigate") {
          const home = await caches.match(scoped(""));
          if (home) return home;
        }
        return new Response("Tresurely is offline and this page is not cached yet.", {
          status: 503,
          headers: { "content-type": "text/plain; charset=utf-8" },
        });
      }),
  );
});
