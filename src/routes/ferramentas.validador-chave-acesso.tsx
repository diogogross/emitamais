import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Barcode,
  Building2,
  CalendarDays,
  Check,
  Copy,
  FileSearch,
  KeyRound,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Validador de chave de acesso — ferramenta gratuita
//
// A chave de acesso tem 44 dígitos e carrega os dados básicos do documento:
// UF, ano/mês de emissão, CNPJ do emitente, modelo, série, número, tipo de
// emissão, código numérico e dígito verificador (módulo 11). A validação é
// feita 100% no navegador do visitante, sem consultar a SEFAZ.
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20validei%20uma%20chave%20de%20acesso%20no%20site%20e%20quero%20testar%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/validador-chave-acesso";
const PAGE_TITLE = "Validar chave de acesso NF-e grátis: 44 dígitos | EmitaGo";
const PAGE_DESCRIPTION =
  "Valide a chave de acesso da NF-e, NFC-e, CT-e ou MDF-e grátis: confira o dígito verificador dos 44 dígitos e descubra UF, CNPJ do emitente, modelo, série, número e mês de emissão.";

const FAQ = [
  {
    question: "Onde fica a chave de acesso no DANFE?",
    answer:
      "No topo do DANFE, logo abaixo do código de barras, em grupos de 4 dígitos. É a sequência de 44 números que identifica a NF-e. Na NFC-e (cupom), a chave fica no rodapé do DANFE NFC-e, junto do QR Code. No CT-e e no MDF-e, fica no DACTE e no DAMDFE, também abaixo do código de barras.",
  },
  {
    question: "A chave deu inválida. O que fazer?",
    answer:
      "Primeiro confira se você copiou os 44 dígitos sem trocar nenhum número — um dígito errado já reprova o dígito verificador. Se a chave veio de um DANFE impresso, compare com o XML da nota, que é o documento oficial. Se mesmo assim não validar, a nota pode ter sido emitida em contingência ou o documento pode ser falso: peça o XML ao emitente e consulte a chave no portal da SEFAZ do estado.",
  },
  {
    question: "Dá para consultar a nota só com a chave de acesso?",
    answer:
      "Sim. Com a chave você consulta a NF-e no Portal Nacional (nfe.fazenda.gov.br) e vê emitente, destinatário, valores e situação (autorizada, cancelada ou denegada). Esta ferramenta valida a estrutura da chave e mostra os dados embutidos nela, sem precisar de certificado digital nem captcha.",
  },
  {
    question: "Qual a diferença entre a chave da NF-e, da NFC-e e do CT-e?",
    answer:
      "A estrutura é a mesma (44 dígitos), o que muda é o modelo: 55 é NF-e, 65 é NFC-e, 57 é CT-e, 58 é MDF-e e 67 é CT-e OS. O validador identifica o modelo automaticamente e mostra de qual documento é a chave.",
  },
  {
    question: "O que significa cada parte dos 44 dígitos?",
    answer:
      "Os 2 primeiros são o código da UF, depois vêm ano e mês de emissão (4), CNPJ do emitente (14), modelo do documento (2), série (3), número da nota (9), tipo de emissão (1), código numérico aleatório (8) e o dígito verificador final (1), calculado por módulo 11.",
  },
  {
    question: "Chave válida significa que a nota está autorizada?",
    answer:
      "Não necessariamente. A validação confirma que a chave foi montada corretamente e o dígito verificador fecha. A situação real da nota (autorizada, cancelada, denegada ou em contingência) só aparece na consulta à SEFAZ. Se você emite pelo EmitaGo, a situação de cada nota fica visível no painel, sem precisar consultar chave por chave.",
  },
];

export const Route = createFileRoute("/ferramentas/validador-chave-acesso")({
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
        content: "https://www.emitago.com.br/images/ferramentas/validador-chave-acesso.webp",
      },
      { property: "og:image:alt", content: "Conferindo uma nota fiscal impressa na mesa do escritório" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      {
        name: "twitter:image",
        content: "https://www.emitago.com.br/images/ferramentas/validador-chave-acesso.webp",
      },
      {
        name: "twitter:image:alt",
        content: "Conferindo uma nota fiscal impressa na mesa do escritório",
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
                name: "Validação da chave de acesso de 44 dígitos da NF-e, NFC-e, CT-e e MDF-e",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Validador de chave de acesso", item: PAGE_URL },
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
  component: ValidadorChaveAcessoPage,
});

const UFS: Record<string, string> = {
  "11": "RO — Rondônia",
  "12": "AC — Acre",
  "13": "AM — Amazonas",
  "14": "RR — Roraima",
  "15": "PA — Pará",
  "16": "AP — Amapá",
  "17": "TO — Tocantins",
  "21": "MA — Maranhão",
  "22": "PI — Piauí",
  "23": "CE — Ceará",
  "24": "RN — Rio Grande do Norte",
  "25": "PB — Paraíba",
  "26": "PE — Pernambuco",
  "27": "AL — Alagoas",
  "28": "SE — Sergipe",
  "29": "BA — Bahia",
  "31": "MG — Minas Gerais",
  "32": "ES — Espírito Santo",
  "33": "RJ — Rio de Janeiro",
  "35": "SP — São Paulo",
  "41": "PR — Paraná",
  "42": "SC — Santa Catarina",
  "43": "RS — Rio Grande do Sul",
  "50": "MS — Mato Grosso do Sul",
  "51": "MT — Mato Grosso",
  "52": "GO — Goiás",
  "53": "DF — Distrito Federal",
};

const MODELOS: Record<string, string> = {
  "55": "NF-e — Nota Fiscal Eletrônica",
  "65": "NFC-e — Nota Fiscal de Consumidor Eletrônica",
  "57": "CT-e — Conhecimento de Transporte Eletrônico",
  "58": "MDF-e — Manifesto Eletrônico de Documentos Fiscais",
  "67": "CT-e OS — Conhecimento de Transporte Eletrônico para Outros Serviços",
  "59": "CF-e SAT — Cupom Fiscal Eletrônico",
};

const TIPOS_EMISSAO: Record<string, string> = {
  "1": "Normal",
  "2": "Contingência FS (formulário de segurança)",
  "3": "Contingência SCAN",
  "4": "Contingência DPEC",
  "5": "Contingência FS-DA",
  "6": "Contingência SVC-AN",
  "7": "Contingência SVC-RS",
  "9": "Contingência off-line (NFC-e)",
};

const MESES = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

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

function formatarChave(chave: string) {
  return chave.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function digitoVerificador(base43: string) {
  let soma = 0;
  let peso = 2;
  for (let i = base43.length - 1; i >= 0; i--) {
    soma += Number(base43[i]) * peso;
    peso = peso === 9 ? 2 : peso + 1;
  }
  const resto = soma % 11;
  return resto === 0 || resto === 1 ? 0 : 11 - resto;
}

type Resultado = {
  valida: boolean;
  motivo: string;
  chave: string;
  uf: string;
  emissao: string;
  cnpj: string;
  modelo: string;
  serie: string;
  numero: string;
  tipoEmissao: string;
  codigoNumerico: string;
  dv: string;
};

function analisarChave(entrada: string): Resultado {
  const chave = onlyDigits(entrada);
  const base: Resultado = {
    valida: false,
    motivo: "",
    chave,
    uf: "",
    emissao: "",
    cnpj: "",
    modelo: "",
    serie: "",
    numero: "",
    tipoEmissao: "",
    codigoNumerico: "",
    dv: "",
  };
  if (chave.length !== 44) {
    return {
      ...base,
      motivo: `A chave tem ${chave.length} dígitos — o correto são 44. Confira se não faltou ou sobrou número ao copiar do DANFE.`,
    };
  }
  const codigoUf = chave.slice(0, 2);
  const ano = chave.slice(2, 4);
  const mes = Number(chave.slice(4, 6));
  const cnpj = chave.slice(6, 20);
  const modelo = chave.slice(20, 22);
  const serie = chave.slice(22, 25);
  const numero = chave.slice(25, 34);
  const tipoEmissao = chave.slice(34, 35);
  const codigoNumerico = chave.slice(35, 43);
  const dv = chave.slice(43, 44);

  const preenchido: Resultado = {
    ...base,
    uf: UFS[codigoUf] ?? `Código ${codigoUf} (não é uma UF conhecida)`,
    emissao:
      mes >= 1 && mes <= 12 ? `${MESES[mes - 1]} de 20${ano}` : `Mês ${chave.slice(4, 6)}/20${ano} (mês inválido)`,
    cnpj: formatCnpj(cnpj),
    modelo: MODELOS[modelo] ?? `Modelo ${modelo} (não reconhecido)`,
    serie: String(Number(serie)),
    numero: String(Number(numero)),
    tipoEmissao: TIPOS_EMISSAO[tipoEmissao] ?? `Tipo ${tipoEmissao} (não reconhecido)`,
    codigoNumerico,
    dv,
  };

  if (!UFS[codigoUf]) {
    return { ...preenchido, motivo: `O código de UF "${codigoUf}" não existe. Provavelmente algum dígito foi copiado errado.` };
  }
  if (mes < 1 || mes > 12) {
    return { ...preenchido, motivo: "O mês de emissão embutido na chave é inválido. Confira os dígitos copiados." };
  }
  if (!MODELOS[modelo]) {
    return { ...preenchido, motivo: `O modelo "${modelo}" não é NF-e, NFC-e, CT-e, MDF-e, CT-e OS nem CF-e SAT. Confira a chave.` };
  }
  const dvEsperado = digitoVerificador(chave.slice(0, 43));
  if (dvEsperado !== Number(dv)) {
    return {
      ...preenchido,
      motivo: `Dígito verificador não fecha: o último dígito deveria ser ${dvEsperado} e veio ${dv}. Algum número foi trocado na cópia — ou a chave não é verdadeira.`,
    };
  }
  return {
    ...preenchido,
    valida: true,
    motivo: "Estrutura correta e dígito verificador conferindo. Para saber se a nota está autorizada ou cancelada, consulte a chave no portal da SEFAZ.",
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

function ValidadorChaveAcessoPage() {
  const [input, setInput] = useState("");
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const digitos = onlyDigits(input).length;

  function validar() {
    setResultado(analisarChave(input));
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

      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Ferramenta gratuita
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Validar chave de acesso da NF-e grátis
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Cole os <strong className="text-foreground">44 dígitos</strong> da chave de acesso e confira na
            hora se ela é verdadeira: o validador confere o dígito verificador e destrincha UF, CNPJ do
            emitente, modelo do documento, série, número e mês de emissão. Serve para NF-e, NFC-e, CT-e,
            MDF-e e CT-e OS, sem captcha e sem certificado.
          </p>
        </div>
        <img
          src="/images/ferramentas/validador-chave-acesso.webp"
          alt="Pessoa conferindo uma nota fiscal impressa ao lado do notebook e da calculadora"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
          loading="eager"
        />
      </div>

      <form
        className="mt-10"
        onSubmit={(e) => {
          e.preventDefault();
          validar();
        }}
      >
        <label className="text-sm font-medium text-foreground" htmlFor="chave-input">
          Chave de acesso (44 dígitos)
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id="chave-input"
            inputMode="numeric"
            autoComplete="off"
            placeholder="Cole a chave aqui — pode vir com espaços, como no DANFE"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full flex-1 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 font-mono text-sm tracking-wide text-foreground placeholder:font-sans placeholder:text-muted-foreground focus:border-emerald-400/60 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-7 py-4 text-base font-semibold text-white transition hover:bg-emerald-400"
          >
            <KeyRound className="w-5 h-5" />
            Validar chave
          </button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {digitos > 0 ? `${digitos} de 44 dígitos digitados.` : "A chave fica no topo do DANFE, abaixo do código de barras."}
        </p>
      </form>

      {resultado ? (
        <section className="print-area mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
              {resultado.valida ? (
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
              ) : (
                <TriangleAlert className="w-6 h-6 text-amber-400" />
              )}
              {resultado.valida ? "Chave válida" : "Chave inválida"}
            </h2>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                resultado.valida ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"
              }`}
            >
              {resultado.valida ? "Dígito verificador OK" : "Confira os dígitos"}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{resultado.motivo}</p>

          {resultado.chave.length === 44 ? (
            <>
              <div className="mt-5 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.06] px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                  Chave de acesso
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                  <span className="break-all font-mono text-sm font-bold tracking-wide text-foreground sm:text-base">
                    {formatarChave(resultado.chave)}
                  </span>
                  <span className="no-print">
                    <CopyButton value={resultado.chave} label="chave de acesso" />
                  </span>
                </div>
              </div>

              <div className="mt-2">
                <Campo label="Documento" value={resultado.modelo} />
                <Campo label="UF de emissão" value={resultado.uf} />
                <Campo label="Mês de emissão" value={resultado.emissao} />
                <Campo label="CNPJ do emitente" value={resultado.cnpj} copy />
                <Campo label="Série" value={resultado.serie} />
                <Campo label="Número da nota" value={resultado.numero} />
                <Campo label="Tipo de emissão" value={resultado.tipoEmissao} />
                <Campo label="Código numérico" value={resultado.codigoNumerico} />
                <Campo label="Dígito verificador" value={resultado.dv} />
              </div>
            </>
          ) : null}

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
              <strong>Emitindo nota e conferindo chave na mão?</strong> No EmitaGo a situação de cada
              NF-e, NFC-e e CT-e fica no painel, por <strong>R$ 60 por CNPJ/mês</strong>, sem fidelidade.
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
            icon: Barcode,
            titulo: "Onde achar a chave",
            texto:
              "No DANFE ela fica no topo, abaixo do código de barras, em grupos de 4 dígitos. Na NFC-e, no rodapé do cupom, junto do QR Code.",
          },
          {
            icon: Building2,
            titulo: "Quem emitiu a nota",
            texto:
              "A chave carrega o CNPJ do emitente e a UF. Cole aqui e descubra de quem é a nota antes de lançar no seu sistema.",
          },
          {
            icon: CalendarDays,
            titulo: "Quando foi emitida",
            texto:
              "Ano e mês de emissão, série e número vêm embutidos nos 44 dígitos — útil para conferir nota de fornecedor e de transporte.",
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
        <h2 className="text-2xl font-bold text-foreground">Como a chave de acesso é montada</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Toda NF-e, NFC-e, CT-e e MDF-e tem uma chave de 44 dígitos que funciona como a identidade do
          documento. Ela é formada por UF (2 dígitos), ano e mês de emissão (4), CNPJ do emitente (14),
          modelo (2), série (3), número (9), tipo de emissão (1), um código numérico aleatório (8) e o
          dígito verificador (1), calculado por módulo 11 sobre os 43 primeiros.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          É esse dígito final que permite conferir a chave sem internet: se qualquer número for trocado
          na cópia, a conta não fecha. Por isso o validador pega erro de digitação e chave inventada na
          hora. Para a situação oficial da nota — autorizada, cancelada ou denegada — a consulta é no
          portal da SEFAZ com a chave em mãos.
        </p>
        <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="mt-0.5 w-4 h-4 shrink-0 text-emerald-400" />
          Recebeu uma nota de fornecedor e quer saber quem é a empresa? Pegue o CNPJ do resultado e
          consulte na nossa{" "}
          <Link to="/ferramentas/consulta-cnpj" className="font-medium text-emerald-300 underline-offset-2 hover:underline">
            consulta de CNPJ com inscrição estadual
          </Link>
          .
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">Perguntas frequentes sobre a chave de acesso</h2>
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
