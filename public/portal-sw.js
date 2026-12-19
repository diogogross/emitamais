// Service worker leve do portal EmitaGo (Leva 4, 19/12/2026).
// Escopo registrado: /blog/ apenas. Nunca intercepta home/site principal,
// /blog/painel (login), Supabase, OneSignal, AdSense nem POST.
// HTML: network-first (nunca servir notícia velha tendo rede); cache só
// como reserva offline de páginas do portal já visitadas.
// Assets estáticos same-origin (js/css/img/font): stale-while-revalidate.
const VERSION = "emitago-portal-v1-2026-12-19";
const PAGE_CACHE = VERSION + "-pages";
const ASSET_CACHE = VERSION + "-assets";
const MAX_PAGES = 30;

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

function isExcluded(url) {
  return (
    url.pathname.startsWith("/blog/painel") ||
    url.pathname.includes("supabase") ||
    url.pathname.includes("OneSignal") ||
    url.hostname.includes("supabase.co") ||
    url.hostname.includes("onesignal.com") ||
    url.hostname.includes("googlesyndication.com") ||
    url.hostname.includes("google-analytics.com") ||
    url.hostname.includes("googletagmanager.com")
  );
}

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (isExcluded(url)) return;

  const isPage = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  // Página só do portal; asset estático same-origin da página do portal
  // (ex.: /assets/*.js) pode cachear. Home nunca é controlada (escopo /blog/).
  if (isPage) {
    if (!url.pathname.startsWith("/blog")) return;
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(PAGE_CACHE).then(async (c) => { await c.put(req, copy); await trim(PAGE_CACHE, MAX_PAGES); });
          }
          return res;
        })
        .catch(async () => (await caches.match(req)) || caches.match("/blog") || Response.error()),
    );
    return;
  }

  if (["script", "style", "image", "font"].includes(req.destination) || /\.(?:js|css|png|jpe?g|webp|svg|ico|woff2?)$/.test(url.pathname)) {
    event.respondWith(
      caches.open(ASSET_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        const network = fetch(req).then((res) => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => cached);
        return cached || network;
      }),
    );
  }
});
