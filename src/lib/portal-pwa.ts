// PWA leve do portal (Leva 4, 19/12/2026): manifest link SOMENTE nas rotas
// /blog/* (nunca na home/site principal) + registro do service worker com
// escopo /blog/ (public/portal-sw.js). Sem dependência nova, sem banco.
export const portalManifestLink = { rel: "manifest", href: "/manifest.webmanifest" } as const;

let swRegistered = false;
export function registerPortalServiceWorker() {
  if (swRegistered || typeof window === "undefined") return;
  if (!("serviceWorker" in navigator)) return;
  if (!window.location.pathname.startsWith("/blog")) return;
  swRegistered = true;
  navigator.serviceWorker
    .register("/portal-sw.js", { scope: "/blog/" })
    .catch(() => { /* PWA é melhoria progressiva: falha não quebra o portal */ });
}
