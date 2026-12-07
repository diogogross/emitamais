import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  FileSearch,
  MessageCircle,
  Package,
  Search,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import { prepareQuery, scoreRow } from "../lib/busca-codigos";

// ---------------------------------------------------------------------------
// Consulta de códigos fiscais — ferramenta gratuita
//
// Dados (todos oficiais e gratuitos, sem invenção de códigos):
// - Serviços: Anexo VIII da NFS-e Nacional v1.02.00 (26/10/2026), reconstruído
//   a partir das migrações públicas da Receita Federal
//   (github.com/ReceitaFederal/calculadora-rtc-regime-regular, até V0074).
//   Colunas: [lc, lc_desc, nbs, nbs_desc, indop, indop_local, cclasstrib, cclasstrib_desc]
// - NBS: NBS 2.0, Portaria Conjunta RFB/SCS nº 2.000/2018 (MDIC).
// - NCM: tabela vigente do Classif (Receita Federal), Resolução Gecex nº 926/2026.
// - CNAE: mapeamento manual dos itens mais buscados, cada código conferido
//   na API oficial do IBGE/CONCLA.
// Os JSONs ficam em public/data/consulta-codigos/ e são carregados sob demanda
// (o NCM, com ~10,5 mil códigos, só é baixado quando a aba Produtos é aberta).
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20consultei%20os%20c%C3%B3digos%20fiscais%20no%20site%20e%20quero%20testar%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/consulta-codigos";
const PAGE_TITLE = "Consulta de códigos fiscais: NBS, NCM e LC 116 | EmitaGo";
const PAGE_DESCRIPTION =
  "Consulte grátis o NBS, a LC 116, o cIndOp, o cClassTrib e o IBS/CBS do seu serviço, ou o NCM do seu produto. Dados oficiais da Receita Federal.";

const DATA_BASE = "/data/consulta-codigos";

const POPULAR_SEARCHES: { term: string; tab: "servicos" | "produtos" }[] = [
  { term: "contabilidade", tab: "servicos" },
  { term: "software", tab: "servicos" },
  { term: "suporte técnico", tab: "servicos" },
  { term: "consultoria", tab: "servicos" },
  { term: "construção", tab: "servicos" },
  { term: "cabeleireiro", tab: "servicos" },
  { term: "chapeação", tab: "servicos" },
  { term: "refrigerante", tab: "produtos" },
  { term: "celular", tab: "produtos" },
];

const EXAMPLE_LC = ["01.01", "01.02", "01.07", "17.19", "06.01", "09.02"];

const FAQ = [
  {
    question: "O que é o código NBS?",
    answer:
      "A NBS (Nomenclatura Brasileira de Serviços) é o código de 9 dígitos que identifica o serviço na NFS-e de padrão nacional. Ele é mais detalhado que o item da LC 116: enquanto a LC 116 diz apenas o tipo genérico do serviço (por exemplo, 01.01 — análise e desenvolvimento de sistemas), a NBS especifica o serviço exato (por exemplo, 1.1502.10.00 — desenvolvimento de aplicativos não personalizados).",
  },
  {
    question: "NBS e NCM são a mesma coisa?",
    answer:
      "Não. A NBS classifica serviços e vai na NFS-e; o NCM (Nomenclatura Comum do Mercosul) classifica mercadorias e vai na NF-e. Um prestador de serviço usa NBS; quem vende produto usa NCM. Confundir os dois é um erro comum e pode rejeitar a nota.",
  },
  {
    question: "O que são cIndOp e cClassTrib?",
    answer:
      "O cIndOp (indicador da operação) diz em qual município o IBS é devido — na maioria dos serviços, é o município do tomador. O cClassTrib (classificação tributária) diz como o IBS e a CBS são tributados naquela operação: tributação integral, redução de alíquota, isenção e outros tratamentos. Os dois vêm da correlação oficial do Anexo VIII da NFS-e Nacional.",
  },
  {
    question: "E se eu usar um código errado na nota?",
    answer:
      "A combinação errada de item da LC 116 com NBS gera a rejeição 345 (código NBS inválido para o item de serviço), e um cClassTrib fora da correlação oficial gera a rejeição 660. Por isso vale conferir os códigos antes de emitir — e confirmar o enquadramento com o seu contador.",
  },
  {
    question: "O que é IBS?",
    answer:
      "O IBS (Imposto sobre Bens e Serviços) é o imposto criado pela reforma tributária para substituir o ISS dos municípios e o ICMS dos estados. Ele é devido no destino, ou seja, no local onde o bem ou o serviço é consumido — por isso, na NFS-e, o cIndOp indica em qual município o IBS é devido.",
  },
  {
    question: "O que é CBS?",
    answer:
      "A CBS (Contribuição sobre Bens e Serviços) é o tributo federal da reforma tributária que substitui o PIS, a Cofins e o IPI. Junto com o IBS, ela forma o chamado IVA dual. Na NFS-e, o IBS e a CBS aparecem no grupo de tributos da nota, e o cClassTrib indica como a operação é tributada.",
  },
  {
    question: "Como encontro o NCM de um produto?",
    answer:
      "Busque pelo nome do produto como você fala no dia a dia (por exemplo, “notebook”, “geladeira” ou “celular”) ou pelos primeiros dígitos do código. O NCM tem 8 dígitos e segue a tabela oficial da Receita Federal. Produtos parecidos podem ter NCM diferentes conforme o material e o uso — em caso de dúvida, confirme com o seu contador.",
  },
  {
    question: "Quando o NBS é obrigatório?",
    answer:
      "No padrão nacional da NFS-e, o NBS de 9 dígitos é o código que identifica o serviço na nota. Quem emite NFS-e pelo padrão nacional precisa informar o NBS correspondente ao serviço. O item da LC 116 continua obrigatório junto com o NBS durante a transição, até 2032, quando o ISS deixa de ser cobrado.",
  },
  {
    question: "O item da LC 116 ainda é usado?",
    answer:
      "Sim. O item da LC 116 (4 dígitos) continua obrigatório junto com a NBS durante a transição da reforma tributária. Aos poucos a NBS assume o papel principal, mas os dois códigos convivem até 2032, quando o ISS deixa de ser cobrado.",
  },
];

type ServiceRow = [
  lc: string,
  lcDesc: string,
  nbs: string,
  nbsDesc: string,
  indOp: string,
  indOpLocal: string,
  cClassTrib: string,
  cClassTribDesc: string,
];

type NbsRow = [nbs: string, nbsDesc: string, correlated: boolean];
type NcmRow = [ncm: string, ncmDesc: string];

type ServicesData = { version: string; rows: ServiceRow[] };
type NbsData = { version: string; rows: NbsRow[] };
type NcmData = { version: string; rows: NcmRow[] };
type CnaeData = { map: Record<string, [code: string, desc: string]> };

function groupServices(
  rows: { row: ServiceRow; score: number }[],
): { lc: string; lcDesc: string; rows: { row: ServiceRow; score: number }[]; topScore: number }[] {
  const groups = new Map<
    string,
    { lc: string; lcDesc: string; rows: { row: ServiceRow; score: number }[]; topScore: number }
  >();
  for (const item of rows) {
    const existing = groups.get(item.row[0]);
    if (existing) {
      existing.rows.push(item);
      existing.topScore = Math.max(existing.topScore, item.score);
    } else {
      groups.set(item.row[0], {
        lc: item.row[0],
        lcDesc: item.row[1],
        rows: [item],
        topScore: item.score,
      });
    }
  }
  return [...groups.values()].sort((a, b) => b.topScore - a.topScore || a.lc.localeCompare(b.lc));
}

export const Route = createFileRoute("/ferramentas/consulta-codigos")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1",
      },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "EmitaGo" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:image", content: "https://www.emitago.com.br/og-emita.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "675" },
      { property: "og:image:alt", content: "EmitaGo — consulta de códigos fiscais: NBS, NCM e LC 116" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
      {
        name: "twitter:image:alt",
        content: "EmitaGo — consulta de códigos fiscais: NBS, NCM e LC 116",
      },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      { rel: "alternate", hrefLang: "pt-BR", href: PAGE_URL },
      { rel: "alternate", hrefLang: "x-default", href: PAGE_URL },
    ],
    scripts: [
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
              isPartOf: { "@id": "https://www.emitago.com.br/#website" },
              about: { "@type": "Thing", name: "Consulta de códigos fiscais: NBS, NCM, LC 116, cIndOp e cClassTrib" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Consulta de códigos fiscais", item: PAGE_URL },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQ.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: ConsultaCodigosPage,
});

function ConsultaCodigosPage() {
  const [tab, setTab] = useState<"servicos" | "produtos">("servicos");
  const [query, setQuery] = useState("");
  const [services, setServices] = useState<ServicesData | null>(null);
  const [nbsList, setNbsList] = useState<NbsData | null>(null);
  const [cnaeMap, setCnaeMap] = useState<CnaeData["map"]>({});
  const [ncm, setNcm] = useState<NcmData | null>(null);
  const [ncmLoading, setNcmLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch(`${DATA_BASE}/services.json`).then((r) => r.json() as Promise<ServicesData>),
      fetch(`${DATA_BASE}/nbs.json`).then((r) => r.json() as Promise<NbsData>),
      fetch(`${DATA_BASE}/cnae.json`).then((r) => r.json() as Promise<CnaeData>),
    ])
      .then(([servicesData, nbsData, cnaeData]) => {
        if (cancelled) return;
        setServices(servicesData);
        setNbsList(nbsData);
        setCnaeMap(cnaeData.map ?? {});
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (tab !== "produtos" || ncm || ncmLoading) return;
    setNcmLoading(true);
    fetch(`${DATA_BASE}/ncm.json`)
      .then((r) => r.json() as Promise<NcmData>)
      .then((data) => setNcm(data))
      .catch(() => setLoadError(true))
      .finally(() => setNcmLoading(false));
  }, [tab, ncm, ncmLoading]);

  const serviceGroups = useMemo(() => {
    if (!services) return [];
    const q = query.trim();
    if (!q) {
      return groupServices(
        services.rows
          .filter((row) => EXAMPLE_LC.includes(row[0]))
          .map((row) => ({ row, score: 1 })),
      );
    }
    const plan = prepareQuery(q);
    const scored = services.rows
      .map((row) => ({
        row,
        score: scoreRow([row[0], row[2]], [row[1], row[3], row[5], row[7]].join(" "), plan),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);
    return groupServices(scored).slice(0, 20);
  }, [services, query]);

  const ncmResults = useMemo(() => {
    if (!ncm) return [];
    const q = query.trim();
    if (!q) return [];
    const plan = prepareQuery(q);
    return ncm.rows
      .map((row) => ({
        row,
        score: scoreRow([row[0]], row[1], plan),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 50);
  }, [ncm, query]);

  const unmatchedNbs = useMemo(() => {
    if (!nbsList || tab !== "servicos" || !query.trim()) return null;
    const plan = prepareQuery(query.trim());
    if (plan.groups.length === 0) return null;
    let best: NbsRow | null = null;
    let bestScore = 0;
    for (const row of nbsList.rows) {
      if (row[2]) continue;
      const score = scoreRow([row[0]], row[1], plan);
      if (score > bestScore) {
        bestScore = score;
        best = row;
      }
    }
    return best;
  }, [nbsList, tab, query]);

  const totalServiceRows = services?.rows.length ?? 0;

  return (
    <div className="min-h-screen bg-white text-[#17152b] overflow-x-clip">
      {/* NAV */}
      <header className="sticky top-0 z-50 bg-[#17152b]">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-1.5 font-display text-xl font-bold">
            <img
              src="/logo%20transparente%20letra%20braca.png"
              alt="EmitaGo"
              width={160}
              height={48}
              className="w-36 sm:w-40 h-12 object-contain"
            />
          </Link>
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar
          </Link>
        </nav>
      </header>

      {/* HERO + BUSCA */}
      <section className="bg-[#eef4ff] border-b border-[#dbe4f5] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 pt-14 pb-10 md:pt-16 md:pb-14">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-[0.3em] text-[#E85A2C] mb-4 flex items-center gap-2 font-semibold">
              <FileSearch className="w-3.5 h-3.5" /> Ferramenta gratuita
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.05]">
              Consulta de códigos fiscais
            </h1>
            <p className="mt-4 text-lg text-[#45445a] max-w-2xl">
              Ache o código certo da sua nota em segundos: NBS, item da LC 116, cIndOp e
              cClassTrib para serviços, e NCM para produtos. Tudo com dados oficiais da
              Receita Federal.
            </p>
          </div>

          {/* ABAS */}
          <div className="mt-8 flex gap-2 max-w-3xl">
            <button
              type="button"
              onClick={() => setTab("servicos")}
              className={`flex-1 min-w-0 whitespace-nowrap rounded-full px-3 md:px-5 py-3 text-sm md:text-base font-semibold transition ${
                tab === "servicos"
                  ? "bg-[#2859bd] text-white shadow-[0_10px_25px_-8px_rgba(40,89,189,0.55)]"
                  : "bg-white text-[#17152b] border border-[#dbe4f5] hover:border-[#2859bd]"
              }`}
            >
              <Wrench className="w-4 h-4 inline-block mr-1.5 md:mr-2 -mt-0.5 shrink-0" />
              Serviços (NFS-e)
            </button>
            <button
              type="button"
              onClick={() => setTab("produtos")}
              className={`flex-1 min-w-0 whitespace-nowrap rounded-full px-3 md:px-5 py-3 text-sm md:text-base font-semibold transition ${
                tab === "produtos"
                  ? "bg-[#2859bd] text-white shadow-[0_10px_25px_-8px_rgba(40,89,189,0.55)]"
                  : "bg-white text-[#17152b] border border-[#dbe4f5] hover:border-[#2859bd]"
              }`}
            >
              <Package className="w-4 h-4 inline-block mr-1.5 md:mr-2 -mt-0.5 shrink-0" />
              Produtos (NF-e)
            </button>
          </div>

          {/* CAMPO DE BUSCA */}
          <div className="mt-4 max-w-3xl">
            <div className="flex items-center gap-3 rounded-2xl bg-white border border-[#dbe4f5] px-5 py-4 shadow-[0_10px_30px_-12px_rgba(23,21,43,0.25)] focus-within:border-[#2859bd] focus-within:ring-2 focus-within:ring-[#2859bd]/20">
              <Search className="w-5 h-5 text-[#2859bd] shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={
                  tab === "servicos"
                    ? "Digite o serviço ou o código — ex: contabilidade, software, 01.01"
                    : "Digite o produto ou o NCM — ex: notebook, celular, 8471.30.12"
                }
                aria-label="Buscar código fiscal"
                className="w-full bg-transparent text-base md:text-lg outline-none placeholder:text-[#65647a]"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-[#65647a]">Buscas populares:</span>
              {POPULAR_SEARCHES.map((item) => (
                <button
                  key={item.term}
                  type="button"
                  onClick={() => {
                    setTab(item.tab);
                    setQuery(item.term);
                  }}
                  className="rounded-full bg-white border border-[#dbe4f5] px-3 py-1 text-[#2859bd] font-medium hover:border-[#2859bd] transition"
                >
                  {item.term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RESULTADOS */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        {loadError && (
          <div className="max-w-3xl rounded-2xl border border-[#E85A2C]/40 bg-[#E85A2C]/5 p-6 flex items-start gap-3">
            <TriangleAlert className="w-5 h-5 text-[#E85A2C] mt-0.5 shrink-0" />
            <p className="text-sm md:text-base text-[#45445a]">
              Não foi possível carregar as tabelas de códigos agora. Tente recarregar a
              página — e, se o problema continuar, fale com a gente no WhatsApp.
            </p>
          </div>
        )}

        {!loadError && tab === "servicos" && !services && (
          <p className="text-[#65647a]">Carregando a tabela de serviços…</p>
        )}

        {!loadError && tab === "servicos" && services && serviceGroups.length === 0 && !unmatchedNbs && (
          <div className="max-w-3xl rounded-2xl border border-[#dbe4f5] bg-[#eef4ff] p-6">
            <p className="font-semibold">Nenhum resultado para “{query}”.</p>
            <p className="mt-2 text-sm text-[#45445a]">
              Tente outra palavra do serviço (ex: “consultoria”, “transporte”) ou o
              item da LC 116 (ex: 01.01). Vale escrever como você fala no dia a dia —
              “chapeação”, “encanador”, “eletricista” também funcionam. Se o serviço
              é muito específico, o código NBS pode não ter correlação publicada no
              Anexo VIII — nesse caso, confirme com o seu contador.
            </p>
          </div>
        )}

        {!loadError && tab === "servicos" && services && serviceGroups.length > 0 && (
          <div>
            <p className="text-sm text-[#65647a] mb-6">
              {query.trim()
                ? `${serviceGroups.length} ${serviceGroups.length === 1 ? "item" : "itens"} da LC 116 encontrados`
                : "Exemplos para começar — digite acima para buscar qualquer serviço"}
              {query.trim() ? "" : ` • base com ${totalServiceRows.toLocaleString("pt-BR")} correlações oficiais`}
            </p>
            <div className="space-y-6">
              {serviceGroups.map((group) => {
                const cnae = cnaeMap[group.lc];
                const visibleRows = group.rows.slice(0, 8);
                return (
                  <article
                    key={group.lc}
                    className="rounded-2xl border border-[#dbe4f5] bg-white p-6 md:p-8 shadow-[0_10px_30px_-18px_rgba(23,21,43,0.35)]"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h2 className="font-display text-xl md:text-2xl font-bold">
                        LC 116 {group.lc}
                      </h2>
                      <span className="text-[#45445a]">{group.lcDesc}</span>
                    </div>
                    {cnae && (
                      <p className="mt-2 text-sm">
                        <span className="inline-flex items-center rounded-full bg-[#eef4ff] border border-[#dbe4f5] px-3 py-1 font-semibold text-[#2859bd]">
                          CNAE {cnae[0]}
                        </span>{" "}
                        <span className="text-[#65647a]">{cnae[1]}</span>
                      </p>
                    )}
                    <div className="mt-5 space-y-4">
                      {visibleRows.map((item) => (
                        <div
                          key={`${item.row[2]}-${item.row[4]}-${item.row[6]}`}
                          className="grid md:grid-cols-3 gap-3 rounded-xl bg-[#eef4ff] border border-[#dbe4f5] p-4"
                        >
                          <div>
                            <div className="text-[11px] font-bold uppercase tracking-wider text-[#2859bd]">
                              NBS
                            </div>
                            <div className="font-display text-lg font-bold">{item.row[2]}</div>
                            <div className="text-sm text-[#45445a]">{item.row[3]}</div>
                          </div>
                          <div>
                            <div className="text-[11px] font-bold uppercase tracking-wider text-[#2859bd]">
                              cIndOp — indicador da operação
                            </div>
                            <div className="font-display text-lg font-bold">{item.row[4]}</div>
                            <div className="text-sm text-[#45445a]">
                              IBS devido: {item.row[5].toLowerCase()}
                            </div>
                          </div>
                          <div>
                            <div className="text-[11px] font-bold uppercase tracking-wider text-[#2859bd]">
                              cClassTrib — IBS/CBS
                            </div>
                            <div className="font-display text-lg font-bold">{item.row[6]}</div>
                            <div className="text-sm text-[#45445a]">{item.row[7]}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    {group.rows.length > visibleRows.length && (
                      <p className="mt-4 text-sm text-[#65647a]">
                        E mais {group.rows.length - visibleRows.length}{" "}
                        {group.rows.length - visibleRows.length === 1 ? "combinação" : "combinações"} de
                        NBS e cClassTrib para este item — refine a busca pelo nome do serviço
                        para ver a exata.
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {!loadError && tab === "servicos" && unmatchedNbs && serviceGroups.length === 0 && (
          <div className="max-w-3xl rounded-2xl border border-[#E85A2C]/40 bg-[#E85A2C]/5 p-6 flex items-start gap-3">
            <TriangleAlert className="w-5 h-5 text-[#E85A2C] mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">
                NBS {unmatchedNbs[0]} existe, mas não tem correlação no Anexo VIII.
              </p>
              <p className="mt-2 text-sm text-[#45445a]">
                {unmatchedNbs[1]} — o código existe na NBS 2.0, mas a Receita Federal
                ainda não publicou a correlação dele com item da LC 116, cIndOp e
                cClassTrib. Confirme o enquadramento com o seu contador antes de emitir.
              </p>
            </div>
          </div>
        )}

        {!loadError && tab === "produtos" && ncmLoading && (
          <p className="text-[#65647a]">Carregando a tabela NCM…</p>
        )}

        {!loadError && tab === "produtos" && ncm && !query.trim() && (
          <div className="max-w-3xl rounded-2xl border border-[#dbe4f5] bg-[#eef4ff] p-6">
            <p className="font-semibold">Busque pelo produto ou pelo código NCM.</p>
            <p className="mt-2 text-sm text-[#45445a]">
              Exemplos: “notebook” (8471.30.12), “smartphone” (8517.13.00), “arroz”
              (1006.30.21). A tabela tem {ncm.rows.length.toLocaleString("pt-BR")} códigos
              NCM de 8 dígitos, vigentes segundo a Receita Federal.
            </p>
          </div>
        )}

        {!loadError && tab === "produtos" && ncm && query.trim() && ncmResults.length === 0 && (
          <div className="max-w-3xl rounded-2xl border border-[#dbe4f5] bg-[#eef4ff] p-6">
            <p className="font-semibold">Nenhum NCM encontrado para “{query}”.</p>
            <p className="mt-2 text-sm text-[#45445a]">
              Tente o nome do produto como você fala no dia a dia (ex: “geladeira”,
              “celular”, “notebook”) ou só os números do código (ex: 8471).
              Classificação de mercadoria pode ter detalhes — em caso de dúvida,
              confirme com o seu contador.
            </p>
          </div>
        )}

        {!loadError && tab === "produtos" && ncm && ncmResults.length > 0 && (
          <div>
            <p className="text-sm text-[#65647a] mb-6">
              {ncmResults.length} {ncmResults.length === 1 ? "código NCM encontrado" : "códigos NCM encontrados"}
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {ncmResults.map((item) => (
                <article
                  key={item.row[0]}
                  className="rounded-2xl border border-[#dbe4f5] bg-white p-5 shadow-[0_10px_30px_-18px_rgba(23,21,43,0.35)]"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#2859bd]">
                    NCM
                  </div>
                  <div className="font-display text-xl font-bold">{item.row[0]}</div>
                  <p className="mt-1 text-sm text-[#45445a]">{item.row[1]}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 max-w-3xl rounded-2xl border border-[#dbe4f5] bg-[#eef4ff] p-5 text-sm text-[#45445a]">
              O NCM não usa cIndOp nem cClassTrib — esses dois são só para serviços
              (NFS-e). Na NF-e de produto, a tributação vai no CST/CSOSN da nota.
              Classificação fiscal de mercadoria tem particularidades: em caso de dúvida,
              confirme com o seu contador.
            </p>
          </div>
        )}
      </section>

      {/* GUIA */}
      <section className="bg-[#eef4ff] border-y border-[#dbe4f5]">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-[0.3em] text-[#E85A2C] mb-3 flex items-center gap-2 font-semibold">
              <BookOpen className="w-3.5 h-3.5" /> Guia rápido
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              NBS, LC 116, NCM, CNAE e código do município: qual é qual?
            </h2>
            <p className="mt-4 text-[#45445a]">
              São cinco códigos diferentes e cada um tem um papel na nota. Confundir um
              com o outro é o que mais gera nota rejeitada — e retrabalho.
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
              <h3 className="font-display text-lg font-bold">
                NBS <span className="text-[#2859bd]">— 9 dígitos</span>
              </h3>
              <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
                Nomenclatura Brasileira de Serviços. É o código do serviço na NFS-e de
                padrão nacional — o mais detalhado de todos. Ex.: 1.1502.10.00
                (desenvolvimento de aplicativos não personalizados).
              </p>
            </div>
            <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
              <h3 className="font-display text-lg font-bold">
                Item da LC 116 <span className="text-[#2859bd]">— 4 dígitos</span>
              </h3>
              <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
                O item da lista de serviços da Lei Complementar 116/2003. É o código
                genérico do serviço e continua obrigatório junto com a NBS durante a
                transição — os dois convivem até 2032. Ex.: 01.01.
              </p>
            </div>
            <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
              <h3 className="font-display text-lg font-bold">
                NCM <span className="text-[#2859bd]">— 8 dígitos</span>
              </h3>
              <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
                Nomenclatura Comum do Mercosul. Classifica mercadorias e vai na NF-e —
                nunca na NFS-e. Quem vende produto usa NCM; quem presta serviço usa
                NBS. Ex.: 8471.30.12 (notebook).
              </p>
            </div>
            <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
              <h3 className="font-display text-lg font-bold">
                CNAE <span className="text-[#2859bd]">— atividade da empresa</span>
              </h3>
              <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
                Classificação Nacional de Atividades Econômicas. Diz qual é a atividade
                da empresa no CNPJ e ajuda a encontrar o serviço certo — mas não é o
                código que vai na nota. Ex.: 6201-5/01 (desenvolvimento de programas).
              </p>
            </div>
            <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6 md:col-span-2">
              <h3 className="font-display text-lg font-bold">
                Código tributário do município <span className="text-[#2859bd]">— varia por prefeitura</span>
              </h3>
              <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
                Cada prefeitura tinha o seu próprio código de serviço — por isso o mesmo
                serviço podia ter códigos diferentes em cada cidade. A NFS-e nacional e
                a NBS estão unificando isso: o código passa a ser o mesmo no país
                inteiro. Enquanto a sua cidade não migrar, confirme o código municipal
                com a prefeitura ou com o seu contador.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#dbe4f5] bg-white p-6">
            <h3 className="font-display text-lg font-bold">cIndOp e cClassTrib, em uma frase cada</h3>
            <ul className="mt-4 space-y-3 text-sm md:text-base text-[#45445a]">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#2859bd] mt-1 shrink-0" />
                <span>
                  <strong className="text-[#17152b]">cIndOp</strong> — indicador da
                  operação: diz em qual município o IBS é devido. Na maioria dos
                  serviços, é o município do tomador. Ex.: 100301.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#2859bd] mt-1 shrink-0" />
                <span>
                  <strong className="text-[#17152b]">cClassTrib</strong> — classificação
                  tributária: diz como o IBS e a CBS são tributados na operação
                  (tributação integral, redução, isenção e outros). Ex.: 000001
                  (tributação integral) e 200052 (profissões intelectuais, redução
                  de 30%).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#2859bd] mt-1 shrink-0" />
                <span>
                  Combinação errada gera rejeição: NBS inválido para o item da LC 116
                  é a <strong className="text-[#17152b]">rejeição 345</strong>, e
                  cClassTrib fora da correlação oficial é a{" "}
                  <strong className="text-[#17152b]">rejeição 660</strong>.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* IBS, CBS E OS CÓDIGOS DA NOTA */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-[#E85A2C] mb-3 flex items-center gap-2 font-semibold">
            <BookOpen className="w-3.5 h-3.5" /> Reforma tributária
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            IBS, CBS e os códigos da sua nota
          </h2>
          <p className="mt-4 text-[#45445a]">
            Com a reforma tributária, a nota de serviço passou a carregar os novos
            impostos — e os códigos que você informa na nota é que dizem como eles
            são calculados. Entenda cada um antes de emitir.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
            <h3 className="font-display text-lg font-bold">O que é IBS?</h3>
            <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
              O IBS (Imposto sobre Bens e Serviços) é o imposto criado pela reforma
              tributária para substituir o ISS dos municípios e o ICMS dos estados.
              Ele é devido no destino — onde o bem ou o serviço é consumido. Por
              isso, na NFS-e, o cIndOp indica em qual município o IBS é devido.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
            <h3 className="font-display text-lg font-bold">O que é CBS?</h3>
            <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
              A CBS (Contribuição sobre Bens e Serviços) é o tributo federal da
              reforma, que substitui o PIS, a Cofins e o IPI. Junto com o IBS, ela
              forma o chamado IVA dual. A cobrança começou em fase de testes em 2026
              e avança a partir de 2027.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
            <h3 className="font-display text-lg font-bold">
              Como o IBS e a CBS aparecem na NFS-e
            </h3>
            <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
              Os dois aparecem no grupo de tributos da nota. O cIndOp diz para qual
              município vai o IBS, e o cClassTrib diz como a operação é tributada:
              tributação integral, redução, isenção ou outro tratamento. A combinação
              certa de NBS, cIndOp e cClassTrib vem da correlação oficial do Anexo
              VIII — é ela que esta ferramenta consulta.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
            <h3 className="font-display text-lg font-bold">
              O que é NCM e como encontrar o NCM de um produto
            </h3>
            <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
              O NCM (Nomenclatura Comum do Mercosul) é o código de 8 dígitos que
              classifica mercadorias e vai na NF-e. Para encontrar o NCM de um
              produto, busque pelo nome como você fala no dia a dia — “notebook”,
              “geladeira”, “celular” — ou pelos primeiros dígitos do código. Confira
              o material e o uso do produto, porque itens parecidos podem ter NCM
              diferentes.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
            <h3 className="font-display text-lg font-bold">
              O que é NBS e quando ele é obrigatório
            </h3>
            <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
              O NBS (Nomenclatura Brasileira de Serviços) é o código de 9 dígitos
              que identifica o serviço na NFS-e de padrão nacional. Quem emite NFS-e
              pelo padrão nacional precisa informar o NBS correspondente ao serviço.
              O item da LC 116 continua obrigatório junto com ele durante a
              transição, até 2032.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
            <h3 className="font-display text-lg font-bold">O que é cIndOp?</h3>
            <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
              O cIndOp (indicador da operação) tem 6 dígitos e indica o local de
              incidência do IBS — em qual município o imposto é devido. Na maioria
              dos serviços, é o município do tomador. Ex.: 100301.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
            <h3 className="font-display text-lg font-bold">O que é cClassTrib?</h3>
            <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
              O cClassTrib (código de classificação tributária) tem 6 dígitos e diz
              como o IBS e a CBS são tributados naquela operação: tributação
              integral (000001), redução de 30% para profissões intelectuais
              (200052), isenção, imunidade e outros tratamentos previstos em lei.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
            <h3 className="font-display text-lg font-bold">
              NBS × NCM: qual é a diferença?
            </h3>
            <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
              O NBS é para serviços e vai na NFS-e; o NCM é para mercadorias e vai
              na NF-e. Um não substitui o outro: usar NCM numa nota de serviço — ou
              NBS numa nota de produto — rejeita a nota. Na dúvida, busque aqui pelo
              que você vende ou pelo serviço que presta.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6 md:col-span-2">
            <h3 className="font-display text-lg font-bold">
              Como saber o código certo antes de emitir
            </h3>
            <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
              Busque pelo serviço ou produto nesta página, confira a descrição
              completa do código encontrado e veja o cIndOp e o cClassTrib
              correspondentes. Depois, confirme o enquadramento com o seu contador
              antes de emitir — principalmente se a operação tiver redução, isenção
              ou tomador no exterior. Código certo na primeira vez evita nota
              rejeitada e retrabalho.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-[#E85A2C] mb-3 font-semibold">
            Perguntas frequentes
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Dúvidas sobre os códigos, respondidas.
          </h2>
          <div className="mt-8 space-y-4">
            {FAQ.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl border border-[#dbe4f5] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(23,21,43,0.35)]"
              >
                <h3 className="font-display text-lg font-bold">{item.question}</h3>
                <p className="mt-2 text-sm text-[#45445a] leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FONTES */}
      <section className="max-w-7xl mx-auto px-6 pb-14">
        <div className="max-w-3xl rounded-2xl border border-[#dbe4f5] bg-[#eef4ff] p-6 text-sm text-[#45445a] leading-relaxed">
          <h2 className="font-display text-lg font-bold text-[#17152b]">Fontes e aviso</h2>
          <p className="mt-2">
            Serviços: Anexo VIII da NFS-e Nacional v1.02.00 (26/10/2026), correlação
            oficial entre item da LC 116, NBS, cIndOp e cClassTrib, publicada pela
            Receita Federal. NBS: versão 2.0 (Portaria Conjunta RFB/SCS nº 2.000/2018).
            NCM: tabela vigente do Classif (Receita Federal), Resolução Gecex nº
            926/2026. CNAE: IBGE/CONCLA.
          </p>
          <p className="mt-2">
            A Receita Federal trata o Anexo VIII como um trabalho em evolução: a tabela
            pode mudar a cada nova versão e ainda não gera validação no emissor
            nacional. Use esta consulta como ponto de partida e confirme o
            enquadramento do seu serviço com o seu contador antes de emitir.
          </p>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="rounded-2xl bg-[#17152b] p-8 md:p-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            Achou o código? Agora emita a nota no EmitaGo.
          </h2>
          <p className="mt-4 text-[#c3c9d8] max-w-xl mx-auto">
            NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT num só lugar, a partir de R$ 60/CNPJ
            por mês, sem fidelidade e sem taxa de implantação.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#E85A2C] px-8 py-4 text-base font-semibold text-white hover:scale-[1.02] transition"
            >
              Falar no WhatsApp <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              to="/planos"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-medium text-white hover:bg-white/10 transition"
            >
              Ver planos
            </Link>
            <Link
              to="/solucoes/$slug"
              params={{ slug: "nfse" }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-medium text-white hover:bg-white/10 transition"
            >
              Emitir NFS-e
            </Link>
          </div>
          <p className="mt-4 text-sm text-[#c3c9d8] flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4 text-[#E85A2C]" /> Atendimento humano, das
            07h às 00h
          </p>
        </div>
      </section>
    </div>
  );
}

