import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  Download,
  FileSearch,
  FileSpreadsheet,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Search,
  TriangleAlert,
  Upload,
  Users,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Consulta de CNPJ — ferramenta gratuita
//
// Fontes públicas e gratuitas (consulta feita no navegador do visitante):
// - publica.cnpj.ws: dados da Receita Federal + inscrições estaduais.
// - brasilapi.com.br: reserva, quando a primeira fonte limita ou falha
//   (não traz inscrição estadual).
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20consultei%20um%20CNPJ%20no%20site%20e%20quero%20testar%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/consulta-cnpj";
const PAGE_TITLE = "Consultar CNPJ e SINTEGRA grátis: inscrição estadual | EmitaGo";
const PAGE_DESCRIPTION =
  "Consulta CNPJ e inscrição estadual tipo SINTEGRA, grátis e sem captcha: razão social, IE, endereço, contatos e situação na Receita. Valide até 50 CNPJs em lote por planilha ou PDF e exporte o resultado.";

const FAQ = [
  {
    question: "Esta consulta substitui o SINTEGRA?",
    answer:
      "Para achar a inscrição estadual pelo CNPJ, sim: aqui você consulta a IE, a UF e se ela está ativa, sem captcha e sem entrar no site de cada estado. O SINTEGRA oficial é a consulta pública das Secretarias da Fazenda estaduais (sintegra.gov.br), feita estado a estado. Para confirmar a situação fiscal completa do contribuinte no estado, o SINTEGRA oficial continua sendo a fonte final.",
  },
  {
    question: "Como validar vários CNPJs de uma vez (ativa, inapta ou baixada)?",
    answer:
      "Use o validador em lote nesta página: suba uma planilha Excel, um CSV ou um PDF com os CNPJs, ou cole a lista. O site lê até 50 CNPJs por vez, consulta a situação cadastral de cada um na Receita Federal (ativa, inapta, baixada ou suspensa) e mostra a tabela com razão social e município. Depois é só exportar em PDF ou CSV.",
  },
  {
    question: "Como descobrir a inscrição estadual pelo CNPJ?",
    answer:
      "Digite o CNPJ na consulta acima. Se a empresa tiver inscrição estadual cadastrada, ela aparece em destaque no resultado, com a UF e se está ativa. É o número que você informa no cadastro do cliente para emitir NF-e sem rejeição. Se não aparecer nenhuma inscrição, a empresa pode ser isenta, não contribuinte do ICMS ou estar com a inscrição baixada — nesse caso, confirme com o cliente ou consulte o SINTEGRA do estado.",
  },
  {
    question: "O que é a inscrição estadual (IE)?",
    answer:
      "A inscrição estadual é o cadastro da empresa na Secretaria da Fazenda do estado, ligado ao ICMS. Quem vende mercadoria ou presta serviço de transporte interestadual normalmente tem IE ativa. Na NF-e, informar a IE errada ou deixar de informar a IE de um contribuinte gera rejeição da nota.",
  },
  {
    question: "A consulta de CNPJ é gratuita?",
    answer:
      "Sim, a consulta é gratuita e sem cadastro. Os dados vêm de bases públicas da Receita Federal e das Secretarias da Fazenda estaduais. Como são dados públicos, telefone e e-mail podem estar desatualizados — confirme com a empresa antes de usar.",
  },
  {
    question: "Quais dados aparecem na consulta?",
    answer:
      "Razão social, nome fantasia, situação cadastral, data de abertura, natureza jurídica, porte, CNAE principal e secundários, endereço completo, telefone, e-mail, quadro de sócios e as inscrições estaduais com UF e status. Tudo o que você precisa para cadastrar o cliente no emissor.",
  },
  {
    question: "A empresa não tem inscrição estadual. E agora?",
    answer:
      "Empresas de serviço, MEIs de serviço e empresas isentas podem não ter IE. No cadastro do cliente, marque o indicador de IE como isento ou não contribuinte, conforme o caso. Se o cliente vende mercadoria e diz que tem IE, peça o número a ele ou consulte o SINTEGRA da UF dele.",
  },
  {
    question: "Os dados da consulta servem para emitir nota fiscal?",
    answer:
      "Servem para preencher o cadastro do cliente: razão social, endereço, IE e indicador de contribuinte. Com o cadastro certo, a NF-e, a NFC-e e a NFS-e saem sem rejeição. No EmitaGo, você emite os três documentos por R$ 60 por CNPJ/mês, sem fidelidade.",
  },
];

export const Route = createFileRoute("/ferramentas/consulta-cnpj")({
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
      { property: "og:image:alt", content: "EmitaGo — consultar CNPJ grátis com inscrição estadual" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
      {
        name: "twitter:image:alt",
        content: "EmitaGo — consultar CNPJ grátis com inscrição estadual",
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
                name: "Consulta de CNPJ com inscrição estadual, endereço e contatos",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Consulta de CNPJ", item: PAGE_URL },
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
  component: ConsultaCnpjPage,
});

type InscricaoEstadual = { numero: string; uf: string; ativa: boolean };
type Empresa = {
  cnpj: string;
  razaoSocial: string;
  nomeFantasia: string;
  situacao: string;
  dataAbertura: string;
  naturezaJuridica: string;
  porte: string;
  cnaePrincipal: string;
  cnaesSecundarios: string[];
  endereco: string;
  telefone: string;
  email: string;
  socios: string[];
  inscricoes: InscricaoEstadual[];
  fonte: string;
};

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

function formatCnpj(value: string) {
  const d = onlyDigits(value).slice(0, 14);
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function cnpjValido(cnpj: string) {
  if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) return false;
  const calc = (base: string, pesos: number[]) => {
    const soma = base.split("").reduce((acc, n, i) => acc + Number(n) * pesos[i], 0);
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };
  const d1 = calc(cnpj.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const d2 = calc(cnpj.slice(0, 13), [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  return d1 === Number(cnpj[12]) && d2 === Number(cnpj[13]);
}

function formatDate(value?: string) {
  if (!value) return "";
  const [y, m, d] = value.slice(0, 10).split("-");
  return y && m && d ? `${d}/${m}/${y}` : value;
}

async function buscarCnpjWs(cnpj: string): Promise<Empresa> {
  const res = await fetch(`https://publica.cnpj.ws/cnpj/${cnpj}`);
  if (!res.ok) throw new Error(String(res.status));
  const data = await res.json();
  const est = data.estabelecimento ?? {};
  const endereco = [
    [est.tipo_logradouro, est.logradouro].filter(Boolean).join(" "),
    est.numero,
    est.complemento,
    est.bairro,
    [est.cidade?.nome, est.estado?.sigla].filter(Boolean).join("/"),
    est.cep ? `CEP ${String(est.cep).replace(/(\d{5})(\d{3})/, "$1-$2")}` : "",
  ]
    .filter(Boolean)
    .join(", ");
  const telefone = [est.ddd1, est.telefone1].filter(Boolean).join(" ");
  return {
    cnpj,
    razaoSocial: data.razao_social ?? "",
    nomeFantasia: est.nome_fantasia ?? "",
    situacao: est.situacao_cadastral ?? "",
    dataAbertura: formatDate(est.data_inicio_atividade),
    naturezaJuridica: data.natureza_juridica?.descricao ?? "",
    porte: data.porte?.descricao ?? "",
    cnaePrincipal: est.atividade_principal
      ? `${est.atividade_principal.id} — ${est.atividade_principal.descricao}`
      : "",
    cnaesSecundarios: (est.atividades_secundarias ?? []).map(
      (a: { id: string; descricao: string }) => `${a.id} — ${a.descricao}`,
    ),
    endereco,
    telefone,
    email: est.email ?? "",
    socios: (data.socios ?? []).map(
      (s: { nome: string; qualificacao_socio?: { descricao?: string } }) =>
        s.qualificacao_socio?.descricao ? `${s.nome} (${s.qualificacao_socio.descricao.trim()})` : s.nome,
    ),
    inscricoes: (est.inscricoes_estaduais ?? []).map(
      (ie: { inscricao_estadual: string; ativo: boolean; estado?: { sigla?: string } }) => ({
        numero: ie.inscricao_estadual,
        uf: ie.estado?.sigla ?? "",
        ativa: Boolean(ie.ativo),
      }),
    ),
    fonte: "Receita Federal e Secretarias da Fazenda (via CNPJ.ws)",
  };
}

async function buscarBrasilApi(cnpj: string): Promise<Empresa> {
  const res = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`);
  if (!res.ok) throw new Error(String(res.status));
  const data = await res.json();
  const endereco = [
    [data.descricao_tipo_de_logradouro, data.logradouro].filter(Boolean).join(" "),
    data.numero,
    data.complemento,
    data.bairro,
    [data.municipio, data.uf].filter(Boolean).join("/"),
    data.cep ? `CEP ${String(data.cep).replace(/(\d{5})(\d{3})/, "$1-$2")}` : "",
  ]
    .filter(Boolean)
    .join(", ");
  return {
    cnpj,
    razaoSocial: data.razao_social ?? "",
    nomeFantasia: data.nome_fantasia ?? "",
    situacao: data.descricao_situacao_cadastral ?? "",
    dataAbertura: formatDate(data.data_inicio_atividade),
    naturezaJuridica: data.natureza_juridica ?? "",
    porte: data.porte ?? "",
    cnaePrincipal: data.cnae_fiscal
      ? `${data.cnae_fiscal} — ${data.cnae_fiscal_descricao ?? ""}`
      : "",
    cnaesSecundarios: (data.cnaes_secundarios ?? []).map(
      (a: { codigo: number; descricao: string }) => `${a.codigo} — ${a.descricao}`,
    ),
    endereco,
    telefone: data.ddd_telefone_1 ?? "",
    email: data.email ?? "",
    socios: (data.qsa ?? []).map(
      (s: { nome_socio: string; qualificacao_socio?: string }) =>
        s.qualificacao_socio ? `${s.nome_socio} (${s.qualificacao_socio})` : s.nome_socio,
    ),
    inscricoes: [],
    fonte: "Receita Federal (via BrasilAPI)",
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
      className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground transition"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
      {copied ? "Copiado" : "Copiar"}
    </button>
  );
}

function Campo({ label, value, copy }: { label: string; value: string; copy?: boolean }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between gap-3 border-b border-white/5 py-3 last:border-0">
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-foreground">{value}</p>
      </div>
      {copy ? <CopyButton value={value} label={label} /> : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Validador em lote: até 50 CNPJs por vez, de planilha Excel, CSV, PDF ou
// lista colada. A leitura do arquivo acontece no navegador do visitante.
// ---------------------------------------------------------------------------

const LIMITE_LOTE = 50;

type ResultadoLote = {
  cnpj: string;
  razaoSocial: string;
  situacao: string;
  municipio: string;
};

function extrairCnpjs(texto: string): string[] {
  const achados = texto.match(/\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}/g) ?? [];
  const unicos = [...new Set(achados.map(onlyDigits))].filter(cnpjValido);
  return unicos;
}

function carregarScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existente = document.querySelector(`script[src="${src}"]`);
    if (existente) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(src));
    document.head.appendChild(script);
  });
}

async function lerArquivo(file: File): Promise<string> {
  const nome = file.name.toLowerCase();
  if (nome.endsWith(".xlsx") || nome.endsWith(".xls")) {
    await carregarScript("https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js");
    const XLSX = (window as unknown as { XLSX: any }).XLSX;
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: "array" });
    return workbook.SheetNames.map((sheet: string) =>
      XLSX.utils.sheet_to_csv(workbook.Sheets[sheet]),
    ).join("\n");
  }
  if (nome.endsWith(".pdf")) {
    await carregarScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
    const pdfjs = (window as unknown as { pdfjsLib: any }).pdfjsLib;
    pdfjs.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const buffer = await file.arrayBuffer();
    const pdf = await pdfjs.getDocument({ data: buffer }).promise;
    let texto = "";
    for (let pagina = 1; pagina <= pdf.numPages; pagina++) {
      const page = await pdf.getPage(pagina);
      const content = await page.getTextContent();
      texto += content.items.map((item: { str: string }) => item.str).join(" ") + "\n";
    }
    return texto;
  }
  return file.text();
}

function corSituacao(situacao: string) {
  const s = situacao.toLowerCase();
  if (s.includes("ativa")) return "bg-emerald-500/15 text-emerald-300";
  if (s.includes("inapta") || s.includes("suspensa")) return "bg-amber-500/15 text-amber-300";
  return "bg-red-500/15 text-red-300";
}

function ValidadorLote() {
  const [lista, setLista] = useState("");
  const [resultados, setResultados] = useState<ResultadoLote[]>([]);
  const [progresso, setProgresso] = useState("");
  const [erroLote, setErroLote] = useState("");
  const [rodando, setRodando] = useState(false);

  async function validar(cnpjsBrutos: string[]) {
    setErroLote("");
    setResultados([]);
    if (cnpjsBrutos.length === 0) {
      setErroLote("Nenhum CNPJ válido encontrado. Confira o arquivo ou a lista colada.");
      return;
    }
    const cnpjs = cnpjsBrutos.slice(0, LIMITE_LOTE);
    if (cnpjsBrutos.length > LIMITE_LOTE) {
      setErroLote(
        `Encontramos ${cnpjsBrutos.length} CNPJs. O limite é ${LIMITE_LOTE} por vez — validamos os ${LIMITE_LOTE} primeiros. Rode o restante em seguida.`,
      );
    }
    setRodando(true);
    const saida: ResultadoLote[] = [];
    for (let i = 0; i < cnpjs.length; i++) {
      setProgresso(`Consultando ${i + 1} de ${cnpjs.length}…`);
      try {
        const res = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpjs[i]}`);
        if (!res.ok) throw new Error(String(res.status));
        const data = await res.json();
        saida.push({
          cnpj: cnpjs[i],
          razaoSocial: data.razao_social ?? "",
          situacao: data.descricao_situacao_cadastral ?? "—",
          municipio: [data.municipio, data.uf].filter(Boolean).join("/"),
        });
      } catch {
        saida.push({
          cnpj: cnpjs[i],
          razaoSocial: "Não encontrado ou base indisponível",
          situacao: "Não consultado",
          municipio: "",
        });
      }
      setResultados([...saida]);
      await new Promise((r) => setTimeout(r, 250));
    }
    setProgresso("");
    setRodando(false);
  }

  function exportarCsv() {
    const linhas = [
      "CNPJ;Razão social;Situação cadastral;Município/UF",
      ...resultados.map(
        (r) => `${formatCnpj(r.cnpj)};${r.razaoSocial};${r.situacao};${r.municipio}`,
      ),
    ];
    const blob = new Blob(["\uFEFF" + linhas.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "validacao-cnpjs-emitago.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const contagem = resultados.reduce<Record<string, number>>((acc, r) => {
    const chave = r.situacao.toLowerCase().includes("ativa")
      ? "Ativas"
      : r.situacao.toLowerCase().includes("inapta")
        ? "Inaptas"
        : r.situacao.toLowerCase().includes("baixada")
          ? "Baixadas"
          : "Outras";
    acc[chave] = (acc[chave] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
        Validador em lote
      </p>
      <h2 className="mt-2 flex items-center gap-2 text-2xl font-bold text-foreground">
        <ListChecks className="w-6 h-6 text-emerald-400" />
        Empresa ativa, inapta ou baixada? Valide até {LIMITE_LOTE} CNPJs de uma vez
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Suba a planilha de clientes ou fornecedores (Excel, CSV ou PDF) ou cole a lista de CNPJs. O
        site lê o arquivo no seu navegador, consulta a situação cadastral de cada empresa na Receita
        Federal e monta a tabela para exportar em PDF ou CSV. Limite de {LIMITE_LOTE} CNPJs por vez,
        grátis e sem cadastro.
      </p>

      <div className="no-print mt-6 grid gap-4 sm:grid-cols-2">
        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/20 px-5 py-8 text-center transition hover:border-emerald-400/50 hover:bg-white/[0.02]">
          <FileSpreadsheet className="w-8 h-8 text-emerald-400" />
          <span className="text-sm font-semibold text-foreground">
            Subir planilha Excel, CSV ou PDF
          </span>
          <span className="text-xs text-muted-foreground">
            O arquivo é lido no seu navegador e não é enviado para nenhum servidor.
          </span>
          <input
            type="file"
            accept=".xlsx,.xls,.csv,.txt,.pdf"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setErroLote("");
              setProgresso("Lendo o arquivo…");
              try {
                const texto = await lerArquivo(file);
                await validar(extrairCnpjs(texto));
              } catch {
                setProgresso("");
                setErroLote("Não foi possível ler esse arquivo. Tente Excel (.xlsx), CSV ou PDF com texto.");
              }
              e.target.value = "";
            }}
          />
        </label>
        <div className="flex flex-col gap-3">
          <textarea
            value={lista}
            onChange={(e) => setLista(e.target.value)}
            placeholder={"Ou cole os CNPJs aqui, um por linha:\n00.000.000/0001-91\n33.000.167/0001-01"}
            rows={5}
            className="w-full flex-1 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-emerald-400/60 focus:outline-none"
          />
          <button
            type="button"
            disabled={rodando}
            onClick={() => void validar(extrairCnpjs(lista))}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-400 disabled:opacity-60"
          >
            <Upload className="w-4 h-4" />
            {rodando ? "Validando…" : `Validar até ${LIMITE_LOTE} CNPJs`}
          </button>
        </div>
      </div>

      {progresso ? <p className="mt-4 text-sm text-muted-foreground">{progresso}</p> : null}
      {erroLote ? (
        <p className="mt-4 flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
          <TriangleAlert className="mt-0.5 w-4 h-4 shrink-0" />
          {erroLote}
        </p>
      ) : null}

      {resultados.length > 0 ? (
        <div className="print-area mt-6">
          <div className="flex flex-wrap items-center gap-2">
            {Object.entries(contagem).map(([chave, total]) => (
              <span key={chave} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-foreground">
                {chave}: {total}
              </span>
            ))}
          </div>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3 font-medium">CNPJ</th>
                  <th className="px-4 py-3 font-medium">Razão social</th>
                  <th className="px-4 py-3 font-medium">Situação</th>
                  <th className="px-4 py-3 font-medium">Município/UF</th>
                </tr>
              </thead>
              <tbody>
                {resultados.map((r) => (
                  <tr key={r.cnpj} className="border-b border-white/5 last:border-0">
                    <td className="whitespace-nowrap px-4 py-2.5 text-foreground">{formatCnpj(r.cnpj)}</td>
                    <td className="px-4 py-2.5 text-foreground">{r.razaoSocial}</td>
                    <td className="px-4 py-2.5">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${corSituacao(r.situacao)}`}>
                        {r.situacao}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-muted-foreground">{r.municipio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Situação cadastral na Receita Federal via BrasilAPI. Para a inscrição estadual de cada
            empresa, use a consulta individual acima.
          </p>
          <div className="no-print mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/5"
            >
              <Printer className="w-4 h-4" />
              Exportar em PDF
            </button>
            <button
              type="button"
              onClick={exportarCsv}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/5"
            >
              <Download className="w-4 h-4" />
              Baixar CSV (abre no Excel)
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Busca de empresas por nome, CNAE, cidade e estado — pedido de lista
// gratuita (captura de lead): a busca instantânea por nome não existe em
// API gratuita estável, então montamos a lista e enviamos no WhatsApp.
// ---------------------------------------------------------------------------

const UFS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG",
  "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
];

function BuscaEmpresas() {
  const [nome, setNome] = useState("");
  const [cnae, setCnae] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");

  const partes = [
    nome ? `nome/ramo: ${nome}` : "",
    cnae ? `CNAE: ${cnae}` : "",
    cidade ? `cidade: ${cidade}` : "",
    uf ? `estado: ${uf}` : "",
  ].filter(Boolean);
  const mensagem = `Olá, quero a lista gratuita de empresas (${partes.join(", ") || "a definir"}) com CNPJ, inscrição estadual e contatos. Pode me enviar?`;
  const url = `https://wa.me/5554991193146?text=${encodeURIComponent(mensagem)}`;

  const inputClass =
    "w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-emerald-400/60 focus:outline-none";

  return (
    <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
        Buscar empresas
      </p>
      <h2 className="mt-2 text-2xl font-bold text-foreground">
        Procurando empresas por nome, CNAE, cidade ou estado?
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Monte o filtro do seu ramo e da sua região que a gente prepara a lista de empresas com CNPJ,
        inscrição estadual e contatos, e te envia no WhatsApp — grátis. Serve para prospectar
        clientes, achar fornecedores ou mapear concorrentes da sua cidade.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome da empresa ou ramo (ex.: padaria, clínica de estética)"
          className={inputClass}
        />
        <input
          value={cnae}
          onChange={(e) => setCnae(e.target.value)}
          placeholder="CNAE (ex.: 5611-2/01 restaurantes)"
          className={inputClass}
        />
        <input
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
          placeholder="Cidade (ex.: Porto Alegre)"
          className={inputClass}
        />
        <select value={uf} onChange={(e) => setUf(e.target.value)} className={inputClass}>
          <option value="">Estado (UF)</option>
          {UFS.map((sigla) => (
            <option key={sigla} value={sigla} className="bg-[#17152b]">
              {sigla}
            </option>
          ))}
        </select>
      </div>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-400"
      >
        <MessageCircle className="w-4 h-4" />
        Pedir lista gratuita no WhatsApp
      </a>
      <p className="mt-3 text-xs text-muted-foreground">
        Já tem o CNPJ da empresa? Use a consulta individual no topo da página — o resultado sai na
        hora, com a inscrição estadual.
      </p>
    </section>
  );
}

function ConsultaCnpjPage() {
  const [input, setInput] = useState("");
  const [empresa, setEmpresa] = useState<Empresa | null>(null);
  const [erro, setErro] = useState("");
  const [buscando, setBuscando] = useState(false);

  async function consultar() {
    const cnpj = onlyDigits(input);
    setErro("");
    setEmpresa(null);
    if (!cnpjValido(cnpj)) {
      setErro("CNPJ inválido. Confira os 14 dígitos e tente de novo.");
      return;
    }
    setBuscando(true);
    try {
      setEmpresa(await buscarCnpjWs(cnpj));
    } catch {
      try {
        setEmpresa(await buscarBrasilApi(cnpj));
      } catch {
        setErro(
          "Não foi possível consultar agora. O CNPJ pode não existir ou a base pública está limitando consultas — aguarde um minuto e tente de novo.",
        );
      }
    } finally {
      setBuscando(false);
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
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
        EmitaGo Consulta · ferramenta gratuita
      </p>
      <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
        Consultar CNPJ e inscrição estadual grátis, sem captcha
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        A consulta que você fazia no <strong className="text-foreground">SINTEGRA</strong> de cada estado,
        num lugar só: digite o CNPJ e veja razão social, nome fantasia, situação cadastral, endereço,
        telefone, e-mail, CNAE e a <strong className="text-foreground">inscrição estadual</strong> — o dado
        que falta na hora de cadastrar o cliente e emitir a nota. E mais: valide até{" "}
        <strong className="text-foreground">50 CNPJs em lote</strong> subindo sua planilha ou PDF.
      </p>

      <form
        className="mt-8 flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          void consultar();
        }}
      >
        <label className="sr-only" htmlFor="cnpj-input">
          CNPJ da empresa
        </label>
        <input
          id="cnpj-input"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Digite o CNPJ — ex.: 00.000.000/0001-00"
          value={input}
          onChange={(e) => setInput(formatCnpj(e.target.value))}
          className="w-full flex-1 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-base text-foreground placeholder:text-muted-foreground focus:border-emerald-400/60 focus:outline-none"
        />
        <button
          type="submit"
          disabled={buscando}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-7 py-4 text-base font-semibold text-white transition hover:bg-emerald-400 disabled:opacity-60"
        >
          <Search className="w-5 h-5" />
          {buscando ? "Consultando…" : "Consultar CNPJ"}
        </button>
      </form>

      {erro ? (
        <p className="mt-5 flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
          <TriangleAlert className="mt-0.5 w-4 h-4 shrink-0" />
          {erro}
        </p>
      ) : null}

      {empresa ? (
        <section className="print-area mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
                <Building2 className="w-5 h-5 text-emerald-400" />
                {empresa.razaoSocial}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                CNPJ {formatCnpj(empresa.cnpj)}
                {empresa.nomeFantasia ? ` · ${empresa.nomeFantasia}` : ""}
              </p>
            </div>
            {empresa.situacao ? (
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  empresa.situacao.toLowerCase().includes("ativa")
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-amber-500/15 text-amber-300"
                }`}
              >
                {empresa.situacao}
              </span>
            ) : null}
          </div>

          <div className="mt-5 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
              Inscrição estadual
            </p>
            {empresa.inscricoes.length > 0 ? (
              <ul className="mt-2 space-y-2">
                {empresa.inscricoes.map((ie) => (
                  <li key={`${ie.uf}-${ie.numero}`} className="flex flex-wrap items-center gap-3">
                    <span className="text-lg font-bold tracking-wide text-foreground">{ie.numero}</span>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs font-medium text-foreground">
                      {ie.uf}
                    </span>
                    <span className={`text-xs font-medium ${ie.ativa ? "text-emerald-300" : "text-amber-300"}`}>
                      {ie.ativa ? "Ativa" : "Inativa/baixada"}
                    </span>
                    <CopyButton value={ie.numero} label="inscrição estadual" />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1.5 text-sm text-muted-foreground">
                Nenhuma inscrição estadual encontrada para este CNPJ. A empresa pode ser isenta, não
                contribuinte do ICMS ou prestadora de serviço. Se o cliente afirma ter IE, confirme o
                número com ele ou no SINTEGRA da UF.
              </p>
            )}
          </div>

          <div className="mt-2">
            <Campo label="Razão social" value={empresa.razaoSocial} copy />
            <Campo label="Nome fantasia" value={empresa.nomeFantasia} />
            <Campo label="Data de abertura" value={empresa.dataAbertura} />
            <Campo label="Natureza jurídica" value={empresa.naturezaJuridica} />
            <Campo label="Porte" value={empresa.porte} />
            <Campo label="CNAE principal" value={empresa.cnaePrincipal} />
            {empresa.cnaesSecundarios.length > 0 ? (
              <Campo label="CNAEs secundários" value={empresa.cnaesSecundarios.join(" · ")} />
            ) : null}
            <Campo label="Endereço" value={empresa.endereco} copy />
            <Campo label="Telefone" value={empresa.telefone} copy />
            <Campo label="E-mail" value={empresa.email} copy />
            {empresa.socios.length > 0 ? (
              <Campo label="Sócios" value={empresa.socios.join(" · ")} />
            ) : null}
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Fonte: {empresa.fonte}. Dados públicos — telefone e e-mail podem estar desatualizados.
          </p>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            <Printer className="w-4 h-4" />
            Imprimir / salvar PDF do resultado
          </button>

          <div className="no-print mt-6 flex flex-col gap-3 rounded-2xl bg-[#17152b] p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-relaxed text-white">
              <strong>Cadastrou o cliente?</strong> Emita NF-e, NFC-e e NFS-e sem rejeição por{" "}
              <strong>R$ 60 por CNPJ/mês</strong>, sem fidelidade, com suporte humano das 7h à
              meia-noite.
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
      ) : null}

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: FileSearch,
            titulo: "Achar a inscrição estadual",
            texto:
              "O cliente não sabe a IE dele? Consulte pelo CNPJ e copie o número direto para o cadastro, com UF e status.",
          },
          {
            icon: MapPin,
            titulo: "Endereço e contatos",
            texto:
              "Endereço completo, telefone e e-mail registrados na Receita, para preencher o cadastro sem pedir print ao cliente.",
          },
          {
            icon: Users,
            titulo: "Situação e sócios",
            texto:
              "Confira se a empresa está ativa, o CNAE, o porte e quem são os sócios antes de vender ou emitir para ela.",
          },
        ].map((item) => (
          <div key={item.titulo} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <item.icon className="w-6 h-6 text-emerald-400" />
            <h2 className="mt-3 text-base font-semibold text-foreground">{item.titulo}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.texto}</p>
          </div>
        ))}
      </section>

      <ValidadorLote />

      <BuscaEmpresas />

      <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Consulta SINTEGRA
        </p>
        <h2 className="mt-2 text-2xl font-bold text-foreground">
          Veio pelo SINTEGRA? A inscrição estadual está aqui em cima
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          O SINTEGRA é a consulta pública das Secretarias da Fazenda: cada estado tem o seu site, com
          captcha e formulário próprio, e você só descobre a inscrição estadual se já souber em qual
          UF procurar. Nesta página você digita o CNPJ uma vez e recebe a IE com a UF e o status,
          junto com razão social, endereço e contatos da Receita Federal — sem captcha e sem cadastro.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Para a situação fiscal completa do contribuinte no estado (débitos, regime de apuração,
          credenciamento), a fonte oficial continua sendo o{" "}
          <a
            href="https://www.sintegra.gov.br"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-emerald-300 underline-offset-2 hover:underline"
          >
            SINTEGRA oficial (sintegra.gov.br)
          </a>
          . Para cadastrar o cliente e emitir a nota sem rejeição, a consulta acima resolve.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 px-6 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400/10"
        >
          <MessageCircle className="w-4 h-4" />
          Emitir nota com o cadastro certo — falar com o EmitaGo
        </a>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">Perguntas frequentes sobre consulta de CNPJ</h2>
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
        <h2 className="text-xl font-bold text-foreground">Outras ferramentas gratuitas do EmitaGo</h2>
        <div className="mt-4 flex flex-wrap gap-3">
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
