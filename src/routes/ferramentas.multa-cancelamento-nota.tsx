import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CalendarClock,
  Check,
  Copy,
  FileWarning,
  Mail,
  MessageCircle,
  Percent,
  Phone,
  Printer,
  Scale,
  TriangleAlert,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Simulador da multa por cancelar nota fiscal em 2027 — ferramenta gratuita
//
// Fatos (LC 214/2025, art. 341-G, XVII, incluído pela LC 227/2026):
// - Cancelar após o fato gerador (mercadoria circulou / serviço prestado):
//   multa de 66% do tributo de referência (alínea "a").
// - Cancelar após o prazo legal: multa de 33% do tributo de referência
//   (alínea "b"). Os percentuais não se acumulam e incidem sobre o tributo
//   de referência, não sobre o valor total da nota.
// - Reincidência em 3 anos: multa aumentada em 50%.
// - Em 2026 vale regra de transição: notificado, o contribuinte tem 60 dias
//   para corrigir e extinguir a penalidade (art. 348, §§ 3º e 4º).
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20simulei%20a%20multa%20de%20cancelamento%20de%20nota%20no%20site%20e%20quero%20conhecer%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/multa-cancelamento-nota";
const PAGE_TITLE = "Cancelar nota em 2027: multa de 66% — simule antes | EmitaGo";
const PAGE_DESCRIPTION =
  "Cancelou depois que a mercadoria circulou ou o serviço foi prestado? Em 2027 a multa é de 66% do tributo de referência (33% após o prazo). Simule grátis e confira o prazo da sua NF-e, NFC-e, CT-e ou NFS-e antes de cancelar.";

const FAQ = [
  {
    question: "Qual é a multa por cancelar nota fiscal em 2027?",
    answer:
      "Depende do momento do cancelamento. Se a mercadoria já circulou ou o serviço já foi prestado (fato gerador ocorrido), a multa é de 66% do tributo de referência. Se o cancelamento for feito depois do prazo legal, a multa é de 33% do tributo de referência. É o que prevê o art. 341-G, XVII, da LC 214/2025, incluído pela LC 227/2026. Os dois percentuais não se acumulam.",
  },
  {
    question: "A multa de 66% é sobre o valor total da nota?",
    answer:
      "Não. Os 66% e os 33% incidem sobre o tributo de referência da operação, não sobre o valor total da nota nem sobre o imposto destacado. Por isso, numa nota de R$ 10.000 com tributo de referência de R$ 2.600, a multa máxima seria de R$ 1.716 — e não de R$ 6.600. Use o simulador acima para estimar o seu caso.",
  },
  {
    question: "Qual é o prazo para cancelar uma NF-e sem multa?",
    answer:
      "A NF-e pode ser cancelada em até 24 horas da autorização, desde que a mercadoria não tenha circulado. A NFC-e tem prazo de 30 minutos e o CT-e, de 168 horas (7 dias). Na NFS-e o prazo varia conforme o município e o emissor. Cancelar dentro do prazo e antes do fato gerador não gera a multa nova.",
  },
  {
    question: "E se eu cancelar errado mais de uma vez?",
    answer:
      "A reincidência dentro de 3 anos aumenta a multa em 50%. Ou seja: os 66% viram 99% do tributo de referência e os 33% viram 49,5%. Marque a opção de reincidência no simulador para ver o valor.",
  },
  {
    question: "A multa já vale em 2026?",
    answer:
      "Em 2026 vale a regra de transição do art. 348 da LC 214/2025: se for notificado, o contribuinte tem 60 dias para corrigir a irregularidade e extinguir a penalidade. Essa proteção acaba em 2027, quando as multas de 33% e 66% passam a valer integralmente. É o ano para ajustar o processo de emissão e conferência.",
  },
  {
    question: "Errei a nota e o prazo passou. O que fazer em vez de cancelar?",
    answer:
      "Na maioria dos casos, o caminho é a nota de devolução, a nota complementar ou a carta de correção (para erros que não mudam valor, imposto ou destinatário) — não o cancelamento fora do prazo. O procedimento certo depende do tipo de erro e do documento; confirme com seu contador antes de agir.",
  },
];

export const Route = createFileRoute("/ferramentas/multa-cancelamento-nota")({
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
        content: "https://www.emitago.com.br/images/ferramentas/multa-cancelamento-nota.webp",
      },
      { property: "og:image:alt", content: "Dono de loja conferindo uma nota fiscal com calculadora" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      {
        name: "twitter:image",
        content: "https://www.emitago.com.br/images/ferramentas/multa-cancelamento-nota.webp",
      },
      {
        name: "twitter:image:alt",
        content: "Dono de loja conferindo uma nota fiscal com calculadora",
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
                name: "Multa por cancelar nota fiscal em 2027: 66% e 33% do tributo de referência",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Multa por cancelar nota fiscal", item: PAGE_URL },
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
  component: MultaCancelamentoPage,
});

function parseNumero(value: string): number {
  const limpo = value.replace(/[^\d.,]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
  const n = Number(limpo);
  return Number.isFinite(n) ? n : 0;
}

function formatarBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const PRAZOS = [
  { documento: "NF-e (modelo 55)", prazo: "24 horas", detalhe: "Desde que a mercadoria não tenha circulado." },
  { documento: "NFC-e (modelo 65)", prazo: "30 minutos", detalhe: "Prazo curto: conferiu errado no caixa, corrige na hora." },
  { documento: "CT-e (modelo 57)", prazo: "168 horas (7 dias)", detalhe: "Desde que a prestação do transporte não tenha começado." },
  { documento: "NFS-e (serviço)", prazo: "Varia por município", detalhe: "Cada prefeitura/emissor tem sua regra; confira antes de emitir." },
];

function MultaCancelamentoPage() {
  const [valorNota, setValorNota] = useState("10.000");
  const [aliquota, setAliquota] = useState("26,5");
  const [tributoDireto, setTributoDireto] = useState("");
  const [cenario, setCenario] = useState<"fato" | "prazo">("fato");
  const [reincidencia, setReincidencia] = useState(false);
  const [copiado, setCopiado] = useState(false);

  const resultado = useMemo(() => {
    const nota = parseNumero(valorNota);
    const aliq = parseNumero(aliquota);
    const tributo = tributoDireto.trim() ? parseNumero(tributoDireto) : (nota * aliq) / 100;
    const percentualBase = cenario === "fato" ? 66 : 33;
    const percentual = reincidencia ? percentualBase * 1.5 : percentualBase;
    const multa = (tributo * percentual) / 100;
    return { nota, tributo, percentualBase, percentual, multa };
  }, [valorNota, aliquota, tributoDireto, cenario, reincidencia]);

  const resumo = `Multa estimada por cancelar nota em 2027: ${formatarBRL(resultado.multa)} (${resultado.percentual.toLocaleString("pt-BR")}% do tributo de referência de ${formatarBRL(resultado.tributo)}${reincidencia ? ", já com o aumento de 50% por reincidência" : ""}). Simulação gratuita do EmitaGo.`;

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
            Ferramenta gratuita · Reforma tributária
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Multa por cancelar nota fiscal em 2027: simule quanto custaria
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            A partir de 2027, cancelar documento fiscal fora da regra vira multa pesada:{" "}
            <strong className="text-foreground">66% do tributo de referência</strong> se a mercadoria já
            circulou ou o serviço já foi prestado, e{" "}
            <strong className="text-foreground">33%</strong> se passar do prazo legal. Informe os valores
            da sua nota e veja a estimativa na hora.
          </p>
        </div>
        <img
          src="/images/ferramentas/multa-cancelamento-nota.webp"
          alt="Dono de pequena loja conferindo uma nota fiscal impressa ao lado de uma calculadora"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
          loading="eager"
        />
      </div>

      <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
          <Percent className="w-5 h-5 text-emerald-400" />
          Simulador da multa de cancelamento
        </h2>

        <div className="no-print mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="valor-nota">
              Valor total da nota (R$)
            </label>
            <input
              id="valor-nota"
              inputMode="decimal"
              value={valorNota}
              onChange={(e) => setValorNota(e.target.value)}
              placeholder="Ex.: 10.000"
              className={`${inputClass} mt-2`}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="aliquota">
              Alíquota do tributo de referência (%)
            </label>
            <input
              id="aliquota"
              inputMode="decimal"
              value={aliquota}
              onChange={(e) => setAliquota(e.target.value)}
              placeholder="Ex.: 26,5"
              className={`${inputClass} mt-2`}
            />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Estimativa do IBS + CBS da operação. Ajuste conforme o seu caso.
            </p>
          </div>
          <div>
            <label className={labelClass} htmlFor="tributo-direto">
              Ou informe o tributo de referência direto (R$)
            </label>
            <input
              id="tributo-direto"
              inputMode="decimal"
              value={tributoDireto}
              onChange={(e) => setTributoDireto(e.target.value)}
              placeholder="Opcional — substitui o cálculo acima"
              className={`${inputClass} mt-2`}
            />
          </div>
          <div>
            <span className={labelClass}>O que aconteceu?</span>
            <div className="mt-2 grid gap-2">
              <button
                type="button"
                onClick={() => setCenario("fato")}
                className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                  cenario === "fato"
                    ? "border-red-400/50 bg-red-400/10 text-foreground"
                    : "border-white/15 text-muted-foreground hover:bg-white/5"
                }`}
              >
                <strong className="block">Mercadoria circulou / serviço prestado</strong>
                Cancelar depois do fato gerador — multa de 66%
              </button>
              <button
                type="button"
                onClick={() => setCenario("prazo")}
                className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                  cenario === "prazo"
                    ? "border-amber-400/50 bg-amber-400/10 text-foreground"
                    : "border-white/15 text-muted-foreground hover:bg-white/5"
                }`}
              >
                <strong className="block">Só passou do prazo de cancelamento</strong>
                Sem circulação/prestação — multa de 33%
              </button>
            </div>
          </div>
        </div>

        <label className="no-print mt-5 flex cursor-pointer items-center gap-3 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={reincidencia}
            onChange={(e) => setReincidencia(e.target.checked)}
            className="h-4 w-4 accent-emerald-500"
          />
          Já fui multado por isso nos últimos 3 anos (reincidência: multa +50%)
        </label>

        <div className="print-area mt-7 rounded-2xl border border-red-400/25 bg-red-400/[0.06] px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-red-300">
            Multa estimada em 2027
          </p>
          <p className="mt-1 text-4xl font-bold tracking-tight text-foreground">
            {formatarBRL(resultado.multa)}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {resultado.percentual.toLocaleString("pt-BR")}% sobre o tributo de referência de{" "}
            {formatarBRL(resultado.tributo)}
            {resultado.nota > 0 ? ` (nota de ${formatarBRL(resultado.nota)})` : ""}. A multa não é
            sobre o valor total da nota — é sobre o tributo de referência, e os percentuais de 33% e
            66% não se acumulam.
          </p>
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
          Simulação com base no art. 341-G, XVII, da LC 214/2025 (incluído pela LC 227/2026). O tributo
          de referência exato depende da operação e da regulamentação. Confirme o seu caso com seu
          contador.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <CalendarClock className="w-6 h-6 text-emerald-400" />
          Prazo para cancelar cada documento sem multa
        </h2>
        <div className="mt-5 overflow-x-auto rounded-3xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Documento</th>
                <th className="px-5 py-3 font-medium">Prazo de cancelamento</th>
                <th className="px-5 py-3 font-medium">Observação</th>
              </tr>
            </thead>
            <tbody>
              {PRAZOS.map((item) => (
                <tr key={item.documento} className="border-b border-white/5 last:border-0">
                  <td className="px-5 py-3.5 font-medium text-foreground">{item.documento}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-emerald-300">
                    {item.prazo}
                  </td>
                  <td className="px-5 py-3.5 text-muted-foreground">{item.detalhe}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: FileWarning,
            titulo: "66% depois do fato gerador",
            texto:
              "Mercadoria saiu ou serviço foi prestado e você cancelou a nota? Em 2027 a multa é de 66% do tributo de referência.",
          },
          {
            icon: CalendarClock,
            titulo: "33% depois do prazo",
            texto:
              "Perdeu o prazo de cancelamento do documento? A multa cai para 33% do tributo de referência — ainda assim, pesa.",
          },
          {
            icon: Scale,
            titulo: "2026 é o ano de ajustar",
            texto:
              "Na transição, quem é notificado tem 60 dias para corrigir sem penalidade. Em 2027 essa proteção acaba.",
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
          Perguntas frequentes sobre a multa de cancelamento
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
            to="/planos"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Planos do emissor <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-[#17152b] p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-white">
            <strong>Emitir certo da primeira vez sai mais barato.</strong> No EmitaGo você emite NF-e,
            NFC-e, NFS-e, CT-e e MDF-e por <strong>R$ 60 por CNPJ/mês</strong> (R$ 40 acima de 5 CNPJs),
            sem fidelidade e com suporte humano das 7h à meia-noite.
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
