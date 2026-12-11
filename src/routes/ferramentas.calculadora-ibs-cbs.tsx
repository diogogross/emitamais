import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Calculator,
  CalendarClock,
  Check,
  Copy,
  FileSearch,
  Landmark,
  Mail,
  MessageCircle,
  Percent,
  Phone,
  Printer,
  TriangleAlert,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Calculadora IBS/CBS — ferramenta gratuita
//
// Simulação da reforma tributária: o usuário informa o valor da operação e
// as alíquotas de IBS e CBS. Em 2026 valem as alíquotas-teste (0,1% IBS +
// 0,9% CBS); as alíquotas de referência definitivas ainda serão fixadas, por
// isso os campos são editáveis e o resultado é rotulado como simulação.
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20simulei%20o%20IBS%20e%20a%20CBS%20no%20site%20e%20quero%20conhecer%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/calculadora-ibs-cbs";
const PAGE_TITLE = "Calculadora IBS e CBS: simule a reforma tributária | EmitaGo";
const PAGE_DESCRIPTION =
  "Calcule quanto de IBS e CBS vai incidir na sua venda com a reforma tributária. Simule as alíquotas-teste de 2026 ou a estimativa de referência e veja o preço final com imposto por fora e por dentro.";

const FAQ = [
  {
    question: "Quando o IBS e a CBS começam a valer?",
    answer:
      "A transição começa em 2026, com alíquotas-teste de 0,1% de IBS e 0,9% de CBS destacadas na nota, sem recolhimento efetivo para quem cumprir as obrigações acessórias. A CBS passa a ser cobrada de verdade em 2027 e o IBS entra de forma gradual a partir de 2029, substituindo ICMS e ISS até 2033.",
  },
  {
    question: "Quanto vai ser a alíquota do IBS e da CBS?",
    answer:
      "As alíquotas de referência definitivas ainda serão fixadas por resolução do Senado, com base na arrecadação atual. As estimativas de mercado giram em torno de 26,5% no total (cerca de 17,7% de IBS e 8,8% de CBS), mas isso é estimativa, não lei. Na calculadora você pode trocar os percentuais e simular o cenário da sua empresa.",
  },
  {
    question: "Qual a diferença entre IBS e CBS?",
    answer:
      "A CBS é o imposto federal que substitui PIS, Cofins e IPI. O IBS é o imposto de estados e municípios que substitui ICMS e ISS. Os dois têm a mesma base de cálculo e são cobrados no destino, ou seja, onde o produto ou serviço é consumido.",
  },
  {
    question: "Quem está no Simples Nacional também paga IBS e CBS?",
    answer:
      "Sim, mas de forma simplificada: a empresa do Simples poderá recolher IBS e CBS dentro do DAS, pela alíquota do Simples, ou optar pelo regime regular para gerar crédito cheio aos clientes. A escolha depende do perfil de quem compra de você — confirme com seu contador antes de decidir.",
  },
  {
    question: "Como funciona o crédito de IBS e CBS?",
    answer:
      "O imposto é não cumulativo: o IBS e a CBS pagos nas suas compras viram crédito para abater do imposto das suas vendas. Na prática, a empresa recolhe só sobre o valor que agregou. Por isso, guardar as notas de compra e emitir tudo certo passa a valer ainda mais.",
  },
  {
    question: "O preço vai subir com a reforma?",
    answer:
      "Depende do setor. Como o imposto passa a ser calculado por fora (destacado do preço) e o crédito fica mais amplo, produtos com muita etapa na cadeia tendem a ficar mais baratos, enquanto serviços, que hoje pagam ISS menor, podem ficar mais caros. Use a calculadora para simular o seu caso e confirme com seu contador.",
  },
];

export const Route = createFileRoute("/ferramentas/calculadora-ibs-cbs")({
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
      {
        property: "og:image",
        content: "https://www.emitago.com.br/images/ferramentas/calculadora-ibs-cbs.webp",
      },
      { property: "og:image:alt", content: "Contador calculando impostos na mesa do escritório" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      {
        name: "twitter:image",
        content: "https://www.emitago.com.br/images/ferramentas/calculadora-ibs-cbs.webp",
      },
      {
        name: "twitter:image:alt",
        content: "Contador calculando impostos na mesa do escritório",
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
              about: {
                "@type": "Thing",
                name: "Simulação do IBS e da CBS da reforma tributária sobre o valor da operação",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Calculadora IBS e CBS", item: PAGE_URL },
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
  component: CalculadoraIbsCbsPage,
});

function parseNumero(value: string): number | null {
  const limpo = value.trim().replace(/\./g, "").replace(",", ".");
  if (!limpo) return null;
  const numero = Number(limpo);
  return Number.isNaN(numero) ? null : numero;
}

function moeda(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function percentual(valor: number) {
  return `${valor.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 })}%`;
}

type Cenario = "teste2026" | "referencia" | "personalizado";

function CalculadoraIbsCbsPage() {
  const [valorTexto, setValorTexto] = useState("1.000,00");
  const [ibsTexto, setIbsTexto] = useState("17,7");
  const [cbsTexto, setCbsTexto] = useState("8,8");
  const [cenario, setCenario] = useState<Cenario>("referencia");
  const [copiado, setCopiado] = useState(false);

  function aplicarCenario(novo: Cenario) {
    setCenario(novo);
    if (novo === "teste2026") {
      setIbsTexto("0,1");
      setCbsTexto("0,9");
    }
    if (novo === "referencia") {
      setIbsTexto("17,7");
      setCbsTexto("8,8");
    }
  }

  const resultado = useMemo(() => {
    const valor = parseNumero(valorTexto);
    const ibs = parseNumero(ibsTexto);
    const cbs = parseNumero(cbsTexto);
    if (valor === null || valor <= 0 || ibs === null || cbs === null || ibs < 0 || cbs < 0) {
      return null;
    }
    const aliquotaTotal = ibs + cbs;
    // Imposto por fora: o valor informado é a base, o imposto soma no preço.
    const ibsFora = (valor * ibs) / 100;
    const cbsFora = (valor * cbs) / 100;
    const totalFora = ibsFora + cbsFora;
    const precoFinalFora = valor + totalFora;
    // Imposto por dentro: o valor informado já é o preço final ao cliente.
    const baseDentro = aliquotaTotal > 0 ? valor / (1 + aliquotaTotal / 100) : valor;
    const ibsDentro = (baseDentro * ibs) / 100;
    const cbsDentro = (baseDentro * cbs) / 100;
    const totalDentro = ibsDentro + cbsDentro;
    return {
      valor,
      ibs,
      cbs,
      aliquotaTotal,
      ibsFora,
      cbsFora,
      totalFora,
      precoFinalFora,
      baseDentro,
      ibsDentro,
      cbsDentro,
      totalDentro,
    };
  }, [valorTexto, ibsTexto, cbsTexto]);

  const resumo = resultado
    ? `Simulação IBS/CBS: operação de ${moeda(resultado.valor)} com IBS ${percentual(resultado.ibs)} e CBS ${percentual(resultado.cbs)} = ${moeda(resultado.totalFora)} de imposto, preço final ${moeda(resultado.precoFinalFora)} (imposto por fora).`
    : "";

  const inputClass =
    "w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-emerald-400/60 focus:outline-none";

  const cenarios: { id: Cenario; titulo: string; texto: string }[] = [
    {
      id: "teste2026",
      titulo: "Teste 2026",
      texto: "0,1% IBS + 0,9% CBS, as alíquotas-teste do primeiro ano da transição.",
    },
    {
      id: "referencia",
      titulo: "Estimativa de referência",
      texto: "17,7% IBS + 8,8% CBS, a estimativa de mercado para as alíquotas definitivas.",
    },
    {
      id: "personalizado",
      titulo: "Personalizado",
      texto: "Digite as alíquotas do seu setor, com redução ou regime específico.",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-20 pt-28 sm:px-6">
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          .print-area, .print-area * { visibility: visible !important; }
          .print-area {
            position: absolute !important; top: 0; left: 0; width: 100%;
            background: #fff !important; border: none !important;
          }
          .print-area * { color: #111 !important; border-color: #ddd !important; }
          .no-print { display: none !important; }
        }
      `}</style>

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Ferramenta gratuita
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Calculadora IBS e CBS da reforma tributária
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Quanto de <strong className="text-foreground">IBS e CBS</strong> vai incidir na sua venda?
            Informe o valor da operação, escolha o cenário de alíquotas e veja o imposto e o preço
            final — por fora, como manda a reforma, e por dentro, para comparar com o preço de hoje.
          </p>
        </div>
        <img
          src="/images/ferramentas/calculadora-ibs-cbs.webp"
          alt="Contador trabalhando com notebook, calculadora e planilhas no escritório"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
          loading="eager"
        />
      </div>

      <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <div className="grid gap-3 sm:grid-cols-3">
          {cenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => aplicarCenario(item.id)}
              className={`rounded-2xl border px-4 py-4 text-left transition ${
                cenario === item.id
                  ? "border-emerald-400/60 bg-emerald-400/[0.08]"
                  : "border-white/10 bg-white/[0.02] hover:border-white/25"
              }`}
            >
              <span className="block text-sm font-semibold text-foreground">{item.titulo}</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{item.texto}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="text-sm font-medium text-foreground" htmlFor="ibs-valor">
              Valor da operação (R$)
            </label>
            <input
              id="ibs-valor"
              inputMode="decimal"
              autoComplete="off"
              placeholder="Ex.: 1.000,00"
              value={valorTexto}
              onChange={(e) => setValorTexto(e.target.value)}
              className={`mt-2 ${inputClass}`}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground" htmlFor="ibs-aliquota">
              Alíquota IBS (%)
            </label>
            <input
              id="ibs-aliquota"
              inputMode="decimal"
              autoComplete="off"
              placeholder="Ex.: 17,7"
              value={ibsTexto}
              onChange={(e) => {
                setIbsTexto(e.target.value);
                setCenario("personalizado");
              }}
              className={`mt-2 ${inputClass}`}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground" htmlFor="cbs-aliquota">
              Alíquota CBS (%)
            </label>
            <input
              id="cbs-aliquota"
              inputMode="decimal"
              autoComplete="off"
              placeholder="Ex.: 8,8"
              value={cbsTexto}
              onChange={(e) => {
                setCbsTexto(e.target.value);
                setCenario("personalizado");
              }}
              className={`mt-2 ${inputClass}`}
            />
          </div>
        </div>

        {resultado ? (
          <div className="print-area mt-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                  Imposto por fora (regra da reforma)
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Base de cálculo: <strong className="text-foreground">{moeda(resultado.valor)}</strong>
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  <li className="flex justify-between gap-3">
                    <span className="text-muted-foreground">IBS ({percentual(resultado.ibs)})</span>
                    <strong className="text-foreground">{moeda(resultado.ibsFora)}</strong>
                  </li>
                  <li className="flex justify-between gap-3">
                    <span className="text-muted-foreground">CBS ({percentual(resultado.cbs)})</span>
                    <strong className="text-foreground">{moeda(resultado.cbsFora)}</strong>
                  </li>
                  <li className="flex justify-between gap-3 border-t border-white/10 pt-2">
                    <span className="text-muted-foreground">
                      Total de imposto ({percentual(resultado.aliquotaTotal)})
                    </span>
                    <strong className="text-foreground">{moeda(resultado.totalFora)}</strong>
                  </li>
                </ul>
                <p className="mt-4 text-sm text-muted-foreground">
                  Preço final ao cliente:{" "}
                  <span className="text-xl font-bold text-foreground">
                    {moeda(resultado.precoFinalFora)}
                  </span>
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Se o preço final continuar {moeda(resultado.valor)} (por dentro)
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Valor líquido da operação:{" "}
                  <strong className="text-foreground">{moeda(resultado.baseDentro)}</strong>
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  <li className="flex justify-between gap-3">
                    <span className="text-muted-foreground">IBS embutido</span>
                    <strong className="text-foreground">{moeda(resultado.ibsDentro)}</strong>
                  </li>
                  <li className="flex justify-between gap-3">
                    <span className="text-muted-foreground">CBS embutida</span>
                    <strong className="text-foreground">{moeda(resultado.cbsDentro)}</strong>
                  </li>
                  <li className="flex justify-between gap-3 border-t border-white/10 pt-2">
                    <span className="text-muted-foreground">Total embutido no preço</span>
                    <strong className="text-foreground">{moeda(resultado.totalDentro)}</strong>
                  </li>
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  Útil para comparar com o preço de hoje, em que ICMS e ISS vêm embutidos. Na reforma, o
                  imposto sai do preço e aparece destacado na nota.
                </p>
              </div>
            </div>

            <p className="mt-5 flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
              <TriangleAlert className="mt-0.5 w-4 h-4 shrink-0" />
              Simulação: as alíquotas de referência definitivas do IBS e da CBS ainda serão fixadas por
              lei e resolução do Senado, e há reduções para setores específicos. Confirme o enquadramento
              da sua empresa com seu contador antes de precificar.
            </p>

            <div className="no-print mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(resumo);
                    setCopiado(true);
                    setTimeout(() => setCopiado(false), 2000);
                  } catch {
                    setCopiado(false);
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/5"
              >
                {copiado ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copiado ? "Copiado" : "Copiar resumo"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/5"
              >
                <Printer className="w-4 h-4" />
                Imprimir / salvar PDF
              </button>
            </div>
          </div>
        ) : (
          <p className="mt-6 text-sm text-muted-foreground">
            Informe um valor de operação válido e as alíquotas para ver a simulação.
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-[#17152b] p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-white">
            <strong>Sua nota já sai com IBS e CBS destacados?</strong> O EmitaGo acompanha a reforma e
            emite NF-e, NFC-e e NFS-e por <strong>R$ 60 por CNPJ/mês</strong>, sem fidelidade.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
          >
            <MessageCircle className="w-4 h-4" />
            Testar o EmitaGo
          </a>
        </div>
      </section>

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: CalendarClock,
            titulo: "2026 é ano de teste",
            texto:
              "IBS de 0,1% e CBS de 0,9% destacados na nota para adaptar sistemas. Quem emite certo desde já não corre atrás depois.",
          },
          {
            icon: Landmark,
            titulo: "Dois impostos, uma base",
            texto:
              "CBS substitui PIS, Cofins e IPI. IBS substitui ICMS e ISS. Mesma base, cobrança no destino e crédito amplo nas compras.",
          },
          {
            icon: Percent,
            titulo: "Imposto por fora",
            texto:
              "O imposto sai de dentro do preço e passa a ser somado por fora, destacado na nota. Precificar certo vira vantagem competitiva.",
          },
        ].map((item) => (
          <div key={item.titulo} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <item.icon className="w-6 h-6 text-emerald-400" />
            <h2 className="mt-3 text-base font-semibold text-foreground">{item.titulo}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.texto}</p>
          </div>
        ))}
      </section>

      <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Calculator className="w-6 h-6 text-emerald-400" />
          Como usar a calculadora no seu preço
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Comece pelo cenário de estimativa de referência para ter uma ideia do tamanho do imposto quando
          a reforma estiver valendo por completo. Depois troque as alíquotas pelas do seu setor — saúde,
          educação, transporte e outros segmentos têm redução prevista — e compare o preço final por
          fora com o preço que você cobra hoje.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Lembre que o valor recolhido não é só o imposto da venda: o IBS e a CBS pagos nas suas compras
          viram crédito. A simulação mostra o imposto bruto da operação; o líquido depende das suas
          entradas. Para fechar a conta da sua empresa, fale com seu contador — e para emitir a nota já
          no padrão novo, conte com o EmitaGo.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">Perguntas frequentes sobre IBS e CBS</h2>
        <div className="mt-5 space-y-3">
          {FAQ.map((item) => (
            <details key={item.question} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
              <summary className="cursor-pointer text-sm font-semibold text-foreground">
                {item.question}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
          <FileSearch className="w-5 h-5 text-emerald-400" />
          Outras ferramentas gratuitas do EmitaGo
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/ferramentas/consulta-cnpj"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Consulta de CNPJ e inscrição estadual <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/ferramentas/consulta-codigos"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Consulta de códigos fiscais <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/ferramentas/recibo-ordem-servico"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Recibo e ordem de serviço <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/planos"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Planos do emissor <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="w-4 h-4" /> Suporte humano das 7h à meia-noite
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mail className="w-4 h-4" /> contato@emitago.com.br
          </span>
        </p>
      </section>
    </main>
  );
}
