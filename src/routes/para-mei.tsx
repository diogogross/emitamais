import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowLeft,
  Check,
  Store,
  FileText,
  Wallet,
  Headphones,
  BadgeCheck,
} from "lucide-react";
import { blogPosts } from "@/lib/blog-posts";

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20sou%20MEI%20e%20quero%20saber%20mais%20sobre%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/para-mei";
const PAGE_TITLE = "Nota Fiscal para MEI a partir de R$ 60/mês | EmitaGo";
const PAGE_DESCRIPTION =
  "Emissor de nota fiscal para MEI: NF-e e NFS-e online por R$ 60/CNPJ/mês. Pré-pago, sem fidelidade e sem taxa de implementação. Veja como emitir.";

const MEI_ARTICLE_SLUGS = [
  "nfse-mei-2027-como-emitir",
  "mei-nota-fiscal-pessoa-fisica-2027",
  "mei-limite-faturamento-2027-110-mil",
  "mei-ibs-cbs-2027-o-que-muda",
  "das-mei-2027-valor-contribuicao",
  "dasn-simei-2027-como-declarar-2026",
  "mei-limite-proporcional-2027",
  "mei-ultrapassou-limite-faturamento-2027",
  "mei-dois-funcionarios-2027",
  "como-emitir-nota-fiscal-simples-nacional-2027",
  "simples-ibs-cbs-consultar-opcao-cancelamento-2027",
];

const MEI_ARTICLES = MEI_ARTICLE_SLUGS.map((slug) =>
  blogPosts.find((post) => post.slug === slug),
).filter((post): post is (typeof blogPosts)[number] => Boolean(post));

const FAQ = [
  {
    question: "Quanto custa o EmitaGo para o MEI?",
    answer:
      "R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs. O pagamento é antecipado por mês de uso; no mês pago, a emissão é ilimitada para aquele CNPJ, sem fidelidade e sem taxa de implementação.",
  },
  {
    question: "O MEI consegue emitir NFS-e pelo EmitaGo?",
    answer:
      "Sim, conforme o município e o padrão de emissão aplicável. O EmitaGo possui integração com mais de 1.600 municípios, conforme a cobertura disponível. Confirme com a equipe se o seu município e o seu enquadramento são atendidos antes de contratar.",
  },
  {
    question: "O MEI consegue emitir NF-e de produto?",
    answer:
      "O EmitaGo oferece emissão de NF-e modelo 55 online. Em regra, a emissão de NF-e exige assinatura digital por certificado compatível com a operação. Confirme os requisitos fiscais aplicáveis ao seu CNPJ antes de contratar.",
  },
  {
    question: "Preciso de certificado digital para emitir como MEI?",
    answer:
      "Depende do documento. Para NF-e, em regra é necessário um certificado digital válido. O EmitaGo oferece o Certificado Digital A1 para CPF ou CNPJ por R$ 129,90, com 12 meses de validade e emissão 100% online por videoconferência. Para NFS-e, confirme o fluxo aplicável ao seu município e enquadramento.",
  },
  {
    question: "O MEI precisa emitir nota para pessoa física?",
    answer:
      "Em regra, a NFS-e é obrigatória quando o tomador é pessoa jurídica e dispensada para pessoa física, salvo quando solicitada. As regras variam conforme a atividade, o município e o padrão de emissão — confirme o seu caso com a contabilidade.",
  },
  {
    question: "Preciso pagar nos meses em que não emitir notas?",
    answer:
      "Não. O modelo é pré-pago: você paga antecipadamente pelo mês em que precisar usar o CNPJ. Nos meses em que não precisar emitir, não é necessário pagar pelo uso daquele CNPJ, conforme as condições comerciais contratadas.",
  },
  {
    question: "Como começo a emitir como MEI?",
    answer:
      "Fale com a EmitaGo pelo WhatsApp, confirme a cobertura para o seu município e a sua operação e ative o CNPJ que você precisa. Hoje não há formulário de cadastro no site.",
  },
];

export const Route = createFileRoute("/para-mei")({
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
      { property: "og:image:alt", content: "EmitaGo — emissor de nota fiscal para MEI" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
      {
        name: "twitter:image:alt",
        content: "EmitaGo — emissor de nota fiscal para MEI",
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
              about: { "@type": "Thing", name: "Emissor de nota fiscal para MEI" },
            },
            {
              "@type": "Service",
              "@id": `${PAGE_URL}#service`,
              name: "Emissor de nota fiscal para MEI",
              description: PAGE_DESCRIPTION,
              provider: {
                "@type": "Organization",
                name: "EmitaGo",
                url: "https://www.emitago.com.br/",
              },
              areaServed: { "@type": "Country", name: "Brasil" },
              offers: {
                "@type": "Offer",
                price: 60.0,
                priceCurrency: "BRL",
                description:
                  "R$ 60,00 por CNPJ/mês para até 5 CNPJs. Pré-pago, sem fidelidade e sem taxa de implementação.",
                url: PAGE_URL,
              },
              url: PAGE_URL,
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
                { "@type": "ListItem", position: 2, name: "Para MEI", item: PAGE_URL },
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
  component: ParaMeiPage,
});

const BENEFITS = [
  {
    icon: FileText,
    title: "NF-e e NFS-e no mesmo lugar",
    text: "Emita nota de produto e nota de serviço online, conforme a sua operação e a cobertura disponível.",
  },
  {
    icon: Wallet,
    title: "Preço único e pré-pago",
    text: "R$ 60 por CNPJ/mês até 5 CNPJs, pré-pago e sem fidelidade. Você paga só no mês em que precisar emitir.",
  },
  {
    icon: Store,
    title: "Feito para o dia a dia do MEI",
    text: "Cadastro de clientes e serviços, histórico de notas organizado e acesso pelo navegador, no computador ou no celular.",
  },
  {
    icon: Headphones,
    title: "Suporte humano das 07h às 00h",
    text: "Se travar na emissão, você fala com a equipe — sem ficar esperando resposta de robô.",
  },
];

const STEPS = [
  {
    title: "Fale com a equipe",
    text: "Confirme se o EmitaGo atende o seu município, o seu documento e a sua operação.",
  },
  {
    title: "Ative o seu CNPJ",
    text: "Pague antecipadamente o mês de uso do CNPJ que você precisa — sem fidelidade e sem cartão de crédito.",
  },
  {
    title: "Emita suas notas",
    text: "Cadastre clientes e serviços, preencha a operação e transmita a nota. No mês pago, a emissão é ilimitada.",
  },
];

function ParaMeiPage() {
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
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-14">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4 flex items-center gap-2">
              <Store className="w-3.5 h-3.5" /> Para MEI • Microempreendedor Individual
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.02]">
              Nota fiscal para MEI, <span className="gradient-text">sem complicação</span> e sem
              mensalidade fixa.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Você vende um produto ou presta um serviço e precisa emitir nota — sem entender de
              tributação, sem sistema complicado e sem pagar nos meses em que não emitir. Com o
              EmitaGo, você emite NF-e e NFS-e online, pelo navegador, e paga só pelo mês que usar.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.02] transition"
                style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
              >
                Quero emitir como MEI <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                to="/planos"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-medium hover:bg-white/5 transition"
              >
                Ver planos e preços
              </Link>
            </div>
          </div>

          {/* PRICE CARD */}
          <div
            className="relative glass-card p-8 md:p-10 glow-ring border-primary/40"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.35 0.15 300 / 0.55), oklch(0.22 0.09 295 / 0.55))",
            }}
          >
            <span
              className="absolute -top-3 left-8 text-[10px] uppercase tracking-widest rounded-full px-3 py-1 font-semibold"
              style={{ background: "var(--gradient-accent)", color: "var(--accent-foreground)" }}
            >
              Plano único
            </span>
            <div className="mt-3 font-display text-2xl font-bold">EmitaGo para MEI</div>
            <p className="text-sm text-muted-foreground mt-1">
              Pré-pago: pague só no mês que usar.
            </p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-sm text-muted-foreground">R$</span>
              <span className="font-display text-7xl font-bold leading-none">60</span>
              <span className="text-lg text-muted-foreground">/CNPJ/mês</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Até 5 CNPJs · R$ 40 por CNPJ/mês acima de 5 · sem fidelidade
            </div>
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "NF-e e NFS-e online, conforme a operação",
                "Emissão ilimitada no mês pago",
                "PDV online integrado para o varejo",
                "Certificado Digital A1 por R$ 129,90 (12 meses)",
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
              Quero emitir como MEI <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">Como funciona</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Da primeira nota à rotina, <span className="gradient-text">em 3 passos</span>.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <div key={step.title} className="glass-card p-8">
              <div className="font-display text-4xl font-bold text-primary-glow">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">
            Por que o MEI usa o EmitaGo
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            O emissor que <span className="gradient-text">não pesa no bolso</span> do MEI.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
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
            Para o MEI que precisa emitir nota{" "}
            <span className="gradient-text">sem virar especialista fiscal</span>.
          </h2>
          <ul className="mt-8 space-y-3 text-sm md:text-base max-w-3xl">
            {[
              "MEI prestador de serviços que emite NFS-e para empresas e clientes.",
              "MEI do comércio e do varejo que vende produtos e precisa de NF-e ou NFC-e.",
              "MEI que começou agora e quer um emissor simples, sem mensalidade fixa.",
              "MEI que já emite em outro lugar e quer pagar só no mês que usar.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-primary-glow mt-1 shrink-0" />
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link
              to="/solucoes/$slug"
              params={{ slug: "nfse" }}
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              NFS-e
            </Link>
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
              to="/planos"
              className="rounded-full border border-white/15 px-4 py-2 hover:bg-white/5 transition"
            >
              Planos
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

      {/* GUIAS PARA MEI */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">Guias para MEI</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Tudo o que o MEI precisa saber, <span className="gradient-text">no nosso blog</span>.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Limite de faturamento, DAS, DASN, NFS-e e as mudanças de 2027 explicadas em linguagem
            simples.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MEI_ARTICLES.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group relative overflow-hidden rounded-2xl ring-1 ring-white/10 bg-white/[0.03] hover:ring-primary-glow/40 hover:-translate-y-1 transition"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.imageAlt ?? post.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-[11px] uppercase tracking-widest text-white ring-1 ring-white/15">
                  {post.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold leading-tight line-clamp-2">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">
            Perguntas frequentes
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Dúvidas de MEI, respondidas.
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
            <BadgeCheck className="w-4 h-4" /> R$ 60/CNPJ/mês · Pré-pago · Sem fidelidade
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Pronto para emitir sua primeira nota <span className="gradient-text">como MEI</span>?
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Fale com a EmitaGo, confirme a cobertura para o seu município e ative o seu CNPJ.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.02] transition"
            style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
          >
            Quero emitir como MEI <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
