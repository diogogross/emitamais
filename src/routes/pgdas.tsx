import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarClock,
  Check,
  FileSearch,
  KeyRound,
  Landmark,
  MessageCircle,
  ReceiptText,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";

// Página premium /pgdas — lista de espera da API gratuita do PGDAS-D
// (Receita Federal, via Receita Integra), disponível a partir de
// 01/02/2027 para a apuração de janeiro/2027. Honestidade primeiro:
// agora é preparação e lista de espera; nenhuma transmissão é prometida
// antes da liberação oficial e NUNCA pedimos credencial, senha ou
// certificado do contador. Cores explícitas (navy/verde/branco) em toda
// a página — nada de token de tema em card branco (lição de 22/12).

const PAGE_URL = "https://www.emitago.com.br/pgdas";
const PAGE_TITLE = "PGDAS-D gratuito para contador: API da Receita em 2027 | EmitaGo";
const PAGE_DESCRIPTION =
  "A Receita Federal liberou a documentação da API gratuita do PGDAS-D: a partir de 01/02/2027 o contador entrega a declaração do Simples, gera o DAS e consulta recibos pela sua credencial do Receita Integra. Entre na lista de espera e prepare o escritório.";

const FONTE_RECEITA =
  "https://www8.receita.fazenda.gov.br/SimplesNacional/Noticias/NoticiaCompleta.aspx?id=3e681201-a3be-4164-8089-d48e0bbf0644";
const FONTE_DOCS = "https://docs-integrarfb.estaleiro.serpro.gov.br/servicos/simples-nacional/pgdasd2027/";

const FAQ = [
  {
    question: "A API do PGDAS-D já está funcionando?",
    answer:
      "Ainda não. A Receita Federal publicou a documentação em 15 de dezembro de 2026, no Receita Integra, e a API fica disponível a partir de 1º de fevereiro de 2027, já para a apuração de janeiro de 2027. Até lá, esta página é lista de espera e preparação do escritório — ninguém transmite declaração por ela antes da liberação oficial.",
  },
  {
    question: "O que a API gratuita do PGDAS-D faz?",
    answer:
      "São três serviços: entregar a declaração mensal do Simples Nacional (PGDAS-D), gerar o DAS para pagamento e consultar a declaração e o recibo já entregues. É a rotina mensal do cliente do Simples saindo do portal manual e entrando no fluxo do escritório.",
  },
  {
    question: "Quem pode usar a API: o contador ou o cliente?",
    answer:
      "Cada contador usa a própria credencial do Receita Integra, e o autor do pedido é o titular dessa credencial. Para declarar pelos clientes, o escritório precisa da procuração eletrônica de cada cliente. Na primeira versão, o contribuinte atendido é só pessoa jurídica (tipo 2).",
  },
  {
    question: "Preciso entregar minha senha ou certificado para entrar na lista de espera?",
    answer:
      "Não — nunca. A lista de espera pede só nome, escritório, WhatsApp, e-mail e quantos clientes do Simples você atende. Credencial do Receita Integra, senha e certificado digital não se compartilham com ninguém, nem com a EmitaGo.",
  },
  {
    question: "Quanto custa para o contador parceiro EmitaGo?",
    answer:
      "A parceria white-label custa R$ 40 por CNPJ/mês para carteiras acima de 5 CNPJs, com o emissor levando a logo do seu escritório, sem fidelidade e com suporte humano das 07h às 00h. O plano regular é R$ 60 por CNPJ/mês, pré-pago e sem fidelidade.",
  },
  {
    question: "O que eu faço agora, antes de 1º de fevereiro de 2027?",
    answer:
      "Três coisas: garanta a credencial do seu escritório no Receita Integra, deixe as procurações eletrônicas dos clientes do Simples em dia e entre na lista de espera desta página. A documentação da API ainda está em construção pela Receita, então quem se prepara agora entra na frente quando liberar.",
  },
];

export const Route = createFileRoute("/pgdas")({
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
      { property: "og:image", content: "https://www.emitago.com.br/images/blog/api-gratuita-pgdas-d-2027.svg" },
      { property: "og:image:width", content: "1600" },
      { property: "og:image:height", content: "900" },
      { property: "og:image:alt", content: "PGDAS-D gratuito para contador: API oficial da Receita Federal a partir de 1º de fevereiro de 2027" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/images/blog/api-gratuita-pgdas-d-2027.svg" },
      { name: "twitter:image:alt", content: "PGDAS-D gratuito para contador: API oficial da Receita Federal a partir de 1º de fevereiro de 2027" },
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
              about: { "@type": "Thing", name: "API gratuita do PGDAS-D para contadores (Receita Federal, 2027)" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "PGDAS-D para contador", item: PAGE_URL },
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
  component: PgdasPage,
});

const SERVICOS = [
  {
    icon: Send,
    titulo: "Entregar a declaração mensal",
    texto:
      "A apuração do mês do cliente do Simples Nacional transmitida pela API, sem abrir o portal cliente por cliente e sem digitar receita por receita na mão.",
  },
  {
    icon: ReceiptText,
    titulo: "Gerar o DAS",
    texto:
      "Depois da entrega, a guia de pagamento sai pelo mesmo fluxo — pronta para enviar ao cliente antes do vencimento, sem voltar ao portal para baixar PDF.",
  },
  {
    icon: FileSearch,
    titulo: "Consultar declaração e recibo",
    texto:
      "Conferência do que já foi entregue: declaração, recibo e situação do mês, para responder o cliente e auditar a carteira sem garimpar tela por tela.",
  },
];

const PASSOS = [
  {
    icon: KeyRound,
    titulo: "Conecte sua credencial do Receita Integra",
    texto:
      "A API é oficial e gratuita, e quem assina o pedido é o titular da credencial: o seu escritório. Nada de senha compartilhada — a credencial é sua e fica com você.",
  },
  {
    icon: Users,
    titulo: "Clientes com procuração eletrônica",
    texto:
      "Cada cliente do Simples que você vai declarar precisa ter procuração eletrônica ativa para o escritório. Na primeira versão, a API atende contribuinte pessoa jurídica (tipo 2).",
  },
  {
    icon: Send,
    titulo: "Transmita em lote e gere o DAS",
    texto:
      "Com a carteira pronta, a rotina do mês vira lote: entrega das declarações, geração dos DAS e consulta dos recibos no mesmo painel, cliente a cliente só na exceção.",
  },
];

const LINHA_DO_TEMPO = [
  {
    data: "15/12/2026",
    titulo: "Documentação publicada",
    texto: "A Receita Federal publicou a documentação da API do PGDAS-D no Receita Integra. Ela ainda está em construção — por isso preparação agora vale ouro.",
    feito: true,
  },
  {
    data: "Agora",
    titulo: "Preparação do escritório",
    texto: "Credencial do Receita Integra ativa, procurações eletrônicas dos clientes do Simples em dia e lista de espera preenchida.",
    feito: false,
  },
  {
    data: "Janeiro/2027",
    titulo: "Primeira apuração atendida",
    texto: "A API nasce já valendo para o período de apuração de janeiro de 2027 — o mês que você fecha em fevereiro.",
    feito: false,
  },
  {
    data: "01/02/2027",
    titulo: "API disponível",
    texto: "Liberação oficial dos três serviços: entregar declaração, gerar DAS e consultar declaração/recibo.",
    feito: false,
  },
  {
    data: "20/02/2027",
    titulo: "Vencimento do DAS de janeiro",
    texto: "Quem estiver pronto transmite a carteira em lote e entrega o DAS ao cliente com folga, sem maratona de portal.",
    feito: false,
  },
];

const CLIENTES_DEMO = [
  { nome: "Loja Exemplo Comércio Ltda", detalhe: "Anexo I · receita do mês conferida", status: "Transmitida", cor: "#15803d", fundo: "#dcfce7", das: "DAS gerado · vence 20/02/2027" },
  { nome: "Clínica Exemplo Saúde Ltda", detalhe: "Anexo III · Fator R conferido", status: "Transmitida", cor: "#15803d", fundo: "#dcfce7", das: "DAS gerado · vence 20/02/2027" },
  { nome: "Oficina Exemplo Peças Ltda", detalhe: "Anexo I · aguardando receita do mês", status: "Pendente", cor: "#b45309", fundo: "#fef3c7", das: "DAS após a transmissão" },
  { nome: "Escritório Exemplo Serviços Ltda", detalhe: "Anexo V · pronta para transmitir", status: "Pronta", cor: "#1d4ed8", fundo: "#dbeafe", das: "DAS após a transmissão" },
];

function useCountdown() {
  const [restante, setRestante] = useState<number | null>(null);
  useEffect(() => {
    const alvo = new Date("2027-02-01T00:00:00-03:00").getTime();
    const tick = () => setRestante(Math.max(0, alvo - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  if (restante === null) return null;
  const dias = Math.floor(restante / 86_400_000);
  const horas = Math.floor((restante % 86_400_000) / 3_600_000);
  const minutos = Math.floor((restante % 3_600_000) / 60_000);
  const segundos = Math.floor((restante % 60_000) / 1000);
  return { dias, horas, minutos, segundos };
}

function PgdasPage() {
  const countdown = useCountdown();
  const [form, setForm] = useState({ nome: "", escritorio: "", whatsapp: "", email: "", clientes: "" });

  const enviarListaEspera = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const linhas = [
      "Olá! Quero entrar na lista de espera do PGDAS-D gratuito para contador (API da Receita, libera 01/02/2027).",
      "",
      `Nome: ${form.nome}`,
      `Escritório: ${form.escritorio || "não informado"}`,
      `WhatsApp: ${form.whatsapp}`,
      `E-mail: ${form.email || "não informado"}`,
      `Clientes no Simples Nacional: ${form.clientes || "não informado"}`,
    ];
    window.open(
      `https://wa.me/5554991193146?text=${encodeURIComponent(linhas.join("\n"))}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const inputClass =
    "w-full rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-base text-[#0b2a4a] placeholder:text-[#64748b] outline-none focus:border-[#16a34a] focus:ring-2 focus:ring-[#bbf7d0]";
  const labelClass = "block text-sm font-semibold text-[#0b2a4a]";

  return (
    <div className="overflow-x-hidden bg-[#071a30] text-white">
      {/* HERO */}
      <section className="relative" style={{ background: "linear-gradient(160deg, #071a30 0%, #0b2a4a 55%, #0a3d2e 130%)" }}>
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-6 md:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#22c55e]/50 bg-[#052e16] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#86efac]">
                <Landmark className="h-3.5 w-3.5" /> API oficial da Receita Federal · libera 01/02/2027
              </p>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl md:text-6xl">
                PGDAS-D <span className="text-[#4ade80]">gratuito</span> para contador
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#dbeafe]">
                A Receita Federal publicou a documentação da API do PGDAS-D no Receita Integra. A partir de{" "}
                <strong className="text-white">1º de fevereiro de 2027</strong>, dá para entregar a declaração do
                Simples, gerar o DAS e consultar recibos dos seus clientes sem maratona de portal. Entre na lista de
                espera e prepare seu escritório desde já.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#lista-de-espera"
                  className="inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-8 py-4 text-base font-bold text-[#052e16] transition hover:bg-[#4ade80]"
                >
                  Entrar na lista de espera <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#como-funciona"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-base font-semibold text-white transition hover:bg-white/10"
                >
                  Como vai funcionar
                </a>
              </div>
              <ul className="mt-8 space-y-2 text-sm text-[#bfdbfe]">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#4ade80]" />
                  Agora é lista de espera e preparação — a API só libera em 01/02/2027, para a apuração de janeiro/2027.
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#4ade80]" />
                  Nunca pedimos sua credencial, senha ou certificado. A credencial do Receita Integra é do seu escritório.
                </li>
              </ul>
            </div>

            {/* MOCKUP DO PAINEL (desenhado em código, dados fictícios) */}
            <div className="relative">
              <div className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between gap-3 bg-[#0b2a4a] px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src="/logo%20transparente%20letra%20braca.png"
                      alt="EmitaGo"
                      width={120}
                      height={36}
                      className="h-9 w-auto object-contain"
                    />
                    <div className="leading-tight">
                      <p className="text-sm font-bold text-white">Painel do contador</p>
                      <p className="text-xs text-[#bfdbfe]">PGDAS-D · competência janeiro/2027</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#f59e0b] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#451a03]">
                    Demonstração
                  </span>
                </div>
                <div className="grid grid-cols-3 divide-x divide-[#e2e8f0] border-b border-[#e2e8f0] bg-[#f8fafc] text-center">
                  <div className="px-2 py-4">
                    <p className="text-2xl font-extrabold text-[#0b2a4a]">42</p>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[#475569]">Clientes no Simples</p>
                  </div>
                  <div className="px-2 py-4">
                    <p className="text-2xl font-extrabold text-[#15803d]">31</p>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[#475569]">Transmitidas</p>
                  </div>
                  <div className="px-2 py-4">
                    <p className="text-2xl font-extrabold text-[#b45309]">11</p>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[#475569]">Pendentes</p>
                  </div>
                </div>
                <ul className="divide-y divide-[#e2e8f0]">
                  {CLIENTES_DEMO.map((cliente) => (
                    <li key={cliente.nome} className="flex items-center justify-between gap-3 px-5 py-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#0b2a4a]">{cliente.nome}</p>
                        <p className="truncate text-xs text-[#475569]">{cliente.detalhe}</p>
                        <p className="mt-0.5 text-xs font-semibold text-[#334155]">{cliente.das}</p>
                      </div>
                      <span
                        className="shrink-0 rounded-full px-3 py-1 text-xs font-bold"
                        style={{ color: cliente.cor, backgroundColor: cliente.fundo }}
                      >
                        {cliente.status}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-[#e2e8f0] bg-[#f8fafc] px-5 py-4">
                  <a
                    href="#lista-de-espera"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#16a34a] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#15803d]"
                  >
                    <Send className="h-4 w-4" /> Transmitir em lote
                  </a>
                  <p className="mt-2 text-center text-[11px] text-[#64748b]">
                    Tela de demonstração com dados fictícios. A transmissão real depende da liberação da API em 01/02/2027.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O QUE A API FAZ */}
      <section className="bg-white text-[#0b2a4a]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#15803d]">Os três serviços oficiais</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight text-[#0b2a4a] md:text-4xl">
            O que a API gratuita do PGDAS-D faz
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#334155]">
            A documentação publicada pela Receita em 15/12/2026 prevê três serviços para a rotina mensal do Simples
            Nacional. É o fim do abre-portal, digita, confere, baixa-guia repetido para cada cliente da carteira.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SERVICOS.map((servico) => (
              <article key={servico.titulo} className="rounded-3xl border border-[#e2e8f0] bg-white p-7 shadow-[0_10px_30px_rgba(11,42,74,0.08)]">
                <span className="inline-flex rounded-2xl bg-[#dcfce7] p-3 text-[#15803d]">
                  <servico.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-[#0b2a4a]">{servico.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">{servico.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMO VAI FUNCIONAR */}
      <section id="como-funciona" className="bg-[#071a30]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4ade80]">Como vai funcionar</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight text-white md:text-4xl">
            Sua credencial, suas procurações, sua carteira em lote
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PASSOS.map((passo, indice) => (
              <article key={passo.titulo} className="rounded-3xl border border-white/15 bg-[#0b2a4a] p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex rounded-2xl bg-[#052e16] p-3 text-[#4ade80]">
                    <passo.icon className="h-6 w-6" />
                  </span>
                  <span className="text-4xl font-extrabold text-[#1e40af]">{String(indice + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">{passo.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#dbeafe]">{passo.texto}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 flex max-w-3xl items-start gap-2 text-sm leading-relaxed text-[#bfdbfe]">
            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#4ade80]" />
            Regras da primeira versão, segundo a documentação oficial: o autor do pedido é o titular da credencial do
            Receita Integra, o contribuinte atendido é pessoa jurídica (tipo 2) e a documentação ainda está em
            construção pela Receita — detalhes podem mudar até a liberação.
          </p>
        </div>
      </section>

      {/* LINHA DO TEMPO + CONTAGEM REGRESSIVA */}
      <section className="bg-[#f1f5f9] text-[#0b2a4a]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#15803d]">
                <CalendarClock className="h-4 w-4" /> Contagem regressiva
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0b2a4a] md:text-4xl">
                Faltam poucos dias para 1º de fevereiro de 2027
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#334155]">
                Quem deixar credencial e procurações prontas em janeiro entra transmitindo em lote já na apuração de
                janeiro. Quem deixar para fevereiro, disputa a fila do portal com todo mundo.
              </p>
              <div className="mt-8 grid max-w-md grid-cols-4 gap-3" aria-label="Tempo restante até 1º de fevereiro de 2027">
                {[
                  { valor: countdown?.dias, rotulo: "dias" },
                  { valor: countdown?.horas, rotulo: "horas" },
                  { valor: countdown?.minutos, rotulo: "min" },
                  { valor: countdown?.segundos, rotulo: "seg" },
                ].map((item) => (
                  <div key={item.rotulo} className="rounded-2xl bg-[#0b2a4a] px-2 py-4 text-center">
                    <p className="text-3xl font-extrabold tabular-nums text-white">
                      {item.valor === undefined ? "--" : String(item.valor).padStart(2, "0")}
                    </p>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-widest text-[#86efac]">{item.rotulo}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm font-semibold text-[#334155]">Liberação oficial da API: 01/02/2027 · apuração de janeiro/2027</p>
            </div>
            <ol className="space-y-4">
              {LINHA_DO_TEMPO.map((marco) => (
                <li key={marco.data} className="flex gap-4 rounded-3xl border border-[#e2e8f0] bg-white p-5 shadow-[0_8px_24px_rgba(11,42,74,0.06)]">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      marco.feito ? "bg-[#16a34a] text-white" : "bg-[#dbeafe] text-[#1d4ed8]"
                    }`}
                  >
                    {marco.feito ? <Check className="h-5 w-5" /> : <CalendarClock className="h-5 w-5" />}
                  </span>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-[#15803d]">{marco.data}</p>
                    <h3 className="mt-1 text-lg font-bold text-[#0b2a4a]">{marco.titulo}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#334155]">{marco.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* LISTA DE ESPERA */}
      <section id="lista-de-espera" className="bg-[#071a30]" style={{ background: "linear-gradient(160deg, #0b2a4a 0%, #071a30 60%, #052e16 140%)" }}>
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4ade80]">Lista de espera</p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white md:text-4xl">
                Prepare seu escritório antes da liberação
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#dbeafe]">
                Preencha e envie pelo WhatsApp: a gente registra seu escritório na lista, avisa quando a API liberar em
                01/02/2027 e ajuda você a deixar credencial do Receita Integra e procurações dos clientes prontas para
                transmitir a apuração de janeiro em lote.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-[#dbeafe]">
                {[
                  "Sem custo para entrar na lista de espera — a API da Receita é gratuita.",
                  "Nenhuma transmissão é prometida antes de 01/02/2027: agora é preparação.",
                  "Não pedimos credencial, senha nem certificado — em nenhum momento.",
                  "Atendimento humano das 07h às 00h, direto com a EmitaGo.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4ade80]" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <form onSubmit={enviarListaEspera} className="rounded-3xl bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:p-8">
              <h3 className="text-xl font-extrabold text-[#0b2a4a]">Entrar na lista de espera do PGDAS-D</h3>
              <p className="mt-1 text-sm text-[#475569]">Ao enviar, o WhatsApp abre com a mensagem pronta. É só confirmar o envio.</p>
              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="pgdas-nome" className={labelClass}>Seu nome *</label>
                  <input
                    id="pgdas-nome"
                    required
                    autoComplete="name"
                    placeholder="Ex.: Maria Silva"
                    value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                    className={`${inputClass} mt-1.5`}
                  />
                </div>
                <div>
                  <label htmlFor="pgdas-escritorio" className={labelClass}>Escritório de contabilidade</label>
                  <input
                    id="pgdas-escritorio"
                    autoComplete="organization"
                    placeholder="Ex.: Silva Contabilidade"
                    value={form.escritorio}
                    onChange={(e) => setForm({ ...form, escritorio: e.target.value })}
                    className={`${inputClass} mt-1.5`}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pgdas-whatsapp" className={labelClass}>WhatsApp com DDD *</label>
                    <input
                      id="pgdas-whatsapp"
                      required
                      type="tel"
                      autoComplete="tel"
                      placeholder="(54) 99999-9999"
                      value={form.whatsapp}
                      onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                      className={`${inputClass} mt-1.5`}
                    />
                  </div>
                  <div>
                    <label htmlFor="pgdas-clientes" className={labelClass}>Clientes no Simples</label>
                    <input
                      id="pgdas-clientes"
                      type="number"
                      min={0}
                      inputMode="numeric"
                      placeholder="Ex.: 35"
                      value={form.clientes}
                      onChange={(e) => setForm({ ...form, clientes: e.target.value })}
                      className={`${inputClass} mt-1.5`}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="pgdas-email" className={labelClass}>E-mail</label>
                  <input
                    id="pgdas-email"
                    type="email"
                    autoComplete="email"
                    placeholder="voce@escritorio.com.br"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`${inputClass} mt-1.5`}
                  />
                </div>
              </div>
              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#16a34a] px-6 py-4 text-base font-bold text-white transition hover:bg-[#15803d]"
              >
                <MessageCircle className="h-5 w-5" /> Enviar pelo WhatsApp
              </button>
              <p className="mt-3 text-center text-xs leading-relaxed text-[#64748b]">
                Lista de espera e preparação. A API oficial da Receita libera em 01/02/2027 — nada é transmitido antes disso.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* PARCERIA WHITE-LABEL */}
      <section className="bg-white text-[#0b2a4a]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6">
          <div className="rounded-[2rem] bg-[#0b2a4a] p-8 text-white sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4ade80]">Enquanto a API não libera</p>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white md:text-4xl">
                  Seus clientes emitindo nota com a sua marca, hoje
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#dbeafe]">
                  Na parceria white-label da EmitaGo, o emissor leva a logo do seu escritório, seus clientes emitem
                  NF-e, NFC-e, NFS-e, CT-e e MDF-e sozinhos e você acompanha a carteira em um só painel — sem virar o
                  suporte de emissão de ninguém.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to="/para-contadores"
                    className="inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-7 py-3.5 text-base font-bold text-[#052e16] transition hover:bg-[#4ade80]"
                  >
                    Conhecer a parceria <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/planos"
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
                  >
                    Ver planos
                  </Link>
                </div>
              </div>
              <div className="rounded-3xl bg-white p-7 text-[#0b2a4a]">
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#15803d]">Parceria white-label</p>
                <p className="mt-3 flex items-baseline gap-1">
                  <span className="text-base font-semibold text-[#475569]">R$</span>
                  <span className="text-6xl font-extrabold leading-none text-[#0b2a4a]">40</span>
                  <span className="text-base font-semibold text-[#475569]">/CNPJ/mês</span>
                </p>
                <p className="mt-2 text-sm text-[#334155]">Para carteiras acima de 5 CNPJs, com a sua logo e sem fidelidade.</p>
                <ul className="mt-5 space-y-2 text-sm text-[#334155]">
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" /> Plano regular: R$ 60/CNPJ/mês, pré-pago, sem fidelidade</li>
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" /> Painel multi-CNPJ para a carteira inteira</li>
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" /> Suporte humano das 07h às 00h</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f1f5f9] text-[#0b2a4a]">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6">
          <h2 className="text-3xl font-extrabold leading-tight text-[#0b2a4a] md:text-4xl">
            Dúvidas sobre a API do PGDAS-D, respondidas
          </h2>
          <div className="mt-8 space-y-4">
            {FAQ.map((item) => (
              <article key={item.question} className="rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-[0_8px_24px_rgba(11,42,74,0.06)]">
                <h3 className="text-lg font-bold text-[#0b2a4a]">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">{item.answer}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-3xl border border-[#bbf7d0] bg-[#f0fdf4] p-6">
            <h3 className="text-base font-bold text-[#14532d]">Fontes oficiais</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={FONTE_RECEITA} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#15803d] underline">
                  Receita Federal — notícia oficial da API do PGDAS-D no Simples Nacional
                </a>
              </li>
              <li>
                <a href={FONTE_DOCS} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#15803d] underline">
                  Documentação da API PGDAS-D 2027 no Receita Integra (Serpro)
                </a>
              </li>
              <li>
                <Link to="/blog/$slug" params={{ slug: "api-gratuita-pgdas-d-2027-contador" }} className="font-semibold text-[#15803d] underline">
                  Matéria completa: API gratuita do PGDAS-D em 2027 — o que faz, quem pode usar e como se preparar
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
