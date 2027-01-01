import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { adsenseHeadScript } from "@/lib/adsense";
import { portalManifestLink } from "@/lib/portal-pwa";
import { PortalAd } from "@/components/portal-ad";

// Shell compartilhado das páginas de ferramenta do portal (Leva 3):
// mesmo cabeçalho/nav do /blog/indicadores, FAQ, CTA com preços exatos e
// links internos. AdSense só entra aqui porque estas rotas são /blog/*.

export type FaqItem = { question: string; answer: string };

export function toolHead(opts: {
  url: string;
  title: string;
  description: string;
  breadcrumb: string;
  faq: FaqItem[];
  about: string[];
}) {
  const fitMetaText = (value: string, maxLength: number) => {
    if (value.length <= maxLength) return value;
    const shortened = value.slice(0, maxLength - 1);
    const boundary = shortened.lastIndexOf(" ");
    return `${shortened.slice(0, boundary > 0 ? boundary : shortened.length).trimEnd()}…`;
  };
  const title = fitMetaText(opts.title, 60);
  const description = fitMetaText(opts.description, 160);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "EmitaGo" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: opts.url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: "https://www.emitago.com.br/og-emita.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
    ],
    links: [{ rel: "canonical", href: opts.url }, portalManifestLink],
    scripts: [
      adsenseHeadScript,
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${opts.url}#webpage`,
              url: opts.url,
              name: title,
              description,
              inLanguage: "pt-BR",
              isPartOf: { "@type": "WebSite", name: "EmitaGo Notícias Fiscais", url: "https://www.emitago.com.br/blog" },
              about: opts.about.map((name) => ({ "@type": "Thing", name })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Portal EmitaGo", item: "https://www.emitago.com.br/blog" },
                { "@type": "ListItem", position: 2, name: opts.breadcrumb, item: opts.url },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: opts.faq.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ],
        }),
      },
    ],
  };
}

const NAV: { to: "/blog" | "/blog/servicos" | "/ferramentas" | "/blog/calculadoras" | "/blog/rejeicoes-sefaz" | "/blog/tabelas-inss-irrf-simples" | "/blog/guias-oficiais" | "/blog/indicadores" | "/blog/profissoes"; label: string }[] = [
  { to: "/blog", label: "Portal" },
  { to: "/blog/servicos", label: "Serviços" },
  { to: "/ferramentas", label: "Ferramentas" },
  { to: "/blog/calculadoras", label: "Calculadoras" },
  { to: "/blog/rejeicoes-sefaz", label: "Rejeições SEFAZ" },
  { to: "/blog/tabelas-inss-irrf-simples", label: "Tabelas 2026" },
  { to: "/blog/guias-oficiais", label: "Guias oficiais" },
  { to: "/blog/indicadores", label: "Indicadores" },
  { to: "/blog/profissoes", label: "Profissões" },
];

export function PortalToolShell({
  active,
  eyebrow,
  title,
  intro,
  faq,
  children,
}: {
  active: string;
  eyebrow: ReactNode;
  title: string;
  intro: string;
  faq: FaqItem[];
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <div className="bg-[#071b3a] text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-5 sm:px-6">
          <Link to="/blog" className="min-w-0"><span className="block text-xl font-black leading-tight tracking-tight sm:text-2xl">O portal fiscal e contábil <span className="text-emerald-400">de quem emite</span></span><span className="mt-1 block text-xs text-slate-300 sm:text-sm">Notícias, prazos, ferramentas e serviços para empresas, contadores e prestadores</span></Link>
          <Link to="/blog/painel" className="ml-auto shrink-0 rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-black text-[#071b3a]">
            Entrar
          </Link>
        </div>
        <nav className="border-t border-white/15">
          <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6 md:flex-wrap md:overflow-visible">
            {NAV.map((item) =>
              item.to === active ? (
                <span key={item.to} className="whitespace-nowrap bg-white px-3 py-3 text-sm font-black text-[#071b3a]">
                  {item.label}
                </span>
              ) : (
                <Link key={item.to} to={item.to} className="whitespace-nowrap px-3 py-3 text-sm font-bold text-white hover:bg-white/10">
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </nav>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6">
        <section className="border-b py-10">
          <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-emerald-700">{eyebrow}</p>
          <h1 className="mt-2 max-w-4xl text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">{intro}</p>
        </section>

        <PortalAd slot="top" />
        {children}
        <PortalAd slot="mid" />

        <section className="border-b py-10">
          <h2 className="text-3xl font-black">Perguntas frequentes</h2>
          <div className="mt-6 space-y-4">
            {faq.map((f) => (
              <div key={f.question} className="border p-5">
                <h3 className="font-black">{f.question}</h3>
                <p className="mt-2 text-slate-600">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="my-10 grid items-center gap-6 bg-[#071b3a] p-6 text-white md:grid-cols-[1fr_auto] md:p-10">
          <div>
            <p className="font-black uppercase tracking-widest text-emerald-400">Emissor EmitaGo</p>
            <h2 className="mt-2 text-3xl font-black">NF-e, NFC-e, NFS-e, CT-e e MDF-e por R$ 60/CNPJ/mês</h2>
            <p className="mt-2 text-slate-300">
              Até 5 CNPJs por R$ 60/CNPJ/mês; acima de 5, R$ 40/CNPJ/mês na parceria. CIOT separado,
              R$ 1,50 por emissão. Certificado A1 por R$ 129,90. Sem fidelidade, suporte humano das 07h às 00h.
            </p>
          </div>
          <Link to="/planos" className="rounded-full bg-emerald-500 px-6 py-3 font-black text-[#071b3a]">
            Conhecer planos
          </Link>
        </section>

        <p className="pb-10 text-slate-600">
          Veja também as{" "}
          <Link to="/blog/calculadoras" className="font-bold text-[#0b3d91]">calculadoras trabalhistas e de preço</Link>, a{" "}
          <Link to="/blog/rejeicoes-sefaz" className="font-bold text-[#0b3d91]">busca de rejeições da SEFAZ</Link>, as{" "}
          <Link to="/blog/tabelas-inss-irrf-simples" className="font-bold text-[#0b3d91]">tabelas INSS, IRRF e Simples 2026</Link>, os{" "}
          <Link to="/blog/indicadores" className="font-bold text-[#0b3d91]">indicadores oficiais</Link> e as{" "}
          <Link to="/ferramentas" className="font-bold text-[#0b3d91]">ferramentas fiscais gratuitas</Link>.{" "}
          <ArrowRight className="inline h-4 w-4" />
        </p>
      </main>
    </div>
  );
}
