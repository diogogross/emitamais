import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, Landmark } from "lucide-react";
import { adsenseHeadScript } from "@/lib/adsense";
import { portalManifestLink } from "@/lib/portal-pwa";
import { PortalAd } from "@/components/portal-ad";
import {
  IndicatorsSourceLine,
  indicatorCards,
  useIndicators,
} from "@/components/portal-indicadores";
import { PortalIndicadoresCharts } from "@/components/portal-indicadores-charts";

const PAGE_URL = "https://www.emitago.com.br/blog/indicadores";
const PAGE_TITLE = "Indicadores oficiais: Selic, IPCA, CDI e dólar PTAX hoje | EmitaGo";
const PAGE_DESCRIPTION =
  "Selic, IPCA do mês e acumulado em 12 meses, CDI e dólar/euro PTAX direto do Banco Central, com gráficos interativos dos últimos 12 meses e fonte e hora da consulta.";

const FAQ = [
  {
    question: "Qual é a taxa Selic hoje?",
    answer:
      "O valor atual da Selic meta aparece no topo desta página, consultado direto na série 432 do SGS, do Banco Central, com a data de referência. A Selic meta é definida pelo Copom a cada 45 dias, aproximadamente, e serve de base para juros de empréstimos, financiamentos e rendimentos de renda fixa.",
  },
  {
    question: "O que é o IPCA acumulado em 12 meses?",
    answer:
      "É a inflação oficial do país somada nos últimos 12 meses, medida pelo IBGE e divulgada pelo Banco Central na série 13522 do SGS. Nesta página você vê o acumulado, a variação do mês mais recente (série 433) e o gráfico dos dois nos últimos 12 meses.",
  },
  {
    question: "Qual a diferença entre Selic e CDI?",
    answer:
      "A Selic meta é a taxa definida pelo Banco Central para a economia. O CDI é a taxa média dos empréstimos entre bancos, fica um pouco abaixo da Selic e é a referência de CDBs, LCIs e fundos. Os dois valores atuais estão nos cards desta página, direto do Banco Central.",
  },
  {
    question: "O que é a cotação PTAX do dólar?",
    answer:
      "A PTAX é a cotação oficial do dólar calculada pelo Banco Central a partir das negociações do mercado, divulgada nos dias úteis. É a referência usada em contratos, importações, exportações e na conversão de valores em moeda estrangeira. Aqui mostramos a PTAX de venda do dólar e do euro, com data e hora da cotação.",
  },
  {
    question: "De onde vêm os números desta página?",
    answer:
      "Todos vêm das APIs públicas do Banco Central do Brasil (SGS e PTAX), consultadas pelo seu navegador no momento em que você abre a página, com cache local de até 6 horas. A fonte e o horário da consulta aparecem logo abaixo dos valores. Se a API não responder, mostramos a última consulta salva no seu navegador, identificada como tal.",
  },
];

export const Route = createFileRoute("/blog/indicadores")({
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
              "@type": "WebPage",
              "@id": `${PAGE_URL}#webpage`,
              url: PAGE_URL,
              name: PAGE_TITLE,
              description: PAGE_DESCRIPTION,
              inLanguage: "pt-BR",
              isPartOf: {
                "@type": "WebSite",
                name: "EmitaGo Notícias Fiscais",
                url: "https://www.emitago.com.br/blog",
              },
              about: [
                { "@type": "Thing", name: "Taxa Selic" },
                { "@type": "Thing", name: "IPCA" },
                { "@type": "Thing", name: "CDI" },
                { "@type": "Thing", name: "Cotação PTAX do dólar e do euro" },
              ],
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Portal EmitaGo", item: "https://www.emitago.com.br/blog" },
                { "@type": "ListItem", position: 2, name: "Indicadores oficiais", item: PAGE_URL },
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
  component: IndicadoresPage,
});

function IndicadoresPage() {
  const { result, loading } = useIndicators();

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <div className="bg-[#071b3a] text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-5 sm:px-6">
          <Link to="/blog" className="min-w-0"><span className="block text-xl font-black leading-tight tracking-tight sm:text-2xl">O portal fiscal e contábil <span className="text-emerald-400">de quem emite</span></span><span className="mt-1 block text-xs text-slate-300 sm:text-sm">Notícias, prazos, ferramentas e serviços para empresas, contadores e prestadores</span></Link>
          <Link
            to="/blog/painel"
            className="ml-auto shrink-0 rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-black text-[#071b3a]"
          >
            Entrar
          </Link>
        </div>
        <nav className="border-t border-white/15">
          <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6 md:flex-wrap md:overflow-visible">
            <Link to="/blog" className="whitespace-nowrap px-3 py-3 text-sm font-bold text-white hover:bg-white/10">
              Portal
            </Link>
            <Link to="/blog/servicos" className="whitespace-nowrap px-3 py-3 text-sm font-bold text-white hover:bg-white/10">
              Serviços
            </Link>
            <Link to="/ferramentas" className="whitespace-nowrap px-3 py-3 text-sm font-bold text-white hover:bg-white/10">
              Ferramentas
            </Link>
            <Link to="/blog/guias-oficiais" className="whitespace-nowrap px-3 py-3 text-sm font-bold text-white hover:bg-white/10">
              Guias oficiais
            </Link>
            <span className="whitespace-nowrap bg-white px-3 py-3 text-sm font-black text-[#071b3a]">
              Indicadores
            </span>
            <Link to="/blog/profissoes" className="whitespace-nowrap px-3 py-3 text-sm font-bold text-white hover:bg-white/10">
              Profissões
            </Link>
          </div>
        </nav>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6">
        <section className="border-b py-10">
          <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-emerald-700">
            <Landmark className="h-4 w-4" /> Indicadores oficiais
          </p>
          <h1 className="mt-2 max-w-4xl text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
            Selic, IPCA, CDI e câmbio PTAX
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            Os números oficiais que mexem com empréstimo, aluguel, contrato e preço: direto das
            APIs públicas do Banco Central, com gráficos dos últimos 12 meses, fonte e hora da
            consulta. Sem chute e sem número inventado.
          </p>

          {result ? (
            <>
              <div className="mt-8 grid grid-cols-2 gap-px border bg-slate-200 lg:grid-cols-6">
                {indicatorCards(result).map((c) => (
                  <div key={c.label} className="bg-white p-4">
                    <p className="text-xs font-black uppercase tracking-wide text-slate-500">{c.label}</p>
                    <p className="mt-1 text-2xl font-black tracking-tight text-[#071b3a]">{c.value}</p>
                    <p className="mt-0.5 text-xs font-semibold text-slate-500">{c.detail}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3">
                <IndicatorsSourceLine result={result} />
              </div>
            </>
          ) : (
            <p className="mt-8 rounded-lg bg-slate-100 p-4 text-sm font-semibold text-slate-600">
              {loading
                ? "Consultando o Banco Central…"
                : "Não conseguimos falar com o Banco Central agora e não há consulta salva neste navegador. Recarregue a página em alguns minutos — preferimos não mostrar número a mostrar número errado."}
            </p>
          )}
        </section>

        <PortalAd slot="top" />

        {result && (
          <section className="border-b py-10">
            <h2 className="text-3xl font-black">Gráficos dos últimos 12 meses</h2>
            <p className="mt-2 max-w-3xl text-slate-600">
              Passe o dedo ou o mouse sobre os gráficos para ver o valor de cada data. As séries
              são as oficiais do Banco Central: Selic meta (SGS 432), IPCA acumulado e do mês
              (SGS 13522 e 433) e dólar PTAX de venda.
            </p>
            <div className="mt-6">
              <PortalIndicadoresCharts data={result.data} />
            </div>
          </section>
        )}

        <section className="border-b py-10">
          <h2 className="text-3xl font-black">O que cada indicador significa para a sua empresa</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <article className="border p-5">
              <h3 className="text-xl font-black">Selic</h3>
              <p className="mt-2 text-slate-600">
                É a taxa básica de juros da economia, definida pelo Copom do Banco Central. Ela
                puxa o custo do capital de giro, do financiamento de veículo e equipamento e o
                rendimento das aplicações. Selic alta encarece o crédito do MEI e da pequena
                empresa; Selic em queda alivia o fluxo de caixa.
              </p>
            </article>
            <article className="border p-5">
              <h3 className="text-xl font-black">IPCA</h3>
              <p className="mt-2 text-slate-600">
                É a inflação oficial, medida pelo IBGE. O acumulado em 12 meses é a referência
                para reajuste de aluguel, contrato de prestação de serviço e correção de preço.
                Se o seu preço não acompanha o IPCA, sua margem encolhe todo mês sem você
                perceber.
              </p>
            </article>
            <article className="border p-5">
              <h3 className="text-xl font-black">CDI</h3>
              <p className="mt-2 text-slate-600">
                É a taxa média dos empréstimos entre bancos, sempre um pouco abaixo da Selic.
                CDB, LCI, LCA e fundo de renda fixa rendem um percentual do CDI — é o número
                para comparar onde deixar o caixa da empresa parado.
              </p>
            </article>
            <article className="border p-5">
              <h3 className="text-xl font-black">Dólar e euro PTAX</h3>
              <p className="mt-2 text-slate-600">
                A PTAX é a cotação oficial do Banco Central, calculada nos dias úteis. Quem
                importa insumo, vende para fora, paga ferramenta em dólar ou fecha contrato com
                cláusula cambial usa a PTAX como referência — não a cotação da casa de câmbio.
              </p>
            </article>
          </div>
          <p className="mt-6 text-sm font-semibold text-slate-600">
            Fontes oficiais:{" "}
            <a
              href="https://www.bcb.gov.br/estatisticas"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#0b3d91]"
            >
              Banco Central — estatísticas e séries temporais (SGS){" "}
              <ExternalLink className="inline h-3.5 w-3.5" />
            </a>{" "}
            ·{" "}
            <a
              href="https://www.bcb.gov.br/estabilidadefinanceira/cotacoestodas"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#0b3d91]"
            >
              Banco Central — cotações PTAX <ExternalLink className="inline h-3.5 w-3.5" />
            </a>{" "}
            ·{" "}
            <a
              href="https://www.ibge.gov.br/explica/inflacao.php"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#0b3d91]"
            >
              IBGE — o que é o IPCA <ExternalLink className="inline h-3.5 w-3.5" />
            </a>
          </p>
        </section>

        <PortalAd slot="mid" />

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
            <h2 className="mt-2 text-3xl font-black">
              Acompanhou os indicadores? Emita a nota por R$ 60/CNPJ/mês
            </h2>
            <p className="mt-2 text-slate-300">
              NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT no computador, celular e maquininha. Acima
              de 5 CNPJs, R$ 40/CNPJ/mês na parceria. Sem fidelidade, suporte humano das 07h às
              00h.
            </p>
          </div>
          <Link to="/planos" className="rounded-full bg-emerald-500 px-6 py-3 font-black text-[#071b3a]">
            Conhecer planos
          </Link>
        </section>

        <p className="pb-10 text-slate-600">
          Veja também os{" "}
          <Link to="/blog/guias-oficiais" className="font-bold text-[#0b3d91]">
            guias e serviços oficiais do governo
          </Link>
          , as{" "}
          <Link to="/ferramentas" className="font-bold text-[#0b3d91]">
            ferramentas fiscais gratuitas
          </Link>{" "}
          e os{" "}
          <Link to="/blog/servicos" className="font-bold text-[#0b3d91]">
            serviços de contadores por cidade
          </Link>
          . <ArrowRight className="inline h-4 w-4" />
        </p>
      </main>
    </div>
  );
}
