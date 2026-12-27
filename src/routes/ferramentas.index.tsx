import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";

// Hub das ferramentas gratuitas — página de entrada única para busca, IA e
// compartilhamento (DM/grupos). Cada ferramenta já tem CTA próprio de
// WhatsApp com a origem na mensagem; aqui a copy é segmentada:
// usuário final (R$ 60/CNPJ) × contador/parceria (white-label R$ 40/CNPJ
// acima de 5). Preços exatos, sem prometer material que não existe.

const PAGE_URL = "https://www.emitago.com.br/ferramentas";
const PAGE_TITLE = "Ferramentas fiscais gratuitas para MEI e empresas | EmitaGo";
const PAGE_DESCRIPTION =
  "16 ferramentas fiscais gratuitas e sem cadastro: rejeições SEFAZ, calculadoras de salário/férias/13º/preço, tabelas INSS/IRRF/Simples 2026, teto do MEI, consulta de CNPJ e CFOP e mais.";

const WHATSAPP_FINAL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20usei%20as%20ferramentas%20gratuitas%20do%20site%20e%20quero%20emitir%20minhas%20notas%20com%20o%20EmitaGo.";
const WHATSAPP_PARCEIRO =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20sou%20contador%2Fassessoria%2C%20vi%20as%20ferramentas%20gratuitas%20do%20site%20e%20quero%20conhecer%20a%20parceria%20white-label%20do%20EmitaGo.";

const GRUPOS = [
  {
    titulo: "Para MEI e prestador de serviço",
    descricao: "Controle o limite, cobre e documente o serviço sem pagar nada.",
    ferramentas: [
      { nome: "Calculadora do teto do MEI", to: "/ferramentas/teto-mei", desc: "Quanto falta para o teto de R$ 110 mil em 2027 e o risco de desenquadramento." },
      { nome: "Recibo e ordem de serviço", to: "/ferramentas/recibo-ordem-servico", desc: "Gerador de recibo em PDF e ordem de serviço, grátis." },
      { nome: "Gerador de QR Code Pix", to: "/ferramentas/gerador-qr-code-pix", desc: "Pix copia e cola grátis, com ou sem valor." },
      { nome: "Validador de CPF e CNPJ", to: "/ferramentas/validador-cpf-cnpj", desc: "Confira os dígitos verificadores antes de emitir." },
    ],
  },
  {
    titulo: "Para empresa que emite nota",
    descricao: "Confira cliente, código e documento antes de transmitir — nota rejeitada custa tempo.",
    ferramentas: [
      { nome: "Consulta de CNPJ e SINTEGRA", to: "/ferramentas/consulta-cnpj", desc: "Inscrição estadual, endereço e validador em lote." },
      { nome: "Consulta de códigos fiscais", to: "/ferramentas/consulta-codigos", desc: "NBS, NCM, LC 116, cIndOp e cClassTrib com busca." },
      { nome: "Consulta de CFOP", to: "/ferramentas/consulta-cfop", desc: "Tabela de CFOP com busca por código ou operação." },
      { nome: "Validador de chave de acesso", to: "/ferramentas/validador-chave-acesso", desc: "Confira os 44 dígitos da NF-e, NFC-e e CT-e." },
      { nome: "Conversor XML para PDF", to: "/ferramentas/conversor-xml-pdf", desc: "DANFE, DANFSe, DACTE e DAMDFE oficiais, imagem para PDF e juntar PDFs." },
      { nome: "Leitor de XML da NF-e", to: "/ferramentas/leitor-xml-nfe", desc: "Abra o XML e veja a nota organizada." },
    ],
  },
  {
    titulo: "Trabalho, imposto e nota rejeitada",
    descricao: "Salário, férias, 13º, preço com imposto e o código do erro da SEFAZ, com as tabelas oficiais de 2026.",
    ferramentas: [
      { nome: "Busca de rejeição/erro SEFAZ", to: "/blog/rejeicoes-sefaz", desc: "Código 204, 539, 684, 778 e mais: causa e passo a passo." },
      { nome: "Calculadoras: salário, férias, 13º e preço", to: "/blog/calculadoras", desc: "INSS/IRRF 2026 com isenção até R$ 5.000 e memória de cálculo." },
      { nome: "Tabelas INSS, IRRF e Simples 2026", to: "/blog/tabelas-inss-irrf-simples", desc: "Faixas oficiais vigentes com fonte e vigência." },
      { nome: "Indicadores oficiais (Selic, IPCA, PTAX)", to: "/blog/indicadores", desc: "Direto do Banco Central, com gráficos de 12 meses." },
    ],
  },
  {
    titulo: "Reforma tributária e Simples Nacional",
    descricao: "Simule o que muda em 2027 antes de virar multa ou imposto a mais.",
    ferramentas: [
      { nome: "Calculadora IBS e CBS", to: "/ferramentas/calculadora-ibs-cbs", desc: "Simule o imposto da reforma tributária na sua operação." },
      { nome: "Alíquota do Simples Nacional", to: "/ferramentas/aliquota-simples-nacional", desc: "Alíquota efetiva e DAS estimado por anexo." },
      { nome: "Multa por cancelar nota em 2027", to: "/ferramentas/multa-cancelamento-nota", desc: "Simule os 33% e 66% e veja os prazos de cancelamento." },
    ],
  },
] as const;

const FAQ = [
  {
    question: "As ferramentas fiscais do EmitaGo são gratuitas mesmo?",
    answer:
      "Sim. As 16 ferramentas desta página são gratuitas e não pedem cadastro: busca de rejeições SEFAZ, calculadoras de salário líquido, férias, 13º e preço de venda, tabelas INSS/IRRF/Simples 2026, calculadora do teto do MEI, consulta de CNPJ, CFOP e códigos fiscais, validador de chave de acesso e de CPF/CNPJ, leitor de XML, gerador de Pix e de recibo, calculadora IBS/CBS, alíquota do Simples e simulador de multa de cancelamento.",
  },
  {
    question: "Preciso ser cliente do EmitaGo para usar?",
    answer:
      "Não. Qualquer MEI, prestador de serviço, empresa ou contador pode usar as ferramentas. Quem quiser emitir as notas no sistema paga R$ 60 por CNPJ/mês até 5 CNPJs, com documentos ilimitados no mês pago, sem fidelidade — a EmitaGo cadastra a empresa e o cliente só emite, no computador, celular ou maquininha.",
  },
  {
    question: "Contador pode indicar as ferramentas para os clientes?",
    answer:
      "Pode, e é um bom jeito de ajudar o cliente sem custo. Para emitir as notas dos clientes com a própria marca, a parceria white-label custa R$ 40 por CNPJ/mês acima de 5 CNPJs, sem fidelidade, com suporte humano das 07h às 00h.",
  },
  {
    question: "Quanto custa emitir nota fiscal no EmitaGo?",
    answer:
      "R$ 60 por CNPJ/mês até 5 CNPJs, com documentos ilimitados no mês pago (NF-e, NFC-e, NFS-e, CT-e, MDF-e). O CIOT é separado, R$ 1,50 por emissão. O certificado digital A1 custa R$ 129,90 por 12 meses, com emissão online por vídeo.",
  },
];

export const Route = createFileRoute("/ferramentas/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "EmitaGo" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:image", content: "https://www.emitago.com.br/og-emita.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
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
            },
            {
              "@type": "ItemList",
              name: "Ferramentas fiscais gratuitas do EmitaGo",
              numberOfItems: GRUPOS.reduce((total, grupo) => total + grupo.ferramentas.length, 0),
              itemListElement: GRUPOS.flatMap((grupo) => grupo.ferramentas).map((ferramenta, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: ferramenta.nome,
                url: `https://www.emitago.com.br${ferramenta.to}`,
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Ferramentas gratuitas", item: PAGE_URL },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: FerramentasPage,
});

function FerramentasPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-20 pt-28 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
        Ferramentas gratuitas · sem cadastro
      </p>
      <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
        Ferramentas fiscais gratuitas para MEI, empresa e contador
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
        São <strong className="text-foreground">16 ferramentas gratuitas e sem cadastro</strong> para
        resolver a dúvida fiscal do dia a dia: teto do MEI, consulta de CNPJ e CFOP, validador de chave
        de acesso, leitor de XML, calculadora IBS/CBS e alíquota do Simples Nacional. Use quantas vezes
        precisar — e, quando for emitir a nota, o EmitaGo cadastra sua empresa e você só emite.
      </p>

      {GRUPOS.map((grupo) => (
        <section key={grupo.titulo} className="mt-12">
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">{grupo.titulo}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{grupo.descricao}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {grupo.ferramentas.map((ferramenta) => (
              <Link
                key={ferramenta.to}
                to={ferramenta.to}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-emerald-400/40 hover:bg-white/[0.05]"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="font-semibold text-foreground">{ferramenta.nome}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-emerald-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                  {ferramenta.desc}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <section className="mt-14 rounded-3xl border border-emerald-400/25 bg-emerald-400/[0.06] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Novidade para contador · libera 01/02/2027
        </p>
        <h2 className="mt-2 text-xl font-bold text-foreground sm:text-2xl">
          PGDAS-D gratuito para contador: API oficial da Receita
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          A Receita Federal publicou a documentação da API do PGDAS-D: a partir de 1º de fevereiro de 2027,
          entregar a declaração do Simples, gerar o DAS e consultar recibos dos clientes pela sua credencial do
          Receita Integra. Agora é lista de espera e preparação do escritório.
        </p>
        <Link
          to="/pgdas"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
        >
          Entrar na lista de espera <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>

      <section className="mt-14 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-emerald-400/25 bg-emerald-400/[0.06] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-foreground">Você emite as suas notas?</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> R$ 60/CNPJ/mês até 5 CNPJs, documentos ilimitados no mês pago</li>
            <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> NF-e, NFC-e, NFS-e, CT-e e MDF-e no computador, celular e maquininha</li>
            <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> A EmitaGo cadastra, você só emite — suporte humano das 07h às 00h</li>
          </ul>
          <a
            href={WHATSAPP_FINAL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
          >
            <MessageCircle className="h-4 w-4" /> Começar pelo WhatsApp
          </a>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-foreground">Você é contador ou assessoria?</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> Parceria white-label: R$ 40/CNPJ/mês acima de 5 CNPJs, com a sua logo</li>
            <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> Painel multi-CNPJ para os seus clientes emitirem sozinhos</li>
            <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /> Sem fidelidade e suporte humano das 07h às 00h</li>
          </ul>
          <a
            href={WHATSAPP_PARCEIRO}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4" /> Conhecer a parceria
          </a>
        </div>
      </section>

      <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Guias e serviços oficiais do governo</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Precisa emitir a guia DAS do MEI ou do Simples, entrar no e-CAC ou abrir MEI? Veja os{" "}
          <Link to="/blog/guias-oficiais" className="font-semibold text-emerald-400 underline">
            links oficiais do governo, sem golpe
          </Link>
          , os{" "}
          <Link to="/blog/servicos" className="font-semibold text-emerald-400 underline">
            serviços de contadores por cidade
          </Link>{" "}
          e os{" "}
          <Link to="/blog/profissoes" className="font-semibold text-emerald-400 underline">
            guias de nota fiscal por profissão
          </Link>{" "}
          no portal EmitaGo.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">Perguntas frequentes</h2>
        <div className="mt-5 space-y-4">
          {FAQ.map((item) => (
            <div key={item.question} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="font-semibold text-foreground">{item.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
