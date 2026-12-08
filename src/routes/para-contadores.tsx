import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowLeft,
  Check,
  Users,
  Palette,
  LayoutDashboard,
  Headphones,
  FileText,
  Wallet,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20ser%20parceiro%20EmitaGo%20(white-label%20para%20contadores).";

const PAGE_URL = "https://www.emitago.com.br/para-contadores";
const PAGE_TITLE = "Emissor para Contador White-Label | Revenda | EmitaGo";
const PAGE_DESCRIPTION =
  "Emissor fiscal com a sua marca para contadores: vários CNPJs em um só painel, NF-e, NFS-e, CT-e e MDF-e. R$ 40 por CNPJ/mês acima de 5 CNPJs. Seja parceiro.";

const FAQ = [
  {
    question: "Quanto custa para o contador parceiro?",
    answer:
      "R$ 40 por CNPJ/mês para carteiras acima de 5 CNPJs. O plano regular é R$ 60 por CNPJ/mês, pré-pago e sem fidelidade.",
  },
  {
    question: "Meu cliente vê a marca EmitaGo ou a minha?",
    answer:
      "A sua. É white-label: o emissor leva a identidade do seu escritório.",
  },
  {
    question: "Consigo gerenciar vários clientes em um só lugar?",
    answer:
      "Sim — vários CNPJs em um só painel, com os documentos de cada cliente organizados.",
  },
  {
    question: "Quais documentos meus clientes conseguem emitir?",
    answer:
      "NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e, NFP-e e CIOT, conforme a operação de cada cliente.",
  },
  {
    question: "Preciso pagar nos meses em que um cliente não emitir?",
    answer:
      "O plano é pré-pago por CNPJ ativo no mês, sem fidelidade — confirme a regra por CNPJ com a EmitaGo antes de contratar.",
  },
  {
    question: "Como começo?",
    answer:
      "Fale com a EmitaGo pelo WhatsApp e monte a parceria — hoje não há formulário de cadastro no site.",
  },
];

export const Route = createFileRoute("/para-contadores")({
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
      { property: "og:image:alt", content: "EmitaGo — emissor fiscal white-label para contadores" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
      {
        name: "twitter:image:alt",
        content: "EmitaGo — emissor fiscal white-label para contadores",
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
              about: { "@type": "Thing", name: "Emissor fiscal white-label para contadores" },
            },
            {
              "@type": "Service",
              "@id": `${PAGE_URL}#service`,
              name: "Emissor fiscal white-label para contadores",
              description: PAGE_DESCRIPTION,
              provider: {
                "@type": "Organization",
                name: "EmitaGo",
                url: "https://www.emitago.com.br/",
              },
              areaServed: { "@type": "Country", name: "Brasil" },
              offers: {
                "@type": "Offer",
                price: 40.0,
                priceCurrency: "BRL",
                description:
                  "R$ 40,00 por CNPJ/mês para carteiras acima de 5 CNPJs. Plano regular: R$ 60,00 por CNPJ/mês até 5 CNPJs. Pré-pago, sem fidelidade.",
                url: PAGE_URL,
              },
              url: PAGE_URL,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Para contadores", item: PAGE_URL },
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
  component: ParaContadoresPage,
});

const BENEFITS = [
  {
    icon: Palette,
    title: "Marca própria (white-label)",
    text: "O emissor com a identidade do seu escritório — o cliente vê a sua marca, não a de outro sistema.",
  },
  {
    icon: LayoutDashboard,
    title: "Vários CNPJs em um só painel",
    text: "Gerencie a carteira inteira sem abrir um sistema por cliente.",
  },
  {
    icon: Wallet,
    title: "Preço de parceria",
    text: "R$ 40 por CNPJ/mês para carteiras acima de 5 CNPJs (plano regular: R$ 60 por CNPJ/mês, pré-pago, sem fidelidade).",
  },
  {
    icon: FileText,
    title: "Documentos fiscais completos",
    text: "NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e, NFP-e e CIOT.",
  },
  {
    icon: Users,
    title: "XML organizado para a contabilidade",
    text: "Os documentos dos clientes ficam disponíveis para a sua rotina contábil.",
  },
  {
    icon: Headphones,
    title: "Suporte humano das 07h às 00h",
    text: "Seu cliente não fica travado na emissão — e você não vira o suporte dele.",
  },
];

const STEPS = [
  {
    title: "Você vira parceiro EmitaGo",
    text: "Fale com a gente e monte a sua operação com a sua marca.",
  },
  {
    title: "Seus clientes emitem com a sua marca",
    text: "NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e CIOT, tudo no mesmo sistema.",
  },
  {
    title: "Você acompanha tudo em um só painel",
    text: "Vários CNPJs, vários clientes, sem trocar de sistema a cada empresa.",
  },
];

function ParaContadoresPage() {
  return (
    <div className="min-h-screen text-foreground overflow-x-hidden" style={{ background: "var(--gradient-hero)" }}>
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/40 border-b border-white/5">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-1.5 font-display text-xl font-bold">
            <img src="/logo%20transparente%20letra%20braca.png" alt="EmitaGo" width={160} height={48} className="w-36 sm:w-40 h-12 object-contain" />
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
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-14">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4 flex items-center gap-2">
              <Users className="w-3.5 h-3.5" /> Para contadores • White-label
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.02]">
              Emissor fiscal com a <span className="gradient-text">sua marca</span>, para os seus clientes.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Seus clientes precisam emitir nota fiscal — e hoje cada um emite de um jeito, com dúvida, erro e
              retrabalho para o seu escritório. Com a EmitaGo, você oferece um emissor completo com a identidade do
              seu escritório, gerencia todos os CNPJs em um só painel e ainda cria uma receita recorrente com a sua
              carteira.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.02] transition"
                style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
              >
                Quero ser parceiro <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-primary-glow" /> Parceria via WhatsApp
              </div>
            </div>
          </div>

          {/* PRICE CARD */}
          <div
            className="relative glass-card p-8 md:p-10 glow-ring border-primary/40"
            style={{ background: "linear-gradient(180deg, oklch(0.35 0.15 300 / 0.55), oklch(0.22 0.09 295 / 0.55))" }}
          >
            <span
              className="absolute -top-3 left-8 text-[10px] uppercase tracking-widest rounded-full px-3 py-1 font-semibold"
              style={{ background: "var(--gradient-accent)", color: "var(--accent-foreground)" }}
            >
              Preço de parceria
            </span>
            <div className="mt-3 font-display text-2xl font-bold">White-label para contadores</div>
            <p className="text-sm text-muted-foreground mt-1">Carteiras acima de 5 CNPJs.</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-sm text-muted-foreground">R$</span>
              <span className="font-display text-7xl font-bold leading-none">40</span>
              <span className="text-lg text-muted-foreground">/CNPJ/mês</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Plano regular: R$ 60 por CNPJ/mês até 5 CNPJs · pré-pago, sem fidelidade
            </div>
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "Emissor com a identidade do seu escritório",
                "Vários CNPJs em um só painel",
                "NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e, NFP-e e CIOT",
                "Emissão ilimitada no mês pago",
                "Suporte humano das 07h às 00h",
              ].map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary-glow mt-0.5 shrink-0" />
                  <span className="text-foreground/90">{perk}</span>
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-semibold text-accent-foreground hover:scale-[1.02] transition"
              style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
            >
              Quero ser parceiro <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">Como funciona</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Do primeiro cliente à carteira inteira, <span className="gradient-text">em 3 passos</span>.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <div key={step.title} className="glass-card p-8">
              <div className="font-display text-4xl font-bold text-primary-glow">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-4 font-display text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">O que o contador ganha</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Sua marca na frente, <span className="gradient-text">sua carteira organizada</span>.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit) => (
            <div key={benefit.title} className="glass-card p-8">
              <benefit.icon className="w-6 h-6 text-primary-glow" />
              <h3 className="mt-4 font-display text-lg font-bold">{benefit.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{benefit.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PARA QUEM É */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="glass-card p-8 md:p-12">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">Para quem é</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold max-w-2xl">
            Para o escritório que quer <span className="gradient-text">oferecer emissão fiscal</span> sem desenvolver
            sistema próprio.
          </h2>
          <ul className="mt-8 space-y-3 text-sm md:text-base max-w-3xl">
            {[
              "Escritórios de contabilidade que querem oferecer emissão fiscal aos clientes sem desenvolver sistema próprio.",
              "Contadores que hoje indicam um emissor e não ganham nada com isso.",
              "Contadores com clientes MEI, prestadores de serviço, empresas e transportadoras — todos emitem no mesmo lugar.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-primary-glow mt-1 shrink-0" />
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link to="/solucoes/$slug" params={{ slug: "nfe" }} className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition">NF-e</Link>
            <Link to="/solucoes/$slug" params={{ slug: "nfse" }} className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition">NFS-e</Link>
            <Link to="/solucoes/$slug" params={{ slug: "cte" }} className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition">CT-e</Link>
            <Link to="/solucoes/$slug" params={{ slug: "mdfe" }} className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition">MDF-e</Link>
            <Link to="/comparativo/emitago-vs-iob" className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition">Comparativo: EmitaGo vs IOB</Link>
            <Link to="/comparativo/emitago-vs-bling" className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition">Comparativo: EmitaGo vs Bling</Link>
            <Link to="/certificado-digital" className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition">Certificado Digital A1</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">Perguntas frequentes</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Dúvidas de contador, respondidas.</h2>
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
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Quer oferecer o emissor <span className="gradient-text">com a sua marca</span>?
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Fale com a EmitaGo e seja parceiro — a gente monta a sua operação white-label com você.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.02] transition"
            style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
          >
            Quero ser parceiro <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
