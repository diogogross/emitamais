import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Calculator,
  Check,
  Copy,
  Layers,
  Mail,
  MessageCircle,
  Percent,
  Phone,
  Printer,
  Table2,
  TriangleAlert,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Calculadora da alíquota efetiva do Simples Nacional — ferramenta gratuita
//
// Tabelas oficiais dos Anexos I a V da LC 123/2006 (redação da LC 155/2016).
// Alíquota efetiva = (RBT12 × alíquota nominal − parcela a deduzir) ÷ RBT12
// (art. 18, § 1º-A). DAS do mês ≈ faturamento do mês × alíquota efetiva.
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20calculei%20minha%20al%C3%ADquota%20do%20Simples%20Nacional%20no%20site%20e%20quero%20conhecer%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/aliquota-simples-nacional";
const PAGE_TITLE = "Alíquota efetiva do Simples Nacional: calculadora | EmitaGo";
const PAGE_DESCRIPTION =
  "Calcule grátis a alíquota efetiva e o DAS do Simples Nacional pelos Anexos I a V: informe o RBT12 e o faturamento do mês e veja a faixa, a alíquota nominal e a parcela a deduzir.";

const FAQ = [
  {
    question: "O que é o RBT12?",
    answer:
      "RBT12 é a receita bruta acumulada nos últimos 12 meses anteriores ao mês de apuração. É esse valor que define em qual faixa da tabela a empresa está e, portanto, qual alíquota nominal e parcela a deduzir entram no cálculo. Empresa com menos de 12 meses usa a receita proporcionalizada.",
  },
  {
    question: "Qual a diferença entre alíquota nominal e alíquota efetiva?",
    answer:
      "A alíquota nominal é a da tabela, por faixa de faturamento. A efetiva é a que realmente incide sobre o faturamento do mês, calculada pela fórmula (RBT12 × alíquota nominal − parcela a deduzir) ÷ RBT12. Por causa da parcela a deduzir, a alíquota efetiva é sempre menor que a nominal, exceto na primeira faixa.",
  },
  {
    question: "Como sei em qual anexo a minha empresa está?",
    answer:
      "Depende da atividade: Anexo I é comércio, Anexo II é indústria, Anexo III reúne vários serviços, Anexo IV é para serviços específicos como construção, vigilância, limpeza e advocacia (com INSS patronal pago à parte) e Anexo V é para serviços intelectuais e de tecnologia. O CNAE da empresa define o anexo — confirme com seu contador.",
  },
  {
    question: "O que é o Fator R e como ele muda o anexo?",
    answer:
      "Para várias atividades de serviço, o anexo depende do Fator R: a relação entre a folha de pagamento (incluindo pró-labore) dos últimos 12 meses e a receita bruta do mesmo período. Se o Fator R for igual ou maior que 28%, a empresa tributa pelo Anexo III, de alíquotas menores; abaixo de 28%, vai para o Anexo V. Por isso o anexo de serviços pode mudar de um ano para outro.",
  },
  {
    question: "O que é o sublimite de R$ 3,6 milhões?",
    answer:
      "É o teto para recolher ICMS e ISS dentro do DAS. Acima de R$ 3,6 milhões de receita em 12 meses, a empresa continua no Simples Nacional para os tributos federais, mas passa a recolher ICMS e/ou ISS por fora, pelas regras do estado e do município. O limite geral do Simples é de R$ 4,8 milhões.",
  },
  {
    question: "O DAS calculado aqui é o valor final da guia?",
    answer:
      "É uma estimativa: faturamento do mês × alíquota efetiva. O DAS oficial pode variar com receitas segregadas (como substituição tributária e monofásicos), retenções e o Fator R do mês. Use a calculadora para planejar e confira o valor fechado no PGDAS-D com seu contador.",
  },
];

export const Route = createFileRoute("/ferramentas/aliquota-simples-nacional")({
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
        content: "https://www.emitago.com.br/images/ferramentas/aliquota-simples-nacional.webp",
      },
      { property: "og:image:alt", content: "Mãos conferindo números em uma calculadora sobre a mesa" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      {
        name: "twitter:image",
        content: "https://www.emitago.com.br/images/ferramentas/aliquota-simples-nacional.webp",
      },
      {
        name: "twitter:image:alt",
        content: "Mãos conferindo números em uma calculadora sobre a mesa",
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
                name: "Alíquota efetiva e DAS do Simples Nacional pelos Anexos I a V da LC 123/2006",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Alíquota do Simples Nacional", item: PAGE_URL },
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
  component: AliquotaSimplesPage,
});

function parseNumero(value: string): number {
  const limpo = value.replace(/[^\d.,]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
  const n = Number(limpo);
  return Number.isFinite(n) ? n : 0;
}

function formatarBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarPct(value: number): string {
  return `${value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}

type Faixa = { ate: number; aliquota: number; deducao: number };

const LIMITES = [180000, 360000, 720000, 1800000, 3600000, 4800000];

const ANEXOS: Record<string, { nome: string; descricao: string; faixas: Faixa[] }> = {
  I: {
    nome: "Anexo I — Comércio",
    descricao: "Lojas e revenda de mercadorias.",
    faixas: [
      { ate: 180000, aliquota: 4.0, deducao: 0 },
      { ate: 360000, aliquota: 7.3, deducao: 5940 },
      { ate: 720000, aliquota: 9.5, deducao: 13860 },
      { ate: 1800000, aliquota: 10.7, deducao: 22500 },
      { ate: 3600000, aliquota: 14.3, deducao: 87300 },
      { ate: 4800000, aliquota: 19.0, deducao: 378000 },
    ],
  },
  II: {
    nome: "Anexo II — Indústria",
    descricao: "Fabricação e industrialização de produtos.",
    faixas: [
      { ate: 180000, aliquota: 4.5, deducao: 0 },
      { ate: 360000, aliquota: 7.8, deducao: 5940 },
      { ate: 720000, aliquota: 10.0, deducao: 13860 },
      { ate: 1800000, aliquota: 11.2, deducao: 22500 },
      { ate: 3600000, aliquota: 14.7, deducao: 85500 },
      { ate: 4800000, aliquota: 30.0, deducao: 720000 },
    ],
  },
  III: {
    nome: "Anexo III — Serviços",
    descricao: "Serviços em geral e atividades com Fator R igual ou maior que 28%.",
    faixas: [
      { ate: 180000, aliquota: 6.0, deducao: 0 },
      { ate: 360000, aliquota: 11.2, deducao: 9360 },
      { ate: 720000, aliquota: 13.5, deducao: 17640 },
      { ate: 1800000, aliquota: 16.0, deducao: 35640 },
      { ate: 3600000, aliquota: 21.0, deducao: 125640 },
      { ate: 4800000, aliquota: 33.0, deducao: 648000 },
    ],
  },
  IV: {
    nome: "Anexo IV — Serviços específicos",
    descricao: "Construção, vigilância, limpeza, advocacia. INSS patronal pago à parte do DAS.",
    faixas: [
      { ate: 180000, aliquota: 4.5, deducao: 0 },
      { ate: 360000, aliquota: 9.0, deducao: 8100 },
      { ate: 720000, aliquota: 10.2, deducao: 12420 },
      { ate: 1800000, aliquota: 14.0, deducao: 39780 },
      { ate: 3600000, aliquota: 22.0, deducao: 183780 },
      { ate: 4800000, aliquota: 33.0, deducao: 828000 },
    ],
  },
  V: {
    nome: "Anexo V — Serviços intelectuais",
    descricao: "Tecnologia, engenharia, consultoria e afins com Fator R abaixo de 28%.",
    faixas: [
      { ate: 180000, aliquota: 15.5, deducao: 0 },
      { ate: 360000, aliquota: 18.0, deducao: 4500 },
      { ate: 720000, aliquota: 19.5, deducao: 9900 },
      { ate: 1800000, aliquota: 20.5, deducao: 17100 },
      { ate: 3600000, aliquota: 23.0, deducao: 62100 },
      { ate: 4800000, aliquota: 30.5, deducao: 540000 },
    ],
  },
};

function AliquotaSimplesPage() {
  const [anexo, setAnexo] = useState("III");
  const [rbt12Input, setRbt12Input] = useState("300.000");
  const [mesInput, setMesInput] = useState("25.000");
  const [copiado, setCopiado] = useState(false);

  const resultado = useMemo(() => {
    const rbt12 = parseNumero(rbt12Input);
    const faturamentoMes = parseNumero(mesInput);
    const tabela = ANEXOS[anexo];
    const indice = tabela.faixas.findIndex((f) => rbt12 <= f.ate);
    const faixa = indice === -1 ? tabela.faixas[5] : tabela.faixas[indice];
    const numeroFaixa = indice === -1 ? 6 : indice + 1;
    const efetiva =
      rbt12 > 0 ? Math.max(0, ((rbt12 * faixa.aliquota) / 100 - faixa.deducao) / rbt12) * 100 : faixa.aliquota;
    const das = (faturamentoMes * efetiva) / 100;
    return { rbt12, faturamentoMes, tabela, faixa, numeroFaixa, efetiva, das, acimaDoLimite: rbt12 > 4800000 };
  }, [anexo, rbt12Input, mesInput]);

  const resumo = `Simples Nacional ${resultado.tabela.nome}: RBT12 de ${formatarBRL(resultado.rbt12)}, ${resultado.numeroFaixa}ª faixa, alíquota nominal de ${formatarPct(resultado.faixa.aliquota)}, alíquota efetiva de ${formatarPct(resultado.efetiva)} e DAS estimado de ${formatarBRL(resultado.das)} sobre ${formatarBRL(resultado.faturamentoMes)} no mês. Calculado grátis no EmitaGo.`;

  const inputClass =
    "w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-emerald-400/60 focus:outline-none";
  const labelClass = "block text-xs font-semibold uppercase tracking-wide text-muted-foreground";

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
            Ferramenta gratuita · Simples Nacional
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Alíquota efetiva do Simples Nacional: calcule seu DAS
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Escolha o anexo da sua atividade, informe o faturamento dos últimos 12 meses (RBT12) e o do
            mês. A calculadora mostra a faixa, a alíquota nominal, a parcela a deduzir, a{" "}
            <strong className="text-foreground">alíquota efetiva</strong> e o{" "}
            <strong className="text-foreground">DAS estimado</strong> — com as tabelas oficiais dos
            Anexos I a V da LC 123/2006.
          </p>
        </div>
        <img
          src="/images/ferramentas/aliquota-simples-nacional.webp"
          alt="Mãos conferindo números em uma calculadora sobre mesa de trabalho com planilhas"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
          loading="eager"
        />
      </div>

      <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
          <Calculator className="w-5 h-5 text-emerald-400" />
          Calculadora do DAS do Simples Nacional
        </h2>

        <div className="no-print mt-6">
          <span className={labelClass}>Anexo da sua atividade</span>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(ANEXOS).map(([chave, item]) => (
              <button
                key={chave}
                type="button"
                onClick={() => setAnexo(chave)}
                className={`rounded-2xl border px-4 py-3 text-left transition ${
                  anexo === chave
                    ? "border-emerald-400/60 bg-emerald-400/10"
                    : "border-white/15 hover:bg-white/5"
                }`}
              >
                <span className="block text-sm font-semibold text-foreground">{item.nome}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                  {item.descricao}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="no-print mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="rbt12">
              Receita bruta dos últimos 12 meses — RBT12 (R$)
            </label>
            <input
              id="rbt12"
              inputMode="decimal"
              value={rbt12Input}
              onChange={(e) => setRbt12Input(e.target.value)}
              placeholder="Ex.: 300.000"
              className={`${inputClass} mt-2`}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="faturamento-mes">
              Faturamento deste mês (R$)
            </label>
            <input
              id="faturamento-mes"
              inputMode="decimal"
              value={mesInput}
              onChange={(e) => setMesInput(e.target.value)}
              placeholder="Ex.: 25.000"
              className={`${inputClass} mt-2`}
            />
          </div>
        </div>

        <div className="print-area mt-7 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] px-5 py-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                Alíquota efetiva
              </p>
              <p className="mt-1 text-4xl font-bold tracking-tight text-foreground">
                {formatarPct(resultado.efetiva)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                DAS estimado do mês
              </p>
              <p className="mt-1 text-4xl font-bold tracking-tight text-foreground">
                {formatarBRL(resultado.das)}
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 border-t border-white/10 pt-4 sm:grid-cols-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Anexo</p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">{resultado.tabela.nome}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Faixa</p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">
                {resultado.numeroFaixa}ª faixa
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Alíquota nominal</p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">
                {formatarPct(resultado.faixa.aliquota)}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Parcela a deduzir</p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">
                {formatarBRL(resultado.faixa.deducao)}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Conta feita: ({formatarBRL(resultado.rbt12)} × {formatarPct(resultado.faixa.aliquota)} −{" "}
            {formatarBRL(resultado.faixa.deducao)}) ÷ {formatarBRL(resultado.rbt12)} ={" "}
            {formatarPct(resultado.efetiva)} sobre o faturamento do mês.
          </p>

          {resultado.acimaDoLimite ? (
            <p className="mt-3 flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
              <TriangleAlert className="mt-0.5 w-4 h-4 shrink-0" />
              RBT12 acima de R$ 4,8 milhões: a empresa ultrapassa o limite do Simples Nacional e deve
              ser excluída do regime. Fale com seu contador.
            </p>
          ) : null}

          <div className="no-print mt-4 flex flex-wrap gap-3">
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
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
            >
              {copiado ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copiado ? "Copiado" : "Copiar resultado"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
            >
              <Printer className="w-4 h-4" />
              Imprimir / salvar PDF
            </button>
          </div>
        </div>

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <TriangleAlert className="mt-0.5 w-4 h-4 shrink-0 text-amber-300" />
          Estimativa pelas tabelas da LC 123/2006. O DAS oficial pode variar com Fator R, receitas
          segregadas e retenções. A reforma tributária também muda a composição do DAS a partir de 2027.
          Confirme com seu contador.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Table2 className="w-6 h-6 text-emerald-400" />
          Tabela do {resultado.tabela.nome}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {resultado.tabela.descricao} Troque o anexo na calculadora para ver as outras tabelas.
        </p>
        <div className="mt-5 overflow-x-auto rounded-3xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Faixa</th>
                <th className="px-5 py-3 font-medium">Receita bruta em 12 meses</th>
                <th className="px-5 py-3 font-medium">Alíquota nominal</th>
                <th className="px-5 py-3 font-medium">Parcela a deduzir</th>
              </tr>
            </thead>
            <tbody>
              {resultado.tabela.faixas.map((faixa, i) => (
                <tr
                  key={faixa.ate}
                  className={`border-b border-white/5 last:border-0 ${
                    resultado.numeroFaixa === i + 1 ? "bg-emerald-400/[0.07]" : ""
                  }`}
                >
                  <td className="px-5 py-3.5 font-medium text-foreground">
                    {i + 1}ª{resultado.numeroFaixa === i + 1 ? " — você está aqui" : ""}
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground">
                    {i === 0
                      ? `Até ${formatarBRL(faixa.ate)}`
                      : `De ${formatarBRL(LIMITES[i - 1] + 0.01)} a ${formatarBRL(faixa.ate)}`}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-emerald-300">
                    {formatarPct(faixa.aliquota)}
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground">{formatarBRL(faixa.deducao)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Percent,
            titulo: "Efetiva é menor que a nominal",
            texto:
              "A parcela a deduzir derruba a alíquota real. Quem olha só a tabela superestima o imposto do mês.",
          },
          {
            icon: Layers,
            titulo: "Fator R troca o anexo",
            texto:
              "Serviço com folha de 28% ou mais da receita tributa pelo Anexo III; abaixo disso, pelo Anexo V, bem mais caro.",
          },
          {
            icon: TriangleAlert,
            titulo: "Sublimite de R$ 3,6 milhões",
            texto:
              "Acima dele, ICMS e ISS saem do DAS e são recolhidos por fora. O limite geral do Simples é R$ 4,8 milhões.",
          },
        ].map((item) => (
          <div key={item.titulo} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <item.icon className="w-6 h-6 text-emerald-400" />
            <h2 className="mt-3 text-base font-semibold text-foreground">{item.titulo}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.texto}</p>
          </div>
        ))}
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">
          Perguntas frequentes sobre a alíquota do Simples Nacional
        </h2>
        <div className="mt-5 space-y-3">
          {FAQ.map((item) => (
            <details
              key={item.question}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
            >
              <summary className="cursor-pointer text-sm font-semibold text-foreground">
                {item.question}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-foreground">Outras ferramentas gratuitas do EmitaGo</h2>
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
            to="/para-contadores"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            EmitaGo para contadores <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-[#17152b] p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-white">
            <strong>Imposto calculado, nota emitida.</strong> No EmitaGo sua empresa emite NF-e, NFC-e e
            NFS-e por <strong>R$ 60 por CNPJ/mês</strong> (R$ 40 acima de 5 CNPJs), sem fidelidade e com
            suporte humano das 7h à meia-noite.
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
