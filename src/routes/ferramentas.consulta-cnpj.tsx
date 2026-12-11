import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  FileSearch,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  TriangleAlert,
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
const PAGE_TITLE = "Consultar CNPJ grátis: inscrição estadual e dados | EmitaGo";
const PAGE_DESCRIPTION =
  "Consulte grátis os dados de qualquer CNPJ: razão social, inscrição estadual, endereço, telefone, e-mail, CNAE e situação na Receita Federal. Ideal para cadastrar cliente e emitir nota sem erro.";

const FAQ = [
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
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
        Ferramenta gratuita
      </p>
      <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
        Consultar CNPJ grátis: inscrição estadual, endereço e contatos
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Digite o CNPJ e veja os dados da empresa na Receita Federal: razão social, nome fantasia,
        situação cadastral, endereço, telefone, e-mail, CNAE e a <strong className="text-foreground">inscrição
        estadual</strong> — o dado que falta na hora de cadastrar o cliente e emitir a nota.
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
        <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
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

          <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-[#17152b] p-5 sm:flex-row sm:items-center sm:justify-between">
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
