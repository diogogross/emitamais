import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  BadgeX,
  Check,
  Copy,
  Dices,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Validador e gerador de CPF/CNPJ — ferramenta gratuita
//
// Validação e geração rodam 100% no navegador do visitante, só com o
// cálculo dos dígitos verificadores. Nenhum dado é consultado ou enviado.
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20validei%20um%20CPF%2FCNPJ%20no%20site%20e%20quero%20testar%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/validador-cpf-cnpj";
const PAGE_TITLE = "Validador de CPF e CNPJ online + gerador p/ teste | EmitaGo";
const PAGE_DESCRIPTION =
  "Valide CPF e CNPJ online conferindo os dígitos verificadores, formate o número e gere CPF e CNPJ válidos para teste de sistema e formulário. Grátis, sem cadastro e sem consultar base nenhuma.";

const FAQ = [
  {
    question: "Como funciona a validação de CPF e CNPJ?",
    answer:
      "Os dois últimos dígitos do CPF e do CNPJ são dígitos verificadores, calculados a partir dos demais números com uma conta de módulo 11. O validador refaz essa conta: se os dígitos conferem, o número é matematicamente válido; se não conferem, houve erro de digitação ou o número foi inventado sem a conta.",
  },
  {
    question: "Um CPF ou CNPJ válido significa que ele existe?",
    answer:
      "Não. Válido aqui quer dizer apenas que os dígitos verificadores fecham. O número pode nunca ter sido emitido, pode estar cancelado ou pertencer a outra pessoa. Para saber se um CNPJ existe e está ativo, use a nossa consulta de CNPJ, que busca os dados na Receita Federal.",
  },
  {
    question: "Para que serve gerar um CPF ou CNPJ válido?",
    answer:
      "Para teste: preencher formulário em ambiente de homologação, testar cadastro de cliente no sistema, validar máscara e regra de negócio sem usar dado real de ninguém. Os números gerados aqui são fictícios, montados só pela conta dos dígitos verificadores — não pertencem a pessoa ou empresa real e não devem ser usados em documento fiscal.",
  },
  {
    question: "Posso usar o CNPJ gerado para emitir nota de teste?",
    answer:
      "Em ambiente de homologação da SEFAZ, sim: é justamente para isso que ele serve. Em produção, nunca: emitir nota com CNPJ fictício ou de terceiro é irregular. Para emitir de verdade, use o CNPJ da sua empresa, com certificado digital válido.",
  },
  {
    question: "A validação consulta alguma base de dados?",
    answer:
      "Não. A conferência é só matemática e acontece no seu navegador: nenhum número digitado aqui é enviado para servidor nenhum. Por isso o validador não diz nome, situação ou qualquer dado do dono do documento.",
  },
  {
    question: "Por que meu CPF foi recusado se eu digitei certo?",
    answer:
      "Confira se não faltou ou sobrou dígito (CPF tem 11, CNPJ tem 14) e se você não trocou números de lugar — o dígito verificador percebe qualquer troca. Sequências repetidas como 111.111.111-11 passam na conta, mas são consideradas inválidas e também são recusadas aqui.",
  },
];

export const Route = createFileRoute("/ferramentas/validador-cpf-cnpj")({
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
      { property: "og:image", content: "https://www.emitago.com.br/images/ferramentas/validador-cpf-cnpj.webp" },
      { property: "og:image:alt", content: "EmitaGo — validador de CPF e CNPJ online com gerador para teste" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/images/ferramentas/validador-cpf-cnpj.webp" },
      {
        name: "twitter:image:alt",
        content: "EmitaGo — validador de CPF e CNPJ online com gerador para teste",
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
                name: "Validador de CPF e CNPJ pelos dígitos verificadores e gerador de números válidos para teste",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Validador de CPF e CNPJ", item: PAGE_URL },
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
  component: ValidadorCpfCnpjPage,
});

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

function digitoVerificador(base: string, pesos: number[]): number {
  const soma = base.split("").reduce((acc, n, i) => acc + Number(n) * pesos[i], 0);
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

function cpfValido(cpf: string): boolean {
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  const d1 = digitoVerificador(cpf.slice(0, 9), [10, 9, 8, 7, 6, 5, 4, 3, 2]);
  const d2 = digitoVerificador(cpf.slice(0, 10), [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);
  return d1 === Number(cpf[9]) && d2 === Number(cpf[10]);
}

function cnpjValido(cnpj: string): boolean {
  if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) return false;
  const d1 = digitoVerificador(cnpj.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const d2 = digitoVerificador(cnpj.slice(0, 13), [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  return d1 === Number(cnpj[12]) && d2 === Number(cnpj[13]);
}

function formatarCpf(cpf: string): string {
  return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
}

function formatarCnpj(cnpj: string): string {
  return cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
}

function mascararEntrada(valor: string): string {
  const d = onlyDigits(valor).slice(0, 14);
  if (d.length <= 11) {
    return d
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1-$2");
  }
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function gerarCpf(): string {
  let base = "";
  do {
    base = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10)).join("");
  } while (/^(\d)\1+$/.test(base));
  const d1 = digitoVerificador(base, [10, 9, 8, 7, 6, 5, 4, 3, 2]);
  const d2 = digitoVerificador(base + d1, [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]);
  return `${base}${d1}${d2}`;
}

function gerarCnpj(): string {
  let raiz = "";
  do {
    raiz = Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join("");
  } while (/^(\d)\1+$/.test(raiz));
  const base = `${raiz}0001`;
  const d1 = digitoVerificador(base, [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const d2 = digitoVerificador(base + d1, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  return `${base}${d1}${d2}`;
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
      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-xs font-medium text-muted-foreground transition hover:text-foreground"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copiado" : "Copiar"}
    </button>
  );
}

type Resultado = {
  tipo: "CPF" | "CNPJ";
  valido: boolean;
  formatado: string;
  digitos: string;
} | null;

function ValidadorCpfCnpjPage() {
  const [entrada, setEntrada] = useState("");
  const [cpfGerado, setCpfGerado] = useState("");
  const [cnpjGerado, setCnpjGerado] = useState("");

  const resultado: Resultado = useMemo(() => {
    const d = onlyDigits(entrada);
    if (d.length === 11) {
      return { tipo: "CPF", valido: cpfValido(d), formatado: formatarCpf(d), digitos: d };
    }
    if (d.length === 14) {
      return { tipo: "CNPJ", valido: cnpjValido(d), formatado: formatarCnpj(d), digitos: d };
    }
    return null;
  }, [entrada]);

  const digitosDigitados = onlyDigits(entrada).length;

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-20 pt-28 sm:px-6">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Ferramenta gratuita
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Validador de CPF e CNPJ online
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Digite o número e confira na hora se os dígitos verificadores fecham — a mesma conta que o
            sistema faz quando recusa um cadastro. E se precisar de um número válido para testar
            formulário ou homologação, o gerador monta um fictício pra você.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
            A conferência é só matemática, no seu navegador. Nenhuma base é consultada.
          </p>
        </div>
        <img
          src="/images/ferramentas/validador-cpf-cnpj.webp"
          alt="Atendente conferindo um cadastro no tablet durante o atendimento ao cliente"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
          loading="eager"
        />
      </section>

      <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-foreground">Validar CPF ou CNPJ</h2>
        <label className="sr-only" htmlFor="documento-input">
          CPF ou CNPJ para validar
        </label>
        <input
          id="documento-input"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Digite o CPF ou o CNPJ — ex.: 000.000.000-00 ou 00.000.000/0001-00"
          value={entrada}
          onChange={(e) => setEntrada(mascararEntrada(e.target.value))}
          className="mt-4 w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-base text-foreground placeholder:text-muted-foreground focus:border-emerald-400/60 focus:outline-none"
        />

        {resultado ? (
          <div
            className={`mt-5 flex flex-wrap items-center gap-3 rounded-2xl border px-4 py-4 ${
              resultado.valido
                ? "border-emerald-400/30 bg-emerald-400/[0.07]"
                : "border-red-400/30 bg-red-400/[0.07]"
            }`}
          >
            {resultado.valido ? (
              <BadgeCheck className="h-7 w-7 shrink-0 text-emerald-400" />
            ) : (
              <BadgeX className="h-7 w-7 shrink-0 text-red-400" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-base font-bold text-foreground">
                {resultado.tipo} {resultado.valido ? "válido" : "inválido"}
              </p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {resultado.valido
                  ? `${resultado.formatado} — os dígitos verificadores conferem. Isso não garante que o número exista ou esteja ativo.`
                  : `${resultado.formatado} — os dígitos verificadores não fecham. Confira se algum número foi trocado na digitação.`}
              </p>
            </div>
            <CopyButton value={resultado.formatado} label={resultado.tipo} />
          </div>
        ) : digitosDigitados > 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            {digitosDigitados} {digitosDigitados === 1 ? "dígito" : "dígitos"} — CPF tem 11 e CNPJ
            tem 14. Continue digitando para validar.
          </p>
        ) : null}

        {resultado?.tipo === "CNPJ" && resultado.valido ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Quer saber se essa empresa existe e está ativa?{" "}
            <Link
              to="/ferramentas/consulta-cnpj"
              className="font-medium text-emerald-300 underline-offset-2 hover:underline"
            >
              Consulte o CNPJ na Receita Federal
            </Link>
            , com inscrição estadual e endereço.
          </p>
        ) : null}
      </section>

      <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-foreground">Gerador de CPF e CNPJ para teste</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Precisa preencher um cadastro em ambiente de teste sem usar dado de ninguém? Gere um número
          com dígitos verificadores corretos e copie.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              CPF de teste
            </p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="font-mono text-lg font-bold tracking-wide text-foreground">
                {cpfGerado ? formatarCpf(cpfGerado) : "000.000.000-00"}
              </span>
              {cpfGerado ? <CopyButton value={formatarCpf(cpfGerado)} label="CPF gerado" /> : null}
            </div>
            <button
              type="button"
              onClick={() => setCpfGerado(gerarCpf())}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-400"
            >
              <Dices className="h-4 w-4" />
              Gerar CPF válido
            </button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              CNPJ de teste
            </p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="font-mono text-lg font-bold tracking-wide text-foreground">
                {cnpjGerado ? formatarCnpj(cnpjGerado) : "00.000.000/0001-00"}
              </span>
              {cnpjGerado ? <CopyButton value={formatarCnpj(cnpjGerado)} label="CNPJ gerado" /> : null}
            </div>
            <button
              type="button"
              onClick={() => setCnpjGerado(gerarCnpj())}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-400"
            >
              <Dices className="h-4 w-4" />
              Gerar CNPJ válido
            </button>
          </div>
        </div>

        <p className="mt-5 flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Os números gerados são fictícios, criados só pela conta dos dígitos verificadores. Não
          pertencem a pessoa ou empresa real e servem apenas para teste de sistema, formulário e
          homologação — nunca para documento fiscal de verdade.
        </p>
      </section>

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            titulo: "A conta dos dois últimos dígitos",
            texto:
              "CPF e CNPJ terminam com dois dígitos verificadores calculados por módulo 11. É essa conta que denuncia erro de digitação no cadastro.",
          },
          {
            titulo: "Válido não é sinônimo de ativo",
            texto:
              "O validador confere a matemática do número. Existência e situação na Receita são outra história — isso a consulta de CNPJ responde.",
          },
          {
            titulo: "Teste sem dado real",
            texto:
              "Homologação e formulário de teste não precisam do CPF de ninguém. Número gerado aqui passa na validação e não expõe cliente nenhum.",
          },
        ].map((item) => (
          <div key={item.titulo} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-base font-semibold text-foreground">{item.titulo}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.texto}</p>
          </div>
        ))}
      </section>

      <section className="mt-14 flex flex-col gap-4 rounded-3xl bg-[#17152b] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p className="max-w-xl text-sm leading-relaxed text-white">
          <strong>Cadastro conferido, hora de emitir.</strong> NF-e, NFC-e e NFS-e por{" "}
          <strong>R$ 60 por CNPJ/mês</strong> (R$ 40 acima de 5 CNPJs), sem fidelidade e com suporte
          humano das 7h à meia-noite.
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
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">
          Perguntas frequentes sobre validação de CPF e CNPJ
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
            Consulta de CNPJ <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/ferramentas/consulta-cfop"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Consulta de CFOP <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/ferramentas/leitor-xml-nfe"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Leitor de XML da NF-e <ArrowUpRight className="h-4 w-4" />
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
