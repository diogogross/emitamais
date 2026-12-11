import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CalendarRange,
  Check,
  Copy,
  Gauge,
  Mail,
  MessageCircle,
  Phone,
  PiggyBank,
  Printer,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Calculadora do teto do MEI — ferramenta gratuita
//
// Fatos:
// - Teto de faturamento do MEI: R$ 81 mil/ano em 2026; a LC 238/2026 eleva
//   para R$ 110 mil em 2027 e R$ 140 mil em 2028.
// - Tolerância de 20% acima do teto: desenquadra só no ano seguinte. Acima
//   de 20%, o desenquadramento é retroativo ao mês do excesso.
// - No ano de abertura, o limite é proporcional: teto ÷ 12 × meses de
//   atividade no ano.
// - Nanoempreendedor: faturamento abaixo de R$ 55 mil/ano em 2027.
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20calculei%20o%20teto%20do%20MEI%20no%20site%20e%20quero%20emitir%20minhas%20notas%20com%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/teto-mei";
const PAGE_TITLE = "Teto do MEI 2027 é R$ 110 mil: calculadora | EmitaGo";
const PAGE_DESCRIPTION =
  "Calcule grátis quanto falta para o teto do MEI: R$ 81 mil em 2026, R$ 110 mil em 2027 e R$ 140 mil em 2028. Veja a projeção do ano, o risco de desenquadramento e quanto pode faturar por mês.";

const FAQ = [
  {
    question: "Qual é o limite de faturamento do MEI em 2027?",
    answer:
      "Em 2027 o teto do MEI sobe para R$ 110 mil por ano, pela LC 238/2026. Em 2026 o limite ainda é de R$ 81 mil, e em 2028 passa para R$ 140 mil. Na calculadora acima você escolhe o ano e vê quanto ainda pode faturar.",
  },
  {
    question: "O que acontece se o MEI passar do teto?",
    answer:
      "Se passar até 20% acima do teto, o MEI desenquadra só a partir de janeiro do ano seguinte e passa a ser microempresa no Simples Nacional. Se passar mais de 20%, o desenquadramento é retroativo ao mês em que o limite foi estourado, com cobrança dos impostos como microempresa desde então — é o cenário mais caro.",
  },
  {
    question: "Abri o MEI no meio do ano. O teto é o mesmo?",
    answer:
      "Não: no ano de abertura o limite é proporcional. Divide-se o teto anual por 12 e multiplica-se pelos meses de atividade. Quem abre em julho de 2027, por exemplo, tem teto de R$ 110.000 ÷ 12 × 6 = R$ 55.000 naquele ano. Informe os meses de atividade na calculadora para ver o seu limite real.",
  },
  {
    question: "O que entra no faturamento do MEI?",
    answer:
      "Tudo o que a empresa vende ou presta de serviço no ano, com ou sem nota fiscal: vendas no cartão, Pix, dinheiro e serviços. Não entram empréstimos, venda de bens pessoais nem rendimentos de outra fonte. Controlar pelas notas emitidas é o jeito mais seguro de não estourar o teto sem perceber.",
  },
  {
    question: "O DAS do MEI muda com o novo teto?",
    answer:
      "O valor mensal do DAS continua sendo calculado sobre o salário mínimo, com os acréscimos de ICMS e/ou ISS conforme a atividade — o aumento do teto não muda a guia por si só. O que muda é o espaço para faturar: em 2027 dá para vender até R$ 110 mil no ano pagando o mesmo DAS mensal.",
  },
  {
    question: "O que é o nanoempreendedor?",
    answer:
      "É a categoria criada para quem fatura abaixo de R$ 55 mil por ano em 2027, metade do novo teto do MEI. A ideia é uma formalização ainda mais simples para quem está começando. Se o seu faturamento está nessa faixa, vale acompanhar a regulamentação e confirmar o enquadramento com um contador.",
  },
];

export const Route = createFileRoute("/ferramentas/teto-mei")({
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
        content: "https://www.emitago.com.br/images/ferramentas/teto-mei.webp",
      },
      { property: "og:image:alt", content: "Microempreendedora sorrindo atrás do balcão da sua loja" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      {
        name: "twitter:image",
        content: "https://www.emitago.com.br/images/ferramentas/teto-mei.webp",
      },
      {
        name: "twitter:image:alt",
        content: "Microempreendedora sorrindo atrás do balcão da sua loja",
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
                name: "Limite de faturamento do MEI em 2026, 2027 e 2028 e risco de desenquadramento",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Calculadora do teto do MEI", item: PAGE_URL },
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
  component: TetoMeiPage,
});

function parseNumero(value: string): number {
  const limpo = value.replace(/[^\d.,]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
  const n = Number(limpo);
  return Number.isFinite(n) ? n : 0;
}

function formatarBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

const TETOS: Record<string, number> = {
  "2026": 81000,
  "2027": 110000,
  "2028": 140000,
};

const MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

function TetoMeiPage() {
  const [ano, setAno] = useState("2027");
  const [acumulado, setAcumulado] = useState("45.000");
  const [mesAtual, setMesAtual] = useState(6);
  const [mesesAtividade, setMesesAtividade] = useState(12);
  const [mediaMensal, setMediaMensal] = useState("");
  const [copiado, setCopiado] = useState(false);

  const resultado = useMemo(() => {
    const tetoAnual = TETOS[ano];
    const teto = (tetoAnual / 12) * mesesAtividade;
    const fat = parseNumero(acumulado);
    const mesesDecorridos = Math.min(mesAtual, mesesAtividade);
    const mesesRestantes = Math.max(0, mesesAtividade - mesesDecorridos);
    const media = mediaMensal.trim()
      ? parseNumero(mediaMensal)
      : mesesDecorridos > 0
        ? fat / mesesDecorridos
        : 0;
    const projecao = fat + media * mesesRestantes;
    const falta = teto - fat;
    const podePorMes = mesesRestantes > 0 ? Math.max(0, falta) / mesesRestantes : 0;
    const percentual = teto > 0 ? (fat / teto) * 100 : 0;
    const percentualProjecao = teto > 0 ? (projecao / teto) * 100 : 0;

    let risco: { nivel: "ok" | "atencao" | "alto" | "estourado"; texto: string };
    if (fat > teto * 1.2) {
      risco = {
        nivel: "estourado",
        texto:
          "Você já passou mais de 20% do teto: o desenquadramento tende a ser retroativo ao mês do excesso. Fale com um contador o quanto antes.",
      };
    } else if (fat > teto) {
      risco = {
        nivel: "alto",
        texto:
          "Você já passou do teto, mas dentro da tolerância de 20%: o desenquadramento vale a partir de janeiro do ano seguinte. Planeje a virada para microempresa.",
      };
    } else if (projecao > teto * 1.2) {
      risco = {
        nivel: "alto",
        texto:
          "No ritmo atual, a projeção passa mais de 20% do teto — risco de desenquadramento retroativo. Vale frear, antecipar a migração ou rever preços.",
      };
    } else if (projecao > teto) {
      risco = {
        nivel: "atencao",
        texto:
          "No ritmo atual você fecha o ano acima do teto, mas dentro dos 20% de tolerância: desenquadra no ano seguinte, sem retroativo.",
      };
    } else {
      risco = {
        nivel: "ok",
        texto: "No ritmo atual você fecha o ano dentro do teto do MEI. Continue acompanhando mês a mês.",
      };
    }

    return { tetoAnual, teto, fat, media, mesesRestantes, projecao, falta, podePorMes, percentual, percentualProjecao, risco };
  }, [ano, acumulado, mesAtual, mesesAtividade, mediaMensal]);

  const resumo = `Teto do MEI ${ano}: ${formatarBRL(resultado.teto)}${mesesAtividade < 12 ? " (proporcional)" : ""}. Já faturei ${formatarBRL(resultado.fat)} (${resultado.percentual.toFixed(0)}% do teto), faltam ${formatarBRL(Math.max(0, resultado.falta))} e a projeção do ano é ${formatarBRL(resultado.projecao)}. Calculado grátis no EmitaGo.`;

  const inputClass =
    "w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-emerald-400/60 focus:outline-none";
  const labelClass = "block text-xs font-semibold uppercase tracking-wide text-muted-foreground";

  const corRisco =
    resultado.risco.nivel === "ok"
      ? "border-emerald-400/25 bg-emerald-400/[0.06]"
      : resultado.risco.nivel === "atencao"
        ? "border-amber-400/30 bg-amber-400/[0.07]"
        : "border-red-400/30 bg-red-400/[0.07]";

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
            Ferramenta gratuita · MEI
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Limite do MEI 2027: quanto falta para o teto de R$ 110 mil?
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            O teto do MEI é de <strong className="text-foreground">R$ 81 mil em 2026</strong>, sobe para{" "}
            <strong className="text-foreground">R$ 110 mil em 2027</strong> e{" "}
            <strong className="text-foreground">R$ 140 mil em 2028</strong> (LC 238/2026). Informe quanto
            já faturou e veja quanto ainda pode vender, a projeção do ano e o risco de desenquadramento.
          </p>
        </div>
        <img
          src="/images/ferramentas/teto-mei.webp"
          alt="Microempreendedora sorrindo atrás do balcão da sua pequena loja, com caderno de anotações"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
          loading="eager"
        />
      </div>

      <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
          <Gauge className="w-5 h-5 text-emerald-400" />
          Calculadora do teto do MEI
        </h2>

        <div className="no-print mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <span className={labelClass}>Ano de referência</span>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {Object.keys(TETOS).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAno(a)}
                  className={`rounded-2xl border px-3 py-3 text-sm font-semibold transition ${
                    ano === a
                      ? "border-emerald-400/60 bg-emerald-400/10 text-foreground"
                      : "border-white/15 text-muted-foreground hover:bg-white/5"
                  }`}
                >
                  {a}
                  <span className="block text-xs font-medium opacity-80">
                    teto {formatarBRL(TETOS[a])}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="acumulado">
              Quanto você já faturou neste ano (R$)
            </label>
            <input
              id="acumulado"
              inputMode="decimal"
              value={acumulado}
              onChange={(e) => setAcumulado(e.target.value)}
              placeholder="Ex.: 45.000"
              className={`${inputClass} mt-2`}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="mes-atual">
              Estamos em qual mês?
            </label>
            <select
              id="mes-atual"
              value={mesAtual}
              onChange={(e) => setMesAtual(Number(e.target.value))}
              className={`${inputClass} mt-2`}
            >
              {MESES.map((mes, i) => (
                <option key={mes} value={i + 1} className="bg-[#17152b]">
                  {mes}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="meses-atividade">
              Meses de atividade do MEI neste ano
            </label>
            <select
              id="meses-atividade"
              value={mesesAtividade}
              onChange={(e) => setMesesAtividade(Number(e.target.value))}
              className={`${inputClass} mt-2`}
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m} className="bg-[#17152b]">
                  {m} {m === 1 ? "mês" : "meses"}
                  {m < 12 ? " (abriu no meio do ano)" : " (ano inteiro)"}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-muted-foreground">
              No ano de abertura o teto é proporcional aos meses de atividade.
            </p>
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="media-mensal">
              Faturamento médio esperado por mês daqui pra frente (R$)
            </label>
            <input
              id="media-mensal"
              inputMode="decimal"
              value={mediaMensal}
              onChange={(e) => setMediaMensal(e.target.value)}
              placeholder="Opcional — se deixar vazio, usamos sua média até agora"
              className={`${inputClass} mt-2`}
            />
          </div>
        </div>

        <div className={`print-area mt-7 rounded-2xl border px-5 py-5 ${corRisco}`}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Seu teto em {ano}
                {mesesAtividade < 12 ? " (proporcional)" : ""}
              </p>
              <p className="mt-1 text-4xl font-bold tracking-tight text-foreground">
                {formatarBRL(resultado.teto)}
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              Já faturou{" "}
              <strong className="text-foreground">{formatarBRL(resultado.fat)}</strong> (
              {resultado.percentual.toFixed(0)}% do teto)
            </p>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full rounded-full ${
                resultado.percentual > 120
                  ? "bg-red-400"
                  : resultado.percentual > 100
                    ? "bg-amber-400"
                    : "bg-emerald-400"
              }`}
              style={{ width: `${Math.min(100, resultado.percentual)}%` }}
            />
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Ainda pode faturar</p>
              <p className="mt-0.5 text-lg font-bold text-foreground">
                {resultado.falta > 0 ? formatarBRL(resultado.falta) : "Nada — teto atingido"}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Projeção de fechamento do ano
              </p>
              <p className="mt-0.5 text-lg font-bold text-foreground">
                {formatarBRL(resultado.projecao)}
                <span className="ml-1 text-sm font-medium text-muted-foreground">
                  ({resultado.percentualProjecao.toFixed(0)}% do teto)
                </span>
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Pode faturar por mês até dezembro
              </p>
              <p className="mt-0.5 text-lg font-bold text-foreground">
                {resultado.mesesRestantes > 0
                  ? formatarBRL(resultado.podePorMes)
                  : "—"}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{resultado.risco.texto}</p>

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
          Estimativa com base nos tetos da LC 238/2026 e na tolerância de 20%. O faturamento que conta é
          o bruto do ano, com ou sem nota. Em caso de desenquadramento, confirme os prazos e valores com
          seu contador.
        </p>
      </section>

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: TrendingUp,
            titulo: "Teto sobe em 2027 e 2028",
            texto:
              "R$ 81 mil em 2026, R$ 110 mil em 2027 e R$ 140 mil em 2028. Mais espaço para crescer sem sair do MEI.",
          },
          {
            icon: CalendarRange,
            titulo: "Tolerância de 20%",
            texto:
              "Passou do teto em até 20%? Desenquadra só no ano seguinte. Acima disso, o desenquadramento é retroativo.",
          },
          {
            icon: PiggyBank,
            titulo: "Nanoempreendedor",
            texto:
              "Quem fatura abaixo de R$ 55 mil por ano em 2027 entra na faixa do nanoempreendedor, ainda mais simples.",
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
        <h2 className="text-2xl font-bold text-foreground">Perguntas frequentes sobre o limite do MEI</h2>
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
            to="/ferramentas/recibo-ordem-servico"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Recibo e ordem de serviço <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/para-mei"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            EmitaGo para MEI <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-[#17152b] p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-white">
            <strong>Controlar o teto fica fácil emitindo tudo num lugar só.</strong> No EmitaGo o MEI
            emite NFS-e e NF-e pelo celular por <strong>R$ 60 por CNPJ/mês</strong>, sem fidelidade e com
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
