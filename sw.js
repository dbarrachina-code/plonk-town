const CACHE = "plonk-town-b6267e6d67", FILES = ["./", "icon-192.png", "icon-512.png", "lib/3d-and-physics.js", "plonk-town.webmanifest", "web.js"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))));
});
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith("plonk-town-") && name !== CACHE) await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => await (await caches.open(CACHE)).match(e.request, { ignoreSearch: true }) || fetch(e.request))());
});
