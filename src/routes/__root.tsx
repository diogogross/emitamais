import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import indexCss from "../index.css?url";

import { FloatingActions } from "../components/FloatingActions";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { CookieConsent } from "../components/CookieConsent";

const absoluteOgImage = "https://www.emitago.com.br/og-emita.png";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página que você procura não existe ou foi movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    console.error("Erro no limite da aplicação:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Não foi possível carregar esta página
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ocorreu um erro ao carregar o conteúdo. Tente novamente ou volte para a página inicial.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0f0722" },
      { title: "Emissor de Notas Fiscais Online com preço por CNPJ | EmitaGo" },
      {
        name: "description",
        content:
          "Emita NF-e, NFC-e, NFS-e e documentos de transporte online. Planos pré-pagos de R$ 60,00 por CNPJ/mês para até 5 CNPJs e R$ 40,00 por CNPJ/mês acima de 5 CNPJs, sem fidelidade.",
      },
      { name: "author", content: "EmitaGo" },
      { name: "google-adsense-account", content: "ca-pub-1134732688789992" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "google", content: "notranslate" },
      { property: "og:site_name", content: "EmitaGo" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Emissor de Notas Fiscais Online com preço por CNPJ | EmitaGo" },
      { property: "og:description", content: "Emita NF-e, NFC-e, NFS-e e documentos de transporte online. Planos pré-pagos de R$ 60,00 por CNPJ/mês para até 5 CNPJs e R$ 40,00 por CNPJ/mês acima de 5 CNPJs, sem fidelidade." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Emissor de Notas Fiscais Online com preço por CNPJ | EmitaGo" },
      { name: "twitter:description", content: "NFe, NFCe, NFSe, CTe, MDFe e CIOT online. Certificado Digital A1 CPF/CNPJ com emissão online." },
      { property: "og:image", content: absoluteOgImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "675" },
      { property: "og:image:alt", content: "EmitaGo — emissor de notas fiscais online" },
      { name: "twitter:image", content: absoluteOgImage },
      { name: "twitter:image:alt", content: "EmitaGo — emissor de notas fiscais online" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: indexCss },
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon-48x48.png" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap",
      },
    ],
    scripts: [
      // AdSense: script SOMENTE nas rotas do portal (/blog/*), via
      // adsenseHeadScript (src/lib/adsense.ts). Nunca no site principal
      // (regra do Diogo, 19/12/2026). A metatag acima é só verificação.
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://www.emitago.com.br/#organization",
              name: "EmitaGo",
              alternateName: "EmitaGo",
              url: "https://www.emitago.com.br/",
              logo: {
                "@type": "ImageObject",
                url: "https://www.emitago.com.br/og-emita.png",
              },
              description:
                "Sistema emissor de notas fiscais eletrônicas (NFe, NFCe, NFSe, CTe, MDFe, CIOT) e certificado digital A1 CPF e CNPJ.",
              areaServed: "BR",
            },
            {
              "@type": "WebSite",
              "@id": "https://www.emitago.com.br/#website",
              url: "https://www.emitago.com.br/",
              name: "EmitaGo",
              alternateName: "EmitaGo",
              inLanguage: "pt-BR",
              publisher: { "@id": "https://www.emitago.com.br/#organization" },
            },
          ],
        }),
      },
      {
        src: "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js",
        defer: true,
      },
      {
        children: `
          window.OneSignalDeferred = window.OneSignalDeferred || [];
          OneSignalDeferred.push(async function (OneSignal) {
            await OneSignal.init({
              appId: "f2bac1ad-34cc-4ed7-9f0a-a253e8f519c5",
              promptOptions: {
                slidedown: {
                  prompts: [
                    {
                      // Convite em todas as páginas (home, menus e blog),
                      // no primeiro acesso. O OneSignal não mostra de novo
                      // para quem já se cadastrou; quem não se cadastrou
                      // volta a ver o convite nas próximas visitas.
                      type: "push",
                      autoPrompt: true,
                      text: {
                        actionMessage:
                          "Dicas fiscais, alertas da SEFAZ e novidades pra emitir nota sem dor de cabeça.",
                        acceptButton: "Quero receber",
                        cancelButton: "Agora não",
                      },
                      // Auditoria 28/12/2026: convite só depois de
                      // engajamento (2ª página + 60s), nunca cobrindo
                      // o título no meio da primeira leitura.
                      delay: { pageViews: 2, timeDelay: 60 },
                    },
                  ],
                },
              },
              welcomeNotification: {
                title: "EmitaGo",
                message: "Pronto! Você vai receber alertas da SEFAZ e dicas fiscais por aqui.",
              },
            });
          });
        `,
      },
      {
        // Ferramentas gratuitas de medição/remarketing, carregadas só com o
        // consentimento de cookies correspondente (LGPD): Pixel do Meta =
        // marketing; GA4 e Microsoft Clarity = análise.
        children: `
          (function () {
            var loaded = {};
            function loadPixel() {
              if (loaded.pixel) return;
              loaded.pixel = true;
              !(function (f, b, e, v, n, t, s) {
                if (f.fbq) return;
                n = f.fbq = function () {
                  n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
                };
                if (!f._fbq) f._fbq = n;
                n.push = n;
                n.loaded = true;
                n.version = "2.0";
                n.queue = [];
                t = b.createElement(e);
                t.async = true;
                t.src = v;
                s = b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t, s);
              })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
              fbq("init", "1878622283491421");
              fbq("track", "PageView");
            }
            function loadAnalytics() {
              if (loaded.analytics) return;
              loaded.analytics = true;
              var g = document.createElement("script");
              g.async = true;
              g.src = "https://www.googletagmanager.com/gtag/js?id=G-9DD8086WG8";
              document.head.appendChild(g);
              window.dataLayer = window.dataLayer || [];
              function gtag() {
                window.dataLayer.push(arguments);
              }
              window.gtag = gtag;
              gtag("js", new Date());
              gtag("config", "G-9DD8086WG8");
              (function (c, l, a, r, i, t, y) {
                c[a] =
                  c[a] ||
                  function () {
                    (c[a].q = c[a].q || []).push(arguments);
                  };
                t = l.createElement(r);
                t.async = 1;
                t.src = "https://www.clarity.ms/tag/" + i;
                y = l.getElementsByTagName(r)[0];
                y.parentNode.insertBefore(t, y);
              })(window, document, "clarity", "script", "zremstcutk");
            }
            function prefs() {
              try {
                return JSON.parse(localStorage.getItem("ef_cookie_consent_v1") || "null");
              } catch (e) {
                return null;
              }
            }
            function apply(p) {
              if (!p) return;
              if (p.marketing) loadPixel();
              if (p.analytics) loadAnalytics();
            }
            apply(prefs());
            window.addEventListener("cookie-consent-changed", function (e) {
              apply(e.detail);
            });
          })();
        `,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <SiteHeader />
      <Outlet />
      <SiteFooter />
      <CookieConsent />
      <FloatingActions />
    </QueryClientProvider>
  );
}
