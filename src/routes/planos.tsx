import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowLeft,
  Check,
  FileText,
  Wallet,
  LayoutDashboard,
  Headphones,
  BadgeCheck,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20conhecer%20os%20planos%20do%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/planos";
const PAGE_TITLE = "Planos e Preços do EmitaGo a partir de R$ 60/CNPJ | EmitaGo";
const PAGE_DESCRIPTION =
  "Planos do EmitaGo: R$ 60 por CNPJ/mês até 5 CNPJs e R$ 40 por CNPJ/mês acima de 5. Pré-pago, sem fidelidade, sem taxa de implementação e emissão ilimitada no mês pago.";

const PLAN_PERKS = [
  "Documentos fiscais: NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e NFP-e, além de recursos relacionados ao CIOT",
  "Emissão ilimitada de notas no mês pago para cada CNPJ ativo",
  "Gerenciamento de múltiplos CNPJs no mesmo painel, com cobrança individual por CNPJ ativo",
  "Modelo pré-pago: pague apenas pelos meses em que precisar emitir",
  "Sem fidelidade e sem multa por cancelamento",
  "Sem taxa de implementação",
  "PDV online integrado",
  "Atualizações fiscais e suporte conforme as condições do plano",
];

const CERT_PERKS = [
  "Certificado Digital A1 PJ ou PF",
  "Ganhe o 1º mês grátis do EmitaGo",
  "Validade de 12 meses",
  "Emissão 100% online, sem sair de casa",
  "Compatível com NFe, NFCe, NFSe, CTe e MDFe",
  "Suporte especializado na instalação",
];

const FAQ = [
  {
    question: "Quanto custa o EmitaGo?",
    answer:
      "R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs e R$ 40,00 por CNPJ ativo/mês acima de 5 CNPJs. O pagamento é antecipado por mês de uso; no mês pago, a emissão é ilimitada para aquele CNPJ, sem fidelidade.",
  },
  {
    question: "Como funciona o modelo pré-pago?",
    answer:
      "Você paga antecipadamente pelo mês em que precisar usar cada CNPJ. Nos meses em que não precisar emitir, não é necessário pagar pelo uso daquele CNPJ, conforme as condições comerciais contratadas. Não há cobrança automática recorrente nem necessidade de cartão de crédito.",
  },
  {
    question: "Posso gerenciar vários CNPJs no mesmo painel?",
    answer:
      "Sim. Você pode gerenciar múltiplos CNPJs no mesmo painel. A cobrança é individual por CNPJ ativo em cada mês de uso.",
  },
  {
    question: "Há taxa de implementação ou fidelidade?",
    answer: "Não cobramos taxa de implementação e não há fidelidade nem multa por cancelamento.",
  },
  {
    question: "O que está incluído no plano?",
    answer:
      "Emissão de NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e NFP-e, além de recursos relacionados ao CIOT, conforme a operação e a disponibilidade da integração. O plano inclui ainda PDV online integrado e gerenciamento de múltiplos CNPJs no mesmo painel.",
  },
  {
    question: "Como funciona o combo com o Certificado Digital A1?",
    answer:
      "O Certificado Digital A1 para CPF ou CNPJ custa R$ 129,90, tem validade de 12 meses e emissão 100% online por videoconferência. Quem adquire o certificado ganha o 1º mês grátis do EmitaGo.",
  },
  {
    question: "Existe preço diferente para contadores?",
    answer:
      "Sim. Contadores parceiros com carteiras acima de 5 CNPJs pagam R$ 40 por CNPJ/mês no modelo white-label. Veja os detalhes na página para contadores.",
  },
];

export const Route = createFileRoute("/planos")({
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
      { property: "og:image:alt", content: "EmitaGo — planos e preços do emissor fiscal online" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
      {
        name: "twitter:image:alt",
        content: "EmitaGo — planos e preços do emissor fiscal online",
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
              about: { "@type": "Thing", name: "Planos e preços do EmitaGo" },
            },
            {
              "@type": "Product",
              "@id": `${PAGE_URL}#produto`,
              name: "EmitaGo — Sistema Emissor de Notas Fiscais",
              url: PAGE_URL,
              description: PAGE_DESCRIPTION,
              image: "https://www.emitago.com.br/og-emita.png",
              category: "Software de emissão fiscal",
              brand: { "@type": "Brand", name: "EmitaGo" },
              offers: [
                {
                  "@type": "Offer",
                  name: "Plano por CNPJ — até 5 CNPJs",
                  price: 60.0,
                  priceCurrency: "BRL",
                  url: PAGE_URL,
                  description:
                    "R$ 60,00 por CNPJ/mês para contratação de até 5 CNPJs. Modelo pré-pago, sem fidelidade.",
                },
                {
                  "@type": "Offer",
                  name: "Plano por CNPJ — acima de 5 CNPJs",
                  price: 40.0,
                  priceCurrency: "BRL",
                  url: PAGE_URL,
                  description:
                    "R$ 40,00 por CNPJ/mês na contratação de mais de 5 CNPJs. Modelo pré-pago, sem fidelidade.",
                },
              ],
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Início",
                  item: "https://www.emitago.com.br/",
                },
                { "@type": "ListItem", position: 2, name: "Planos", item: PAGE_URL },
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
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div
      className="min-h-screen text-foreground overflow-x-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/40 border-b border-white/5">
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
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium hover:bg-white/5 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar
          </Link>
        </nav>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-10 text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Planos</div>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.02] max-w-3xl mx-auto">
          Preços que <span className="gradient-text">cabem no seu bolso.</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          Comece pequeno, escale sem trocar de sistema. Sem taxa de implementação.
        </p>
      </section>

      {/* PLANOS */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <div
            className="relative glass-card p-8 md:p-10 flex flex-col glow-ring border-primary/40"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.35 0.15 300 / 0.5), oklch(0.22 0.09 295 / 0.5))",
            }}
          >
            <span
              className="absolute -top-3 left-8 text-[10px] uppercase tracking-widest rounded-full px-3 py-1 font-semibold"
              style={{ background: "var(--gradient-accent)", color: "var(--accent-foreground)" }}
            >
              Plano único
            </span>
            <div className="mt-3 font-display text-2xl font-bold">EmitaGo</div>
            <p className="text-sm text-muted-foreground mt-1">
              Pré-pago: pague pelo CNPJ que usar, sem fidelidade.
            </p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-sm text-muted-foreground">R$</span>
              <span className="font-display text-5xl md:text-6xl font-bold">60</span>
              <span className="text-sm text-muted-foreground"> / CNPJ ativo / mês de uso</span>
            </div>
            <div className="mt-2 text-sm leading-relaxed text-muted-foreground">
              <span className="block font-semibold text-foreground">SISTEMA PRÉ-PAGO</span>
              <span className="mt-2 block">Pague somente pelo mês que utilizar!</span>
              <span className="mt-2 block">
                Sem contratos, sem fidelidade e sem necessidade de cartão de crédito. O pagamento
                antecipado libera o mês de uso de cada CNPJ; você ativa somente os CNPJs que
                precisar.
              </span>
              <span className="mt-4 block font-semibold text-foreground">VALORES POR CNPJ:</span>
              <ul className="mt-2 space-y-2">
                <li>R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs.</li>
                <li>R$ 40,00 por CNPJ ativo/mês para empresas com mais de 5 CNPJs.</li>
              </ul>
              <span className="mt-3 block">
                Cada CNPJ ativo é cobrado individualmente. O pagamento contempla apenas os CNPJs
                contratados.
              </span>
            </div>
            <ul className="mt-6 space-y-3 text-sm flex-1">
              {PLAN_PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary-glow mt-0.5 shrink-0" />
                  <span className="text-foreground/85">{perk}</span>
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full py-3 font-semibold text-accent-foreground hover:scale-[1.02] transition"
              style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
            >
              Escolher este plano
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div
            className="relative glass-card p-8 md:p-10 flex flex-col glow-ring border-primary/40"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.35 0.15 300 / 0.5), oklch(0.22 0.09 295 / 0.5))",
            }}
          >
            <span
              className="absolute -top-3 left-8 text-[10px] uppercase tracking-widest rounded-full px-3 py-1 font-semibold"
              style={{ background: "var(--gradient-accent)", color: "var(--accent-foreground)" }}
            >
              Combo
            </span>
            <div className="mt-3 font-display text-2xl font-bold">Certificado Digital A1</div>
            <p className="text-sm text-muted-foreground mt-1">
              PJ ou PF, emissão 100% online em minutos.
            </p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-sm text-muted-foreground">a partir de R$</span>
              <span className="font-display text-6xl font-bold">129</span>
              <span className="text-sm text-muted-foreground">,90</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm flex-1">
              {CERT_PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary-glow mt-0.5 shrink-0" />
                  <span className="text-foreground/85">{perk}</span>
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full py-3 font-semibold text-accent-foreground hover:scale-[1.02] transition"
              style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
            >
              Adquirir certificado
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Wallet,
              title: "Pré-pago, sem surpresa",
              text: "Você paga antecipadamente pelo mês de uso de cada CNPJ. Sem cobrança automática recorrente e sem necessidade de cartão de crédito.",
            },
            {
              icon: LayoutDashboard,
              title: "Vários CNPJs, um só painel",
              text: "Gerencie empresas e clientes em um mesmo painel, com cobrança individual por CNPJ ativo.",
            },
            {
              icon: Headphones,
              title: "Suporte humano das 07h às 00h",
              text: "Sua emissão não fica travada esperando atendimento: a equipe acompanha você na rotina fiscal.",
            },
          ].map((item) => (
            <div key={item.title} className="glass-card p-8">
              <item.icon className="w-6 h-6 text-primary-glow" />
              <h2 className="mt-4 font-display text-lg font-bold">{item.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUÇÕES */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="glass-card p-8 md:p-12">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">
            O que o plano inclui
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold max-w-2xl">
            Um plano, <span className="gradient-text">todos os documentos fiscais</span>.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            O valor por CNPJ cobre a emissão dos documentos fiscais da sua operação, conforme a
            disponibilidade de cada integração. Confira as soluções antes de contratar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link
              to="/solucoes/$slug"
              params={{ slug: "nfe" }}
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              NF-e
            </Link>
            <Link
              to="/solucoes/$slug"
              params={{ slug: "nfce" }}
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              NFC-e
            </Link>
            <Link
              to="/solucoes/$slug"
              params={{ slug: "nfse" }}
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              NFS-e
            </Link>
            <Link
              to="/solucoes/$slug"
              params={{ slug: "cte" }}
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              CT-e
            </Link>
            <Link
              to="/solucoes/$slug"
              params={{ slug: "mdfe" }}
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              MDF-e
            </Link>
            <Link
              to="/solucoes/$slug"
              params={{ slug: "nfpe" }}
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              NFP-e
            </Link>
            <Link
              to="/para-contadores"
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              Para contadores
            </Link>
            <Link
              to="/para-mei"
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              Para MEI
            </Link>
            <Link
              to="/comparativo/emitago-vs-iob"
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              Comparativo: EmitaGo vs IOB
            </Link>
            <Link
              to="/comparativo/emitago-vs-bling"
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              Comparativo: EmitaGo vs Bling
            </Link>
            <Link
              to="/certificado-digital"
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              Certificado Digital A1
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">
            Perguntas frequentes
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Dúvidas sobre planos e preços, respondidas.
          </h2>
          <div className="mt-8 space-y-4">
            {FAQ.map((item) => (
              <div key={item.question} className="glass-card p-6">
                <h3 className="font-display text-lg font-bold">{item.question}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="glass-card p-8 md:p-12 text-center">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-accent mb-4">
            <BadgeCheck className="w-4 h-4" /> Sem fidelidade · Sem taxa de implementação
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Comece a emitir <span className="gradient-text">ainda hoje</span>.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Fale com a equipe EmitaGo, confirme a cobertura para a sua operação e ative o CNPJ que
            você precisa.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.02] transition"
            style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
          >
            Quero começar <ArrowUpRight className="w-4 h-4" />
          </a>
          <p className="mt-4 text-sm text-muted-foreground">
            <FileText className="inline w-4 h-4 mr-1" />
            Conheça também a{" "}
            <Link
              to="/para-contadores"
              className="underline underline-offset-4 hover:text-foreground"
            >
              oferta para contadores
            </Link>{" "}
            e a{" "}
            <Link to="/para-mei" className="underline underline-offset-4 hover:text-foreground">
              página para MEI
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
