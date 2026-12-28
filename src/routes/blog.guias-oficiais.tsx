import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { adsenseHeadScript } from "@/lib/adsense";
import { portalManifestLink } from "@/lib/portal-pwa";
import { officialGuideGroups, officialGuides } from "@/lib/official-guides";
import { PortalAd } from "@/components/portal-ad";

const PAGE_URL = "https://www.emitago.com.br/blog/guias-oficiais";
const PAGE_TITLE = "Guias e serviços oficiais: DAS do MEI, e-CAC e Portal do Empreendedor | EmitaGo";
const PAGE_DESCRIPTION =
  "Links oficiais do governo sem golpe: emitir a guia DAS do MEI (PGMEI) e do Simples, e-CAC da Receita, Portal do Empreendedor, cartão CNPJ, Emissor Nacional NFS-e, eSocial e FGTS Digital.";

const FAQ = [
  {
    question: "Onde emito a guia DAS do MEI?",
    answer:
      "No PGMEI, o programa oficial da Receita Federal. O link direto está nesta página, em \"Guia DAS do MEI\". Lá você emite a guia do mês, gera segunda via e paga meses atrasados. O vencimento do DAS do MEI é todo dia 20.",
  },
  {
    question: "É verdade que abrir MEI é de graça?",
    answer:
      "Sim. Abrir MEI pelo Portal do Empreendedor (gov.br) é gratuito, assim como alterar dados e entregar a declaração anual. Se um site cobrar para abrir MEI ou emitir a guia DAS, desconfie: é golpe. Confira sempre se o endereço termina em gov.br ou receita.fazenda.gov.br.",
  },
  {
    question: "Qual a diferença entre o DAS do MEI e o DAS do Simples Nacional?",
    answer:
      "O DAS do MEI é um valor fixo mensal, emitido no PGMEI. Já a empresa do Simples Nacional apura o faturamento do mês no PGDAS-D e gera a guia com o imposto calculado pela alíquota do anexo. Os dois links oficiais estão nesta página.",
  },
  {
    question: "Como sei que o link é oficial e não golpe?",
    answer:
      "Confira o endereço antes de informar senha ou pagar: os serviços oficiais ficam em domínios do governo, como gov.br, receita.fazenda.gov.br, nfse.gov.br, nfe.fazenda.gov.br e caixa.gov.br. Todos os links desta página apontam direto para esses domínios.",
  },
];

export const Route = createFileRoute("/blog/guias-oficiais")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "EmitaGo" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:image", content: "https://www.emitago.com.br/og-emita.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }, portalManifestLink],
    scripts: [
      adsenseHeadScript,
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${PAGE_URL}#webpage`,
              url: PAGE_URL,
              name: PAGE_TITLE,
              description: PAGE_DESCRIPTION,
              inLanguage: "pt-BR",
              isPartOf: { "@type": "WebSite", name: "EmitaGo Notícias Fiscais", url: "https://www.emitago.com.br/blog" },
              mainEntity: {
                "@type": "ItemList",
                name: "Guias e serviços oficiais do governo para MEI, empresas e contadores",
                numberOfItems: officialGuides.length,
                itemListElement: officialGuides.map((g, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: g.name,
                  description: g.desc,
                  url: g.href,
                })),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Portal EmitaGo", item: "https://www.emitago.com.br/blog" },
                { "@type": "ListItem", position: 2, name: "Guias oficiais", item: PAGE_URL },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: GuiasOficiaisPage,
});

function GuiasOficiaisPage() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <div className="bg-[#071b3a] text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-5 sm:px-6">
          <Link to="/blog" className="min-w-0"><span className="block text-xl font-black leading-tight tracking-tight sm:text-2xl">O portal fiscal e contábil <span className="text-emerald-400">de quem emite</span></span><span className="mt-1 block text-xs text-slate-300 sm:text-sm">Notícias, prazos, ferramentas e serviços para empresas, contadores e prestadores</span></Link>
          <Link to="/blog/painel" className="ml-auto shrink-0 rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-black text-[#071b3a]">Entrar</Link>
        </div>
        <nav className="border-t border-white/15">
          <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6 md:flex-wrap md:overflow-visible">
            <Link to="/blog" className="whitespace-nowrap px-3 py-3 text-sm font-bold text-white hover:bg-white/10">Portal</Link>
            <Link to="/blog/servicos" className="whitespace-nowrap px-3 py-3 text-sm font-bold text-white hover:bg-white/10">Serviços</Link>
            <Link to="/ferramentas" className="whitespace-nowrap px-3 py-3 text-sm font-bold text-white hover:bg-white/10">Ferramentas</Link>
            <span className="whitespace-nowrap bg-white px-3 py-3 text-sm font-black text-[#071b3a]">Guias oficiais</span>
            <Link to="/blog/profissoes" className="whitespace-nowrap px-3 py-3 text-sm font-bold text-white hover:bg-white/10">Profissões</Link>
          </div>
        </nav>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6">
        <section className="border-b py-10">
          <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-emerald-700">
            <ShieldCheck className="h-4 w-4" /> Serviços e guias oficiais
          </p>
          <h1 className="mt-2 max-w-4xl text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
            Links do governo, sem golpe
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            Guia DAS do MEI e do Simples, e-CAC, Portal do Empreendedor, cartão CNPJ, Emissor
            Nacional da NFS-e, eSocial e FGTS Digital — os serviços oficiais que MEI, empresa e
            contador usam todo mês, com link direto para o domínio do governo.
          </p>
          <p className="mt-3 max-w-3xl rounded-lg bg-emerald-50 p-4 text-sm font-semibold text-emerald-900">
            Anti-golpe: abrir MEI e emitir a guia DAS é de graça nos sites oficiais. Antes de
            informar senha ou pagar, confira se o endereço termina em gov.br,
            receita.fazenda.gov.br ou caixa.gov.br.
          </p>
        </section>

        <PortalAd slot="top" />

        {officialGuideGroups.map((group) => (
          <section key={group} className="border-b py-10">
            <h2 className="text-3xl font-black">{group}</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {officialGuides
                .filter((g) => g.group === group)
                .map((g) => (
                  <article key={g.href} className="border p-5">
                    <h3 className="text-xl font-black leading-tight">
                      <a href={g.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#0b3d91]">
                        {g.name} <ExternalLink className="inline h-4 w-4 text-slate-400" />
                      </a>
                    </h3>
                    <p className="mt-1 font-semibold text-slate-700">{g.desc}</p>
                    <p className="mt-2 text-slate-600">{g.long}</p>
                    {g.related && (
                      <a href={g.related.href} className="mt-3 inline-block font-bold text-[#0b3d91]">
                        {g.related.label} <ArrowRight className="inline h-4 w-4" />
                      </a>
                    )}
                  </article>
                ))}
            </div>
          </section>
        ))}

        <section className="border-b py-10">
          <h2 className="text-3xl font-black">Perguntas frequentes</h2>
          <div className="mt-6 space-y-4">
            {FAQ.map((f) => (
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
            <h2 className="mt-2 text-3xl font-black">Resolveu a guia? Emita a nota por R$ 60/CNPJ/mês</h2>
            <p className="mt-2 text-slate-300">
              NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT no computador, celular e maquininha. Sem
              fidelidade, suporte humano das 07h às 00h.
            </p>
          </div>
          <Link to="/planos" className="rounded-full bg-emerald-500 px-6 py-3 font-black text-[#071b3a]">Conhecer planos</Link>
        </section>

        <p className="pb-10 text-slate-600">
          Veja também as <Link to="/ferramentas" className="font-bold text-[#0b3d91]">ferramentas fiscais gratuitas</Link>, os{" "}
          <Link to="/blog/servicos" className="font-bold text-[#0b3d91]">serviços de contadores por cidade</Link> e os{" "}
          <Link to="/blog/profissoes" className="font-bold text-[#0b3d91]">guias de nota fiscal por profissão</Link>.
        </p>
      </main>
    </div>
  );
}
