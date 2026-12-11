import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  FileCode2,
  FileUp,
  Mail,
  MessageCircle,
  Package,
  Phone,
  Printer,
  ShieldCheck,
  TriangleAlert,
  UserRound,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Leitor de XML da NF-e — ferramenta gratuita
//
// O arquivo é lido e interpretado com DOMParser no navegador do visitante.
// Nada é enviado para servidor nenhum.
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20abri%20um%20XML%20de%20NF-e%20no%20site%20e%20quero%20testar%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/leitor-xml-nfe";
const PAGE_TITLE = "Ler XML da NF-e online: abrir e visualizar a nota | EmitaGo";
const PAGE_DESCRIPTION =
  "Abra o XML da NF-e online e veja a nota organizada: emitente, destinatário, itens, valores e protocolo de autorização. Grátis, sem cadastro e sem enviar o arquivo para nenhum servidor.";

const FAQ = [
  {
    question: "Qual a diferença entre o XML e o DANFE?",
    answer:
      "O XML é a nota fiscal de verdade: o arquivo eletrônico assinado e autorizado pela SEFAZ. O DANFE é só a representação impressa dela, feita para acompanhar a mercadoria e facilitar a leitura. Se os dois divergirem, vale o XML. É por isso que o contador sempre pede o XML, e não a foto do DANFE.",
  },
  {
    question: "Onde baixo o XML de uma NF-e?",
    answer:
      "Quem emite tem o XML guardado no sistema emissor e deve enviá-lo ao destinatário. Se você recebeu só o DANFE, dá para consultar a nota no portal nacional da NF-e com a chave de acesso de 44 dígitos e baixar o XML por lá — o download completo costuma pedir certificado digital de uma das partes envolvidas.",
  },
  {
    question: "Por quanto tempo preciso guardar o XML?",
    answer:
      "A legislação pede a guarda dos documentos fiscais por pelo menos 5 anos, tanto de quem emite quanto de quem recebe. Guardar só o DANFE impresso não substitui o XML: numa fiscalização, é o arquivo eletrônico que comprova a operação.",
  },
  {
    question: "O XML que recebi é de uma nota cancelada. Como sei?",
    answer:
      "O cancelamento é um evento registrado depois da autorização, então o XML original da nota continua existindo do mesmo jeito. Para confirmar se a nota foi cancelada, consulte a chave de acesso no portal da NF-e ou no site da SEFAZ do estado: lá aparece a situação atual, incluindo cancelamento e cartas de correção.",
  },
  {
    question: "É seguro abrir o XML nesta página?",
    answer:
      "Sim. O arquivo é lido e interpretado no seu próprio navegador: nada é enviado para os nossos servidores e nada fica salvo aqui. Você pode até desconectar a internet depois que a página carregar e abrir o XML do mesmo jeito.",
  },
  {
    question: "Consigo abrir XML de CT-e ou MDF-e aqui?",
    answer:
      "Este leitor foi feito para a NF-e (modelo 55) e a NFC-e (modelo 65). Se você subir um CT-e ou MDF-e, a página avisa que é outro modelo e mostra os dados básicos que conseguir identificar, como emitente e chave de acesso.",
  },
];

export const Route = createFileRoute("/ferramentas/leitor-xml-nfe")({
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
      { property: "og:image", content: "https://www.emitago.com.br/images/ferramentas/leitor-xml-nfe.webp" },
      { property: "og:image:alt", content: "EmitaGo — leitor de XML da NF-e online, nota organizada na tela" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/images/ferramentas/leitor-xml-nfe.webp" },
      {
        name: "twitter:image:alt",
        content: "EmitaGo — leitor de XML da NF-e online, nota organizada na tela",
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
                name: "Leitor de XML da NF-e: visualizar emitente, destinatário, itens, totais e protocolo",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Leitor de XML da NF-e", item: PAGE_URL },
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
  component: LeitorXmlPage,
});

type Parte = {
  nome: string;
  documento: string;
  ie: string;
  endereco: string;
};

type Item = {
  descricao: string;
  ncm: string;
  cfop: string;
  quantidade: string;
  valorUnitario: string;
  valorTotal: string;
};

type Nota = {
  modelo: string;
  chave: string;
  numero: string;
  serie: string;
  emissao: string;
  natureza: string;
  emitente: Parte;
  destinatario: Parte;
  itens: Item[];
  totais: { rotulo: string; valor: string }[];
  protocolo: string;
  avisoModelo: string;
};

function texto(el: Element | null | undefined, tag: string): string {
  if (!el) return "";
  const found = el.getElementsByTagName(tag)[0];
  return found?.textContent?.trim() ?? "";
}

function filho(el: Element | null | undefined, tag: string): Element | null {
  if (!el) return null;
  return el.getElementsByTagName(tag)[0] ?? null;
}

function moeda(valor: string): string {
  const numero = Number(valor);
  if (!valor || Number.isNaN(numero)) return "";
  return numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function quantidade(valor: string): string {
  const numero = Number(valor);
  if (!valor || Number.isNaN(numero)) return valor;
  return numero.toLocaleString("pt-BR", { maximumFractionDigits: 4 });
}

function formatarDocumento(doc: string): string {
  const d = doc.replace(/\D/g, "");
  if (d.length === 14) return d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
  if (d.length === 11) return d.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
  return doc;
}

function formatarChave(chave: string): string {
  return chave.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

function formatarDataHora(valor: string): string {
  if (!valor) return "";
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return valor;
  return data.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function lerParte(el: Element | null): Parte {
  const ender = filho(el, "enderEmit") ?? filho(el, "enderDest") ?? filho(el, "enderReme");
  const endereco = ender
    ? [
        [texto(ender, "xLgr"), texto(ender, "nro")].filter(Boolean).join(", "),
        texto(ender, "xCpl"),
        texto(ender, "xBairro"),
        [texto(ender, "xMun"), texto(ender, "UF")].filter(Boolean).join("/"),
        texto(ender, "CEP") ? `CEP ${texto(ender, "CEP").replace(/(\d{5})(\d{3})/, "$1-$2")}` : "",
      ]
        .filter(Boolean)
        .join(" · ")
    : "";
  return {
    nome: texto(el, "xNome") || texto(el, "xFant"),
    documento: formatarDocumento(texto(el, "CNPJ") || texto(el, "CPF")),
    ie: texto(el, "IE"),
    endereco,
  };
}

function interpretarXml(conteudo: string): Nota {
  const doc = new DOMParser().parseFromString(conteudo, "text/xml");
  if (doc.getElementsByTagName("parsererror").length > 0) {
    throw new Error("Esse arquivo não é um XML válido. Confira se você selecionou o XML da nota, e não o PDF do DANFE.");
  }

  const infNFe = doc.getElementsByTagName("infNFe")[0] ?? null;
  const infCte = doc.getElementsByTagName("infCte")[0] ?? null;
  const infMDFe = doc.getElementsByTagName("infMDFe")[0] ?? null;
  const inf = infNFe ?? infCte ?? infMDFe;
  if (!inf) {
    throw new Error(
      "Não encontramos uma NF-e, NFC-e, CT-e ou MDF-e nesse arquivo. Confira se é o XML do documento fiscal, e não um arquivo de evento ou de retorno da SEFAZ.",
    );
  }

  const ide = filho(inf, "ide");
  const modeloCodigo = texto(ide, "mod");
  const modelo =
    modeloCodigo === "65"
      ? "NFC-e (modelo 65)"
      : modeloCodigo === "57"
        ? "CT-e (modelo 57)"
        : modeloCodigo === "58"
          ? "MDF-e (modelo 58)"
          : "NF-e (modelo 55)";
  const avisoModelo =
    infNFe || modeloCodigo === "55" || modeloCodigo === "65"
      ? ""
      : `Este arquivo é um ${modelo}, não uma NF-e. Mostramos os dados básicos que deu para identificar; itens e totais podem não aparecer.`;

  const chave = (inf.getAttribute("Id") ?? "").replace(/\D/g, "");
  const emitente = lerParte(filho(inf, "emit"));
  const destinatario = lerParte(filho(inf, "dest") ?? filho(inf, "rem"));

  const itens: Item[] = Array.from(inf.getElementsByTagName("det")).map((det) => {
    const prod = filho(det, "prod");
    return {
      descricao: texto(prod, "xProd"),
      ncm: texto(prod, "NCM"),
      cfop: texto(prod, "CFOP"),
      quantidade: [quantidade(texto(prod, "qCom")), texto(prod, "uCom")].filter(Boolean).join(" "),
      valorUnitario: moeda(texto(prod, "vUnCom")),
      valorTotal: moeda(texto(prod, "vProd")),
    };
  });

  const icmsTot = filho(filho(inf, "total"), "ICMSTot");
  const totaisBrutos: [string, string][] = [
    ["Total dos produtos", texto(icmsTot, "vProd")],
    ["Frete", texto(icmsTot, "vFrete")],
    ["Seguro", texto(icmsTot, "vSeg")],
    ["Desconto", texto(icmsTot, "vDesc")],
    ["Outras despesas", texto(icmsTot, "vOutro")],
    ["ICMS", texto(icmsTot, "vICMS")],
    ["ICMS ST", texto(icmsTot, "vST")],
    ["IPI", texto(icmsTot, "vIPI")],
    ["PIS", texto(icmsTot, "vPIS")],
    ["COFINS", texto(icmsTot, "vCOFINS")],
    ["Valor total da nota", texto(icmsTot, "vNF")],
  ];
  const totais = totaisBrutos
    .filter(([, valor]) => valor && Number(valor) !== 0)
    .map(([rotulo, valor]) => ({ rotulo, valor: moeda(valor) }));

  const prot = doc.getElementsByTagName("infProt")[0] ?? null;
  const protocolo = prot
    ? [
        texto(prot, "nProt") ? `Protocolo ${texto(prot, "nProt")}` : "",
        texto(prot, "dhRecbto") ? `recebido em ${formatarDataHora(texto(prot, "dhRecbto"))}` : "",
        texto(prot, "xMotivo"),
      ]
        .filter(Boolean)
        .join(" · ")
    : "";

  return {
    modelo,
    chave,
    numero: texto(ide, "nNF") || texto(ide, "nCT") || texto(ide, "nMDF"),
    serie: texto(ide, "serie"),
    emissao: formatarDataHora(texto(ide, "dhEmi") || texto(ide, "dEmi")),
    natureza: texto(ide, "natOp"),
    emitente,
    destinatario,
    itens,
    totais,
    protocolo,
    avisoModelo,
  };
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Copiar ${label}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
      className="no-print inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-xs font-medium text-muted-foreground transition hover:text-foreground"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copiado" : "Copiar"}
    </button>
  );
}

function Campo({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="border-b border-white/5 py-3 last:border-0">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 break-words text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}

function BlocoParte({
  titulo,
  parte,
  icone,
}: {
  titulo: string;
  parte: Parte;
  icone: "empresa" | "pessoa";
}) {
  if (!parte.nome && !parte.documento) return null;
  const Icone = icone === "empresa" ? Building2 : UserRound;
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        <Icone className="h-4 w-4 text-emerald-400" />
        {titulo}
      </h3>
      <p className="mt-3 text-base font-bold text-foreground">{parte.nome || "—"}</p>
      <div className="mt-1">
        <Campo label="CNPJ/CPF" value={parte.documento} />
        <Campo label="Inscrição estadual" value={parte.ie} />
        <Campo label="Endereço" value={parte.endereco} />
      </div>
    </div>
  );
}

function LeitorXmlPage() {
  const [nota, setNota] = useState<Nota | null>(null);
  const [nomeArquivo, setNomeArquivo] = useState("");
  const [erro, setErro] = useState("");
  const [arrastando, setArrastando] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function abrirArquivo(file: File) {
    setErro("");
    setNota(null);
    setNomeArquivo(file.name);
    try {
      const conteudo = await file.text();
      setNota(interpretarXml(conteudo));
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível ler esse arquivo.");
    }
  }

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

      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Ferramenta gratuita
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Ler XML da NF-e online, sem instalar nada
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Recebeu o XML da nota e não consegue abrir? Selecione o arquivo e veja a nota organizada:
            emitente, destinatário, itens, valores e protocolo de autorização — do jeito que o DANFE
            mostra, direto do arquivo oficial.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
            O arquivo é lido no seu navegador e não é enviado para nenhum servidor.
          </p>
        </div>
        <img
          src="/images/ferramentas/leitor-xml-nfe.webp"
          alt="Contador revisando documentos fiscais impressos ao lado do notebook"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
          loading="eager"
        />
      </section>

      <section className="no-print mt-10">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setArrastando(true);
          }}
          onDragLeave={() => setArrastando(false)}
          onDrop={(e) => {
            e.preventDefault();
            setArrastando(false);
            const file = e.dataTransfer.files?.[0];
            if (file) void abrirArquivo(file);
          }}
          className={`flex w-full flex-col items-center justify-center gap-2 rounded-3xl border border-dashed px-6 py-12 text-center transition ${
            arrastando
              ? "border-emerald-400/70 bg-emerald-500/10"
              : "border-white/20 hover:border-emerald-400/50 hover:bg-white/[0.02]"
          }`}
        >
          <FileUp className="h-9 w-9 text-emerald-400" />
          <span className="text-base font-semibold text-foreground">
            Clique para selecionar o XML da NF-e
          </span>
          <span className="text-sm text-muted-foreground">
            ou arraste o arquivo .xml para cá — NF-e (modelo 55) e NFC-e (modelo 65)
          </span>
          {nomeArquivo ? (
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <FileCode2 className="h-3.5 w-3.5" /> {nomeArquivo}
            </span>
          ) : null}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept=".xml,text/xml,application/xml"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void abrirArquivo(file);
            e.target.value = "";
          }}
        />

        {erro ? (
          <p className="mt-5 flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
            {erro}
          </p>
        ) : null}
      </section>

      {nota ? (
        <section className="print-area mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-foreground">
                {nota.modelo}
                {nota.numero ? ` nº ${nota.numero}` : ""}
                {nota.serie ? ` · série ${nota.serie}` : ""}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {[nota.natureza, nota.emissao ? `emitida em ${nota.emissao}` : ""]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/5"
            >
              <Printer className="h-4 w-4" />
              Imprimir / salvar PDF
            </button>
          </div>

          {nota.avisoModelo ? (
            <p className="mt-5 flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
              {nota.avisoModelo}
            </p>
          ) : null}

          {nota.chave ? (
            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                  Chave de acesso
                </p>
                <p className="mt-1 break-all font-mono text-sm font-semibold tracking-wide text-foreground">
                  {formatarChave(nota.chave)}
                </p>
              </div>
              <CopyButton value={nota.chave} label="chave de acesso" />
            </div>
          ) : null}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <BlocoParte titulo="Emitente" parte={nota.emitente} icone="empresa" />
            <BlocoParte titulo="Destinatário" parte={nota.destinatario} icone="pessoa" />
          </div>

          {nota.itens.length > 0 ? (
            <div className="mt-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                <Package className="h-4 w-4 text-emerald-400" />
                Itens da nota ({nota.itens.length})
              </h3>
              <div className="mt-3 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="px-4 py-3 font-medium">Descrição</th>
                      <th className="px-4 py-3 font-medium">NCM</th>
                      <th className="px-4 py-3 font-medium">CFOP</th>
                      <th className="px-4 py-3 text-right font-medium">Qtd.</th>
                      <th className="px-4 py-3 text-right font-medium">Valor unit.</th>
                      <th className="px-4 py-3 text-right font-medium">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nota.itens.map((item, i) => (
                      <tr key={i} className="border-b border-white/5 last:border-0">
                        <td className="px-4 py-2.5 text-foreground">{item.descricao}</td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-muted-foreground">{item.ncm}</td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-muted-foreground">{item.cfop}</td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-right text-muted-foreground">
                          {item.quantidade}
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-right text-muted-foreground">
                          {item.valorUnitario}
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-right font-medium text-foreground">
                          {item.valorTotal}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {nota.totais.length > 0 ? (
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Totais
              </h3>
              <dl className="mt-2">
                {nota.totais.map((total) => {
                  const destaque = total.rotulo === "Valor total da nota";
                  return (
                    <div
                      key={total.rotulo}
                      className="flex items-center justify-between border-b border-white/5 py-2.5 last:border-0"
                    >
                      <dt className={destaque ? "text-sm font-bold text-foreground" : "text-sm text-muted-foreground"}>
                        {total.rotulo}
                      </dt>
                      <dd className={destaque ? "text-base font-bold text-emerald-300" : "text-sm font-medium text-foreground"}>
                        {total.valor}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          ) : null}

          {nota.protocolo ? (
            <p className="mt-5 text-sm text-muted-foreground">
              <strong className="text-foreground">Autorização:</strong> {nota.protocolo}
            </p>
          ) : (
            <p className="mt-5 text-sm text-muted-foreground">
              Este XML não traz o protocolo de autorização (é o arquivo da nota sem o retorno da
              SEFAZ). Para confirmar a situação atual, consulte a chave de acesso no portal da NF-e.
            </p>
          )}

          <div className="no-print mt-6 flex flex-col gap-3 rounded-2xl bg-[#17152b] p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-white">
              <strong>Precisa emitir as suas notas?</strong> NF-e, NFC-e e NFS-e por{" "}
              <strong>R$ 60 por CNPJ/mês</strong>, sem fidelidade, com suporte humano das 7h à
              meia-noite.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
            >
              <MessageCircle className="h-4 w-4" />
              Testar o EmitaGo
            </a>
          </div>
        </section>
      ) : null}

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            titulo: "XML é a nota, DANFE é o retrato",
            texto:
              "O arquivo XML assinado e autorizado é o documento fiscal válido. O DANFE impresso só facilita a leitura e acompanha a mercadoria.",
          },
          {
            titulo: "Guarde por 5 anos",
            texto:
              "Emitente e destinatário devem guardar o XML por pelo menos 5 anos. Numa fiscalização, é o arquivo eletrônico que comprova a operação.",
          },
          {
            titulo: "Nada sai do seu computador",
            texto:
              "A leitura acontece no seu navegador. O XML não é enviado, não fica salvo e ninguém além de você vê os dados da nota.",
          },
        ].map((item) => (
          <div key={item.titulo} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-base font-semibold text-foreground">{item.titulo}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.texto}</p>
          </div>
        ))}
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">Perguntas frequentes sobre o XML da NF-e</h2>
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
            Consulta de CNPJ <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/ferramentas/consulta-cfop"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Consulta de CFOP <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/ferramentas/consulta-codigos"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Consulta de códigos fiscais <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/planos"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Planos do emissor <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="h-4 w-4" /> Suporte humano das 7h à meia-noite
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mail className="h-4 w-4" /> contato@emitago.com.br
          </span>
        </p>
      </section>
    </main>
  );
}
