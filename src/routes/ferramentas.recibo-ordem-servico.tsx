import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  FileText,
  MessageCircle,
  Printer,
  Receipt,
  TriangleAlert,
  Wrench,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Gerador de recibo e ordem de serviço — ferramenta gratuita
//
// Tudo client-side: nada é enviado para servidor, nada é salvo. O usuário
// preenche, vê a prévia ao vivo e baixa/imprime o PDF com window.print.
// O documento impresso usa a logo real da EmitaGo (arquivo em public/,
// branca + verde) sobre faixa escura #17152b — nunca logo branca sobre
// fundo branco e nunca logo recriada como texto.
// O recibo traz o valor por extenso em português, gerado em JS.
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20usei%20o%20gerador%20de%20recibo%20no%20site%20e%20quero%20testar%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/recibo-ordem-servico";
const PAGE_TITLE = "Gerador de recibo e ordem de serviço grátis | EmitaGo";
const PAGE_DESCRIPTION =
  "Gerador de recibo online e ordem de serviço grátis: crie seu recibo em PDF com valor por extenso ou um modelo de ordem de serviço completo, em segundos. Baixe e imprima quando quiser.";

const DISCLAIMER =
  "Este documento é um comprovante e não é um documento fiscal. Ele não substitui a nota fiscal (NF-e, NFC-e ou NFS-e).";

const FAQ = [
  {
    question: "O recibo substitui a nota fiscal?",
    answer:
      "Não. O recibo é um comprovante de que um valor foi pago — ele prova o pagamento, mas não é um documento fiscal e não recolhe imposto. Quem é obrigado a emitir nota fiscal (por exemplo, ao prestar serviço para uma empresa) precisa emitir a NF-e, a NFC-e ou a NFS-e. O recibo serve para os casos em que a nota não é obrigatória, como um pagamento entre pessoas físicas ou um sinal.",
  },
  {
    question: "O que precisa ter num recibo válido?",
    answer:
      "Um bom recibo tem: o valor em números e por extenso, o nome de quem recebeu e de quem pagou (com CPF ou CNPJ), a descrição do serviço ou produto, a cidade, a data e a assinatura de quem recebeu. Esta ferramenta já monta o recibo com todos esses campos — é só preencher, conferir e imprimir.",
  },
  {
    question: "O que é uma ordem de serviço?",
    answer:
      "A ordem de serviço (OS) é o documento que formaliza um serviço contratado antes ou durante a execução: ela registra o cliente, o que será feito, o valor da mão de obra, o valor dos materiais ou peças, o prazo de entrega e a garantia. É muito usada por técnicos, oficinas, assistências e prestadores de serviço em geral.",
  },
  {
    question: "MEI pode emitir recibo?",
    answer:
      "Sim. O MEI pode emitir recibo para comprovar um recebimento, principalmente quando vende ou presta serviço para pessoa física e a nota fiscal não é exigida. Mas atenção: quando o cliente é uma empresa, ela geralmente exige a nota fiscal — nesse caso, o MEI emite a NFS-e (ou a NF-e, conforme o caso) no EmitaGo.",
  },
  {
    question: "O gerador de recibo e ordem de serviço é gratuito?",
    answer:
      "Sim, é grátis e sem limite de uso. Você preenche, vê a prévia na hora e baixa o PDF. Nada é salvo no site e não pedimos cadastro. Se o seu cliente pedir nota fiscal, você pode emitir a NFS-e ou a NF-e no EmitaGo a partir de R$ 60/CNPJ por mês, sem fidelidade.",
  },
  {
    question: "Quando o cliente pedir nota fiscal, o que eu faço?",
    answer:
      "Aí o recibo não basta: é preciso emitir a nota fiscal. No EmitaGo você emite NF-e, NFC-e e NFS-e em segundos, pelo computador ou pelo celular, a partir de R$ 60/CNPJ por mês, sem fidelidade e sem taxa de implantação. O atendimento é humano, das 07h às 00h.",
  },
];

// --- Valor por extenso (pt-BR) ---------------------------------------------

const UNIDADES = [
  "", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove",
  "dez", "onze", "doze", "treze", "quatorze", "quinze", "dezesseis",
  "dezessete", "dezoito", "dezenove",
];
const DEZENAS = [
  "", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta",
  "setenta", "oitenta", "noventa",
];
const CENTENAS = [
  "", "cento", "duzentos", "trezentos", "quatrocentos", "quinhentos",
  "seiscentos", "setecentos", "oitocentos", "novecentos",
];

function centenaPorExtenso(n: number): string {
  if (n === 0) return "";
  if (n === 100) return "cem";
  const partes: string[] = [];
  const c = Math.floor(n / 100);
  const resto = n % 100;
  if (c) partes.push(CENTENAS[c]);
  if (resto) {
    if (resto < 20) {
      partes.push(UNIDADES[resto]);
    } else {
      const d = DEZENAS[Math.floor(resto / 10)];
      const u = resto % 10;
      partes.push(u ? `${d} e ${UNIDADES[u]}` : d);
    }
  }
  return partes.join(" e ");
}

function valorPorExtenso(valor: number): string {
  if (!Number.isFinite(valor) || valor < 0) return "";
  const inteiro = Math.floor(valor);
  const centavos = Math.round((valor - inteiro) * 100);
  const grupos: { valor: number; singular: string; plural: string }[] = [
    { valor: 1_000_000_000, singular: "bilhão", plural: "bilhões" },
    { valor: 1_000_000, singular: "milhão", plural: "milhões" },
    { valor: 1_000, singular: "mil", plural: "mil" },
    { valor: 1, singular: "", plural: "" },
  ];
  const partes: string[] = [];
  let resto = inteiro;
  for (const grupo of grupos) {
    const q = Math.floor(resto / grupo.valor);
    if (q === 0) continue;
    resto = resto % grupo.valor;
    if (grupo.valor === 1_000) {
      partes.push(q === 1 ? "mil" : `${centenaPorExtenso(q)} mil`);
    } else if (grupo.valor === 1) {
      partes.push(centenaPorExtenso(q));
    } else {
      partes.push(
        q === 1 ? `um ${grupo.singular}` : `${centenaPorExtenso(q)} ${grupo.plural}`,
      );
    }
  }
  let texto = partes.length ? partes.join(" e ") : "zero";
  texto += inteiro === 1 ? " real" : " reais";
  if (centavos > 0) {
    texto += ` e ${centenaPorExtenso(centavos)}${centavos === 1 ? " centavo" : " centavos"}`;
  }
  return texto;
}

// --- Entrada de dinheiro em formato pt-BR ----------------------------------

function parseDinheiro(texto: string): number {
  const limpo = texto.replace(/[^\d.,]/g, "");
  if (!limpo) return 0;
  if (limpo.includes(",")) {
    return parseFloat(limpo.replace(/\./g, "").replace(",", ".")) || 0;
  }
  return parseFloat(limpo) || 0;
}

function formatarBRL(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatarData(iso: string): string {
  if (!iso) return "";
  const partes = iso.split("-");
  if (partes.length !== 3) return iso;
  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

export const Route = createFileRoute("/ferramentas/recibo-ordem-servico")({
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
      { property: "og:image:alt", content: "EmitaGo — gerador de recibo e ordem de serviço grátis" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
      {
        name: "twitter:image:alt",
        content: "EmitaGo — gerador de recibo e ordem de serviço grátis",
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
              about: { "@type": "Thing", name: "Gerador de recibo e ordem de serviço" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Gerador de recibo e ordem de serviço", item: PAGE_URL },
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
  component: ReciboOrdemServicoPage,
});

type TipoDocumento = "recibo" | "os";

function Campo({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-bold text-[#45445a] mb-1.5">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-[#c9d4e8] bg-white px-4 py-3 text-sm md:text-base outline-none focus:border-[#2859bd] focus:ring-2 focus:ring-[#2859bd]/20";

function ReciboOrdemServicoPage() {
  const [tipo, setTipo] = useState<TipoDocumento>("recibo");

  // Recibo
  const [emitente, setEmitente] = useState("João Silva — MEI");
  const [emitenteDoc, setEmitenteDoc] = useState("12.345.678/0001-90");
  const [valor, setValor] = useState("350,00");
  const [descricao, setDescricao] = useState(
    "Prestação de serviço de manutenção de ar-condicionado",
  );
  const [cliente, setCliente] = useState("Maria Souza");
  const [cidade, setCidade] = useState("São Paulo/SP");
  const [data, setData] = useState("");

  // Ordem de serviço
  const [osNumero, setOsNumero] = useState("0042");
  const [osPrestador, setOsPrestador] = useState("João Silva — MEI");
  const [osCliente, setOsCliente] = useState("Maria Souza");
  const [osDescricao, setOsDescricao] = useState(
    "Manutenção preventiva de ar-condicionado split 12.000 BTUs, com limpeza e troca de filtro.",
  );
  const [osMaoDeObra, setOsMaoDeObra] = useState("200,00");
  const [osMateriais, setOsMateriais] = useState("150,00");
  const [osPrazo, setOsPrazo] = useState("5 dias úteis");
  const [osGarantia, setOsGarantia] = useState("90 dias");

  useEffect(() => {
    setData(new Date().toISOString().slice(0, 10));
  }, []);

  const valorNumerico = parseDinheiro(valor);
  const osTotal =
    parseDinheiro(osMaoDeObra) + parseDinheiro(osMateriais);

  const imprimir = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white text-[#17152b] overflow-x-clip print:min-h-0">
      {/* CSS de impressão: imprime SOMENTE o documento, numa única página A4.
          NÃO usar `visibility: hidden` aqui: elementos invisíveis continuam
          ocupando altura no fluxo e geram páginas em branco (foi o bug que
          fazia o PDF sair com 5 páginas). Em vez disso, escondemos cada
          bloco da página com `print:hidden` (display: none na impressão),
          então a altura da página impressa é só a do documento. */}
      <style>{`
        @page { size: A4; margin: 15mm; }
        @media print {
          #doc-impressao {
            break-inside: avoid;
            page-break-inside: avoid;
          }
          #doc-impressao * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

      {/* NAV */}
      <header className="sticky top-0 z-50 bg-[#17152b] print:hidden">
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

      {/* HERO + FERRAMENTA */}
      <section className="bg-[#eef4ff] border-b border-[#dbe4f5] print:bg-white print:border-0">
        <div className="max-w-7xl mx-auto px-6 pt-14 pb-10 md:pt-16 md:pb-14 print:max-w-none print:px-0 print:pt-0 print:pb-0">
          <div className="max-w-3xl print:hidden">
            <div className="text-xs uppercase tracking-[0.3em] text-[#E85A2C] mb-4 flex items-center gap-2 font-semibold">
              <Receipt className="w-3.5 h-3.5" /> Ferramenta gratuita
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.05]">
              Gerador de recibo e ordem de serviço
            </h1>
            <p className="mt-4 text-lg text-[#45445a] max-w-2xl">
              Crie um recibo em PDF ou um modelo de ordem de serviço em segundos,
              grátis e sem cadastro. Preencha, confira na prévia e baixe — pronto
              para imprimir e assinar.
            </p>
            <p className="mt-3 flex items-start gap-2 text-sm text-[#45445a]">
              <TriangleAlert className="w-4 h-4 text-[#E85A2C] mt-0.5 shrink-0" />
              {DISCLAIMER}
            </p>
          </div>

          {/* SELETOR RECIBO / OS */}
          <div className="mt-8 flex gap-2 max-w-3xl print:hidden">
            <button
              type="button"
              onClick={() => setTipo("recibo")}
              className={`flex-1 min-w-0 whitespace-nowrap rounded-full px-3 md:px-5 py-3 text-sm md:text-base font-semibold transition ${
                tipo === "recibo"
                  ? "bg-[#2859bd] text-white shadow-[0_10px_25px_-8px_rgba(40,89,189,0.55)]"
                  : "bg-white text-[#17152b] border border-[#dbe4f5] hover:border-[#2859bd]"
              }`}
            >
              <Receipt className="w-4 h-4 inline-block mr-1.5 md:mr-2 -mt-0.5 shrink-0" />
              Recibo
            </button>
            <button
              type="button"
              onClick={() => setTipo("os")}
              className={`flex-1 min-w-0 whitespace-nowrap rounded-full px-3 md:px-5 py-3 text-sm md:text-base font-semibold transition ${
                tipo === "os"
                  ? "bg-[#2859bd] text-white shadow-[0_10px_25px_-8px_rgba(40,89,189,0.55)]"
                  : "bg-white text-[#17152b] border border-[#dbe4f5] hover:border-[#2859bd]"
              }`}
            >
              <Wrench className="w-4 h-4 inline-block mr-1.5 md:mr-2 -mt-0.5 shrink-0" />
              Ordem de serviço
            </button>
          </div>

          {/* FORMULÁRIO + PRÉVIA */}
          <div className="mt-6 grid lg:grid-cols-2 gap-6 items-start print:mt-0 print:block">
            {/* FORMULÁRIO */}
            <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6 md:p-8 shadow-[0_10px_30px_-18px_rgba(23,21,43,0.35)] print:hidden">
              {tipo === "recibo" ? (
                <div className="space-y-4">
                  <Campo label="Quem recebeu (você / sua empresa)">
                    <input
                      type="text"
                      value={emitente}
                      onChange={(e) => setEmitente(e.target.value)}
                      className={inputClass}
                      placeholder="Ex.: João Silva — MEI"
                    />
                  </Campo>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Campo label="CPF / CNPJ de quem recebeu">
                      <input
                        type="text"
                        value={emitenteDoc}
                        onChange={(e) => setEmitenteDoc(e.target.value)}
                        className={inputClass}
                        placeholder="00.000.000/0001-00"
                      />
                    </Campo>
                    <Campo label="Valor (R$)">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={valor}
                        onChange={(e) => setValor(e.target.value)}
                        className={inputClass}
                        placeholder="350,00"
                      />
                    </Campo>
                  </div>
                  <Campo label="Referente a (serviço ou produto)">
                    <textarea
                      value={descricao}
                      onChange={(e) => setDescricao(e.target.value)}
                      className={`${inputClass} min-h-[72px] resize-y`}
                      placeholder="Ex.: Prestação de serviço de manutenção de ar-condicionado"
                    />
                  </Campo>
                  <Campo label="Quem pagou (cliente)">
                    <input
                      type="text"
                      value={cliente}
                      onChange={(e) => setCliente(e.target.value)}
                      className={inputClass}
                      placeholder="Ex.: Maria Souza"
                    />
                  </Campo>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Campo label="Cidade">
                      <input
                        type="text"
                        value={cidade}
                        onChange={(e) => setCidade(e.target.value)}
                        className={inputClass}
                        placeholder="São Paulo/SP"
                      />
                    </Campo>
                    <Campo label="Data">
                      <input
                        type="date"
                        value={data}
                        onChange={(e) => setData(e.target.value)}
                        className={inputClass}
                      />
                    </Campo>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Campo label="Nº da OS">
                      <input
                        type="text"
                        value={osNumero}
                        onChange={(e) => setOsNumero(e.target.value)}
                        className={inputClass}
                        placeholder="0042"
                      />
                    </Campo>
                    <Campo label="Prazo de entrega">
                      <input
                        type="text"
                        value={osPrazo}
                        onChange={(e) => setOsPrazo(e.target.value)}
                        className={inputClass}
                        placeholder="5 dias úteis"
                      />
                    </Campo>
                  </div>
                  <Campo label="Prestador (você / sua empresa)">
                    <input
                      type="text"
                      value={osPrestador}
                      onChange={(e) => setOsPrestador(e.target.value)}
                      className={inputClass}
                      placeholder="Ex.: João Silva — MEI"
                    />
                  </Campo>
                  <Campo label="Cliente">
                    <input
                      type="text"
                      value={osCliente}
                      onChange={(e) => setOsCliente(e.target.value)}
                      className={inputClass}
                      placeholder="Ex.: Maria Souza"
                    />
                  </Campo>
                  <Campo label="Descrição do serviço">
                    <textarea
                      value={osDescricao}
                      onChange={(e) => setOsDescricao(e.target.value)}
                      className={`${inputClass} min-h-[72px] resize-y`}
                      placeholder="Ex.: Manutenção preventiva de ar-condicionado split 12.000 BTUs"
                    />
                  </Campo>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Campo label="Mão de obra (R$)">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={osMaoDeObra}
                        onChange={(e) => setOsMaoDeObra(e.target.value)}
                        className={inputClass}
                        placeholder="200,00"
                      />
                    </Campo>
                    <Campo label="Materiais / peças (R$)">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={osMateriais}
                        onChange={(e) => setOsMateriais(e.target.value)}
                        className={inputClass}
                        placeholder="150,00"
                      />
                    </Campo>
                  </div>
                  <Campo label="Garantia">
                    <input
                      type="text"
                      value={osGarantia}
                      onChange={(e) => setOsGarantia(e.target.value)}
                      className={inputClass}
                      placeholder="90 dias"
                    />
                  </Campo>
                </div>
              )}
              <p className="mt-5 text-xs text-[#65647a]">
                Nada do que você digita aqui é salvo ou enviado — tudo fica no seu
                navegador.
              </p>
            </div>

            {/* PRÉVIA DO DOCUMENTO */}
            <div>
              <div
                id="doc-impressao"
                className="rounded-2xl border border-[#d5dbe8] bg-white overflow-hidden shadow-[0_10px_30px_-18px_rgba(23,21,43,0.35)] print:rounded-none print:border-0 print:shadow-none print:w-full"
              >
                <div className="bg-[#17152b] px-5 md:px-6 py-4 flex items-center justify-between gap-4">
                  <img
                    src="/logo%20transparente%20letra%20braca.png"
                    alt="EmitaGo"
                    width={160}
                    height={48}
                    className="w-32 sm:w-36 h-11 object-contain"
                  />
                  <div className="text-right text-white text-xs leading-relaxed">
                    {tipo === "recibo" ? (
                      <>
                        RECIBO
                        <br />
                        Emitido em {formatarData(data) || "—"}
                      </>
                    ) : (
                      <>
                        ORDEM DE SERVIÇO
                        <br />
                        Nº {osNumero || "—"}
                      </>
                    )}
                  </div>
                </div>

                <div className="px-5 md:px-6 py-6 text-sm md:text-base leading-relaxed">
                  {tipo === "recibo" ? (
                    <>
                      <h2 className="text-center font-display text-xl font-bold tracking-[0.25em] text-[#17152b] mb-4">
                        RECIBO
                      </h2>
                      <p>
                        Eu, <strong>{emitente || "—"}</strong>
                        {emitenteDoc ? `, ${emitenteDoc}` : ""}, recebi de{" "}
                        <strong>{cliente || "—"}</strong> a importância de{" "}
                        <strong>{formatarBRL(valorNumerico)}</strong> (
                        {valorPorExtenso(valorNumerico)}), referente a:{" "}
                        {descricao || "—"}.
                      </p>
                      <div className="mt-4 rounded-xl border-l-4 border-[#2859bd] bg-[#eef4ff] px-4 py-3">
                        <div className="font-display text-xl font-bold">
                          {formatarBRL(valorNumerico)}
                        </div>
                        <div className="text-xs font-semibold text-[#45445a]">
                          Valor recebido
                        </div>
                      </div>
                      <p className="mt-4">
                        {cidade || "—"}, {formatarData(data) || "—"}.
                      </p>
                      <div className="mt-10 text-center text-sm">
                        <div className="mx-auto w-4/5 border-t border-[#333] pt-1.5">
                          {emitente || "—"}
                        </div>
                        <div className="text-[#65647a] text-xs mt-1">
                          {emitenteDoc}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <h2 className="text-center font-display text-xl font-bold tracking-[0.25em] text-[#17152b] mb-4">
                        ORDEM DE SERVIÇO
                      </h2>
                      <p>
                        <strong>Prestador:</strong> {osPrestador || "—"}
                      </p>
                      <p className="mt-2">
                        <strong>Cliente:</strong> {osCliente || "—"}
                      </p>
                      <p className="mt-2">
                        <strong>Serviço:</strong> {osDescricao || "—"}
                      </p>
                      <p className="mt-2">
                        <strong>Mão de obra:</strong>{" "}
                        {formatarBRL(parseDinheiro(osMaoDeObra))} •{" "}
                        <strong>Materiais/peças:</strong>{" "}
                        {formatarBRL(parseDinheiro(osMateriais))}
                      </p>
                      <div className="mt-4 rounded-xl border-l-4 border-[#2859bd] bg-[#eef4ff] px-4 py-3">
                        <div className="font-display text-xl font-bold">
                          {formatarBRL(osTotal)}
                        </div>
                        <div className="text-xs font-semibold text-[#45445a]">
                          Total da ordem de serviço
                        </div>
                      </div>
                      <p className="mt-4">
                        <strong>Prazo de entrega:</strong> {osPrazo || "—"} •{" "}
                        <strong>Garantia:</strong> {osGarantia || "—"}
                      </p>
                      <div className="mt-10 text-center text-sm">
                        <div className="mx-auto w-4/5 border-t border-[#333] pt-1.5">
                          {osPrestador || "—"}
                        </div>
                        <div className="text-[#65647a] text-xs mt-1">Prestador</div>
                      </div>
                      <div className="mt-8 text-center text-sm">
                        <div className="mx-auto w-4/5 border-t border-[#333] pt-1.5">
                          {osCliente || "—"}
                        </div>
                        <div className="text-[#65647a] text-xs mt-1">Cliente</div>
                      </div>
                    </>
                  )}
                </div>

                <div className="bg-[#f7f6fb] border-t border-[#e5e7f0] px-5 md:px-6 py-3 text-[11px] text-[#65647a] text-center">
                  {DISCLAIMER}
                </div>
              </div>

              <button
                type="button"
                onClick={imprimir}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2859bd] px-6 py-4 text-base font-bold text-white hover:bg-[#1f48a0] transition print:hidden"
              >
                <Printer className="w-5 h-5" />
                Baixar / Imprimir PDF
              </button>
              <p className="mt-3 text-center text-xs text-[#65647a] print:hidden">
                Na janela de impressão, escolha “Salvar como PDF”. Só o documento é
                impresso — o formulário e os menus ficam de fora.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BANNER CTA */}
      <section className="max-w-7xl mx-auto px-6 py-10 print:hidden">
        <div className="rounded-2xl bg-[#2859bd] p-8 md:p-10 text-white">
          <h2 className="font-display text-2xl md:text-3xl font-bold">
            Seu cliente pediu Nota Fiscal? Emita em segundos no EmitaGo.
          </h2>
          <p className="mt-3 text-white/90 max-w-2xl">
            O recibo comprova o pagamento, mas só a nota fiscal é o documento fiscal
            do serviço ou da venda. No EmitaGo você emite NF-e, NFC-e e NFS-e em
            segundos — a partir de R$ 60/CNPJ por mês, sem fidelidade.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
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
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-base font-medium text-white hover:bg-white/10 transition"
            >
              Ver planos
            </Link>
          </div>
        </div>
      </section>

      {/* GUIA */}
      <section className="bg-[#eef4ff] border-y border-[#dbe4f5] print:hidden">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-[0.3em] text-[#E85A2C] mb-3 flex items-center gap-2 font-semibold">
              <BookOpen className="w-3.5 h-3.5" /> Guia rápido
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Recibo, ordem de serviço ou nota fiscal: quando usar cada um?
            </h2>
            <p className="mt-4 text-[#45445a]">
              Os três documentos parecem parecidos, mas cada um tem uma função — e
              usar o documento errado pode custar caro.
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
              <h3 className="font-display text-lg font-bold">
                Recibo <span className="text-[#2859bd]">— comprova o pagamento</span>
              </h3>
              <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
                Use o recibo quando o dinheiro já foi recebido e você precisa
                comprovar o pagamento: um sinal, uma parcela, um serviço pago em
                dinheiro ou Pix. Ele registra quem pagou, quem recebeu, o valor por
                extenso e a data — mas não recolhe imposto e não substitui a nota
                fiscal.
              </p>
            </div>
            <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
              <h3 className="font-display text-lg font-bold">
                Ordem de serviço{" "}
                <span className="text-[#2859bd]">— formaliza o trabalho</span>
              </h3>
              <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
                Use a ordem de serviço antes ou durante a execução do trabalho: ela
                combina o que será feito, o valor da mão de obra e dos materiais, o
                prazo de entrega e a garantia. É o documento de quem presta serviço
                técnico — oficinas, assistências, eletricistas, encanadores e
                técnicos em geral.
              </p>
            </div>
            <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6">
              <h3 className="font-display text-lg font-bold">
                Nota fiscal{" "}
                <span className="text-[#2859bd]">— o documento fiscal</span>
              </h3>
              <p className="mt-2 text-sm text-[#45445a] leading-relaxed">
                A nota fiscal é obrigatória quando o cliente é uma empresa, quando o
                serviço ou a venda precisa de documento fiscal para a contabilidade,
                ou quando a legislação exige. Prestou serviço para empresa? Emita a
                NFS-e. Vendeu produto? Emita a NF-e. Fez venda no balcão? Emita a
                NFC-e.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#dbe4f5] bg-white p-6">
            <h3 className="font-display text-lg font-bold">
              Em resumo: recibo comprova, OS combina, nota fiscal oficializa
            </h3>
            <ul className="mt-4 space-y-3 text-sm md:text-base text-[#45445a]">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#2859bd] mt-1 shrink-0" />
                <span>
                  <strong className="text-[#17152b]">Recebeu o pagamento?</strong>{" "}
                  Dê um recibo — com valor por extenso, nomes, data e assinatura.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#2859bd] mt-1 shrink-0" />
                <span>
                  <strong className="text-[#17152b]">Vai executar um serviço?</strong>{" "}
                  Abra uma ordem de serviço com prazo, valores e garantia — e peça a
                  assinatura do cliente.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#2859bd] mt-1 shrink-0" />
                <span>
                  <strong className="text-[#17152b]">O cliente pediu nota fiscal?</strong>{" "}
                  Emita a NFS-e, a NF-e ou a NFC-e no EmitaGo —{" "}
                  <Link to="/planos" className="text-[#2859bd] font-semibold underline">
                    a partir de R$ 60/CNPJ por mês
                  </Link>
                  , sem fidelidade.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-7xl mx-auto px-6 py-14 print:hidden">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-[#E85A2C] mb-3 font-semibold">
            Perguntas frequentes
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Dúvidas sobre recibo e ordem de serviço, respondidas.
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
          <p className="mt-6 text-sm text-[#45445a]">
            Precisa emitir a nota fiscal do serviço? Veja como funciona a{" "}
            <Link to="/solucoes/$slug" params={{ slug: "nfse" }} className="text-[#2859bd] font-semibold underline">
              NFS-e no EmitaGo
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="max-w-7xl mx-auto px-6 pb-20 print:hidden">
        <div className="rounded-2xl bg-[#17152b] p-8 md:p-12 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            Do recibo à nota fiscal, tudo no EmitaGo.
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
