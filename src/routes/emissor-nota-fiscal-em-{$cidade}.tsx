import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowUpRight, Check, FileText, Headphones, MapPin, Wallet } from "lucide-react";
import {
  cityPageUrl,
  cityPages,
  cityWhatsappUrl,
  getCityPageBySlug,
  type CityPage,
} from "@/lib/city-pages";
import dashboardReal from "@/assets/dashboard-real.jpg";

const BASE_URL = "https://www.emitago.com.br";

function pageTitle(page: CityPage): string {
  return `Emissor de Nota Fiscal em ${page.city} | EmitaGo`;
}

function pageDescription(page: CityPage): string {
  return `Emita NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT em ${page.city}/${page.state} por R$ 60/CNPJ/mês, sem fidelidade. Suporte humano 7h–00h, no computador, celular e maquininha.`;
}

function buildFaq(page: CityPage) {
  return [
    page.localFaq,
    {
      question: `Quanto custa o EmitaGo em ${page.city}?`,
      answer:
        "R$ 60,00 por CNPJ/mês para até 5 CNPJs e R$ 40,00 por CNPJ/mês acima de 5. O modelo é pré-pago por mês de uso, sem fidelidade e sem taxa de implementação; no mês pago, a emissão é ilimitada para o CNPJ contratado. O CIOT custa R$ 1,50 por emissão, cobrado à parte do plano.",
    },
    {
      question: "Quais documentos consigo emitir?",
      answer:
        "NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e CIOT, conforme os módulos ativados para o seu CNPJ — tudo no mesmo painel, pelo computador, celular ou maquininha (PDV).",
    },
    {
      question: "Preciso de certificado digital?",
      answer:
        "Depende do documento: para NF-e, em regra é necessário um certificado válido. O EmitaGo oferece o Certificado Digital A1 para CPF ou CNPJ por R$ 129,90, com 12 meses de validade e emissão 100% online por videoconferência.",
    },
    {
      question: "Como começo a emitir?",
      answer:
        "Chame no WhatsApp: a EmitaGo cria o seu usuário e deixa a empresa pronta — você só confere os dados fiscais e emite. O suporte é humano, todos os dias das 7h à meia-noite.",
    },
  ];
}

export const Route = createFileRoute("/emissor-nota-fiscal-em-{$cidade}")({
  loader: ({ params }) => {
    if (params.cidade === "$cidade" || params.cidade === "{$cidade}") {
      throw redirect({ to: "/", statusCode: 301 });
    }
    const page = getCityPageBySlug(params.cidade);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Página não encontrada | EmitaGo" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }
    const { page } = loaderData;
    const url = cityPageUrl(page);
    const title = pageTitle(page);
    const description = pageDescription(page);
    const faq = buildFaq(page);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        {
          name: "robots",
          content: "index, follow, max-image-preview:large, max-snippet:-1",
        },
        { property: "og:locale", content: "pt_BR" },
        { property: "og:site_name", content: "EmitaGo" },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: `${BASE_URL}/og-emita.png` },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "675" },
        {
          property: "og:image:alt",
          content: `EmitaGo — emissor de nota fiscal em ${page.city}`,
        },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: `${BASE_URL}/og-emita.png` },
        {
          name: "twitter:image:alt",
          content: `EmitaGo — emissor de nota fiscal em ${page.city}`,
        },
      ],
      links: [
        { rel: "canonical", href: url },
        { rel: "alternate", hrefLang: "pt-BR", href: url },
        { rel: "alternate", hrefLang: "x-default", href: url },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${url}#webpage`,
                url,
                name: title,
                description,
                inLanguage: "pt-BR",
                isPartOf: { "@id": `${BASE_URL}/#website` },
                about: {
                  "@type": "Thing",
                  name: `Emissor de nota fiscal em ${page.city}`,
                },
              },
              {
                "@type": "Service",
                "@id": `${url}#service`,
                name: `Emissor de nota fiscal em ${page.city}`,
                description,
                provider: {
                  "@type": "Organization",
                  name: "EmitaGo",
                  url: `${BASE_URL}/`,
                },
                areaServed: {
                  "@type": "City",
                  name: page.city,
                  containedInPlace: { "@type": "State", name: page.state },
                },
                offers: {
                  "@type": "Offer",
                  price: 60.0,
                  priceCurrency: "BRL",
                  description:
                    "R$ 60,00 por CNPJ/mês para até 5 CNPJs (R$ 40,00 acima de 5). Pré-pago, sem fidelidade e sem taxa de implementação. CIOT: R$ 1,50 por emissão, à parte.",
                  url,
                },
                url,
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Início",
                    item: `${BASE_URL}/`,
                  },
                  { "@type": "ListItem", position: 2, name: title, item: url },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: faq.map((item) => ({
                  "@type": "Question",
                  name: item.question,
                  acceptedAnswer: { "@type": "Answer", text: item.answer },
                })),
              },
            ],
          }),
        },
      ],
    };
  },
  component: CityPageComponent,
});

const DOCUMENTS = [
  { label: "NF-e", slug: "nfe" },
  { label: "NFC-e", slug: "nfce" },
  { label: "NFS-e", slug: "nfse" },
  { label: "CT-e", slug: "cte" },
  { label: "MDF-e", slug: "mdfe" },
  { label: "CIOT", slug: "ciot" },
];

function CityPageComponent() {
  const { page } = Route.useLoaderData();
  const whatsappUrl = cityWhatsappUrl(page);
  const faq = buildFaq(page);
  const otherCities = cityPages.filter((item) => item.slug !== page.slug);

  const benefits = [
    {
      icon: FileText,
      title: "Todos os documentos num painel só",
      text: `NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT — com destaque para ${page.mainDocument}, o que ${page.segment} mais emite.`,
    },
    {
      icon: Wallet,
      title: "Preço fixo, sem fidelidade",
      text: "R$ 60/CNPJ/mês até 5 CNPJs e R$ 40/CNPJ/mês acima de 5. Pré-pago, emissão ilimitada no mês pago. CIOT a R$ 1,50 por emissão, à parte.",
    },
    {
      icon: Headphones,
      title: "Suporte humano das 7h à meia-noite",
      text: "Nota rejeitou no meio do movimento? Você fala com a equipe — sem robô e sem esperar o próximo dia útil.",
    },
    {
      icon: MapPin,
      title: "Computador, celular e maquininha",
      text: "Emita de onde estiver: no escritório, no balcão ou na rua, inclusive como PDV na maquininha de cartão.",
    },
  ];

  return (
    <div
      className="min-h-screen text-foreground overflow-x-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-14">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" /> {page.city} • {page.state}
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.02]">
              Emissor de Nota Fiscal em {page.city}
              <span className="gradient-text"> — NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Para {page.segment}: emita todos os documentos fiscais online por{" "}
              <strong className="text-foreground">R$ 60/CNPJ/mês, sem fidelidade</strong> — no
              computador, no celular ou na maquininha, com suporte humano das 7h à meia-noite.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.02] transition"
                style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
              >
                Chamar no WhatsApp <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                to="/planos"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-medium hover:bg-white/5 transition"
              >
                Ver planos e preços
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {DOCUMENTS.map((doc) => (
                <Link
                  key={doc.slug}
                  to="/solucoes/$slug"
                  params={{ slug: doc.slug }}
                  className="rounded-full border border-white/15 px-4 py-1.5 text-sm hover:bg-white/5 transition"
                >
                  {doc.label}
                </Link>
              ))}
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
            <div className="mt-3 font-display text-2xl font-bold">EmitaGo em {page.city}</div>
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
                "NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT",
                "Emissão ilimitada no mês pago",
                "CIOT a R$ 1,50 por emissão, à parte",
                "Certificado Digital A1 por R$ 129,90 (12 meses)",
                "Suporte humano das 7h à meia-noite",
              ].map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary-glow mt-0.5 shrink-0" />
                  <span className="text-foreground/90">{perk}</span>
                </li>
              ))}
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-semibold text-accent-foreground hover:scale-[1.02] transition"
              style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
            >
              Quero emitir em {page.city} <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* BLOCO LOCAL */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">
              Feito para {page.city}
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Quem emite nota em {page.city} <span className="gradient-text">não precisa de sistema caro</span>.
            </h2>
            {page.localParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="mt-5 text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
            <ul className="mt-6 flex flex-wrap gap-2">
              {page.examples.map((example) => (
                <li
                  key={example}
                  className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-foreground/90"
                >
                  {example}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4 glow-ring">
            <img
              src={dashboardReal}
              alt={`Painel do EmitaGo para emissão de notas fiscais em ${page.city}`}
              className="rounded-xl w-full h-auto"
              loading="lazy"
            />
            <p className="text-xs text-muted-foreground mt-3 px-2 pb-2">
              Painel do EmitaGo: contadores de emissão e gráfico mensal, sem dados de clientes.
            </p>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">Por que o EmitaGo</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            O emissor que <span className="gradient-text">não pesa no bolso</span> de quem emite em{" "}
            {page.city}.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="glass-card p-8">
              <benefit.icon className="w-6 h-6 text-primary-glow" />
              <h3 className="mt-4 font-display text-xl font-bold">{benefit.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{benefit.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Veja também:{" "}
          <Link to="/solucoes/$slug" params={{ slug: page.solutionSlug }} className="underline">
            {page.mainDocument} no EmitaGo
          </Link>
          {" · "}
          <Link to="/certificado-digital" className="underline">
            Certificado Digital A1 por R$ 129,90
          </Link>
          {" · "}
          <Link to="/para-contadores" className="underline">
            EmitaGo para contadores
          </Link>
          {" · "}
          <Link to="/blog" className="underline">
            Blog fiscal
          </Link>
        </p>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-10">
          Perguntas frequentes em {page.city}
        </h2>
        <div className="space-y-6">
          {faq.map((item) => (
            <div key={item.question} className="glass-card p-6">
              <h3 className="font-display text-lg font-bold">{item.question}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUTRAS CIDADES */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="font-display text-2xl font-bold mb-6">Emissor de nota fiscal em outras cidades</h2>
        <ul className="flex flex-wrap gap-2">
          {otherCities.map((item) => (
            <li key={item.slug}>
              <Link
                to="/emissor-nota-fiscal-em-{$cidade}"
                params={{ cidade: item.slug }}
                className="inline-block rounded-full border border-white/15 px-4 py-1.5 text-sm hover:bg-white/5 transition"
              >
                {item.city}/{item.state}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
