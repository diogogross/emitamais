import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowLeft,
  Check,
  Scale,
  MessageCircle,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20vi%20o%20comparativo%20EmitaGo%20vs%20IOB%20e%20quero%20testar%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/comparativo/emitago-vs-iob";
const PAGE_TITLE = "EmitaGo vs IOB Emissor: qual vale mais a pena? | EmitaGo";
const PAGE_DESCRIPTION =
  "EmitaGo custa R$ 60 por CNPJ/mês, pré-pago e sem fidelidade, com NF-e, NFC-e, NFS-e, CT-e e MDF-e inclusos; CIOT por R$ 1,50 a emissão. O IOB Emissor custa R$ 85/mês e cobra o CIOT por pacotes mensais. Compare e escolha.";

const FAQ = [
  {
    question: "O EmitaGo emite os mesmos documentos que o IOB?",
    answer:
      "Sim, para a operação de transporte e comércio: NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e NFP-e, além do CIOT — tudo no plano único de R$ 60/CNPJ/mês, com o CIOT a R$ 1,50 por emissão.",
  },
  {
    question: "O CIOT é cobrado à parte no EmitaGo?",
    answer:
      "Sim: R$ 1,50 por emissão de CIOT. No IOB, o CIOT é um pacote mensal contratado à parte, a partir de R$ 49,90/mês por 20 créditos — ou seja, quem emite pouco CIOT paga menos no EmitaGo.",
  },
  {
    question: "Preciso de fidelidade ou cartão de crédito no EmitaGo?",
    answer:
      "Não. O modelo é pré-pago: você paga antecipadamente o mês de uso de cada CNPJ. Sem fidelidade, sem multa de cancelamento e sem taxa de implementação.",
  },
  {
    question: "E se eu for contador?",
    answer:
      "O EmitaGo tem o plano white-label: emissor com a sua marca, vários CNPJs num só painel, R$ 40 por CNPJ/mês acima de 5 CNPJs. Detalhes em /para-contadores.",
  },
];

const ROWS: { label: string; emitago: string; iob: string }[] = [
  {
    label: "Preço do plano básico",
    emitago: "R$ 60 por CNPJ/mês (até 5 CNPJs); R$ 40 acima de 5",
    iob: "R$ 85/mês",
  },
  {
    label: "Modelo de cobrança",
    emitago: "Pré-pago: paga só o mês em que usar, sem cartão e sem fidelidade",
    iob: "Assinatura mensal (cartão, Pix ou boleto)",
  },
  {
    label: "Emissão no mês pago",
    emitago: "Ilimitada por CNPJ ativo",
    iob: "Ilimitada",
  },
  {
    label: "NF-e / NFC-e / NFS-e",
    emitago: "Sim",
    iob: "Sim (NFS-e em mais de 1.900 cidades, segundo a IOB)",
  },
  {
    label: "CT-e e MDF-e",
    emitago: "Sim, inclusos",
    iob: "Sim, inclusos",
  },
  {
    label: "CIOT",
    emitago: "R$ 1,50 por emissão, cobrado à parte",
    iob: "Cobrado à parte: 20 créditos por R$ 49,90/mês; 50 por R$ 99,90/mês; 100 por R$ 179,90/mês",
  },
  {
    label: "CT-e OS e NFP-e",
    emitago: "Sim",
    iob: "Não informado na página do emissor",
  },
  {
    label: "PDV",
    emitago: "PDV online integrado",
    iob: "Sim, segundo a tabela comparativa da própria IOB",
  },
  {
    label: "Vários CNPJs num só painel",
    emitago: "Sim, com cobrança individual por CNPJ",
    iob: "Não informado",
  },
  {
    label: "Plano para contadores (white-label)",
    emitago: "Sim: R$ 40 por CNPJ/mês acima de 5 CNPJs, emissor com a marca do contador",
    iob: "Não informado",
  },
  {
    label: "Suporte",
    emitago: "Humano, das 07h às 00h",
    iob: "Suporte digital (WhatsApp e telefone)",
  },
  {
    label: "Teste grátis",
    emitago: "1º mês grátis com o certificado digital A1 (R$ 129,90)",
    iob: "7 dias grátis, 1ª nota sem custo",
  },
  {
    label: "Validação de impostos por IA",
    emitago: "Não anunciado",
    iob: "Sim, no plano de R$ 99/mês (de R$ 120)",
  },
  {
    label: "Calculadora da Reforma Tributária",
    emitago: "Não anunciada",
    iob: "Sim, no plano básico",
  },
];

const EMITAGO_FIT = [
  "emite NF-e, NFC-e, NFS-e, CT-e ou MDF-e e quer um preço fixo por CNPJ, sem surpresa;",
  "transporta carga e emite CIOT pagando só R$ 1,50 por emissão, sem pacote mensal fixo;",
  "é contador e quer revender o emissor com a sua marca (white-label, R$ 40/CNPJ acima de 5);",
  "prefere pagar só quando usar, sem fidelidade nem cartão de crédito;",
  "gerencia vários CNPJs num só painel.",
];

const IOB_FIT = [
  "quer validação de impostos por IA antes de emitir (plano de R$ 99/mês);",
  "quer o módulo de diagnóstico e monitoramento de faturamento (plano de R$ 154/mês);",
  "emite só NF-e/NFS-e e não precisa de CIOT.",
];

export const Route = createFileRoute("/comparativo/emitago-vs-iob")({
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
      { property: "og:image:alt", content: "EmitaGo vs IOB Emissor — comparativo de emissores fiscais" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
      {
        name: "twitter:image:alt",
        content: "EmitaGo vs IOB Emissor — comparativo de emissores fiscais",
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
              about: { "@type": "Thing", name: "Comparativo de emissores fiscais: EmitaGo vs IOB Emissor" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Comparativo", item: PAGE_URL },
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
  component: ComparativoPage,
});

function ComparativoPage() {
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
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4 flex items-center gap-2">
            <Scale className="w-3.5 h-3.5" /> Comparativo • EmitaGo vs IOB Emissor
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.02]">
            EmitaGo vs IOB Emissor: qual vale mais a pena <span className="gradient-text">para a sua empresa</span>?
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            Os dois emitem NF-e ilimitada e têm teste grátis. A diferença está no preço, no modelo de
            cobrança e no que vem incluso no plano básico.
          </p>
          <p className="mt-4 text-base text-muted-foreground max-w-2xl">
            O EmitaGo é um emissor focado: um plano único, pré-pago, de R$ 60 por CNPJ/mês (R$ 40 acima
            de 5 CNPJs), sem fidelidade e sem taxa de implementação. O IOB Emissor é um emissor com
            módulos adicionais pagos — validação de impostos por IA e diagnóstico — e cobra o CIOT por
            pacotes mensais. No EmitaGo o CIOT também é à parte, mas por emissão: R$ 1,50 cada.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Preços da IOB conferidos em 07/12/2026 no site oficial da IOB. Preços podem mudar — confirme
            na página da IOB antes de contratar.
          </p>
        </div>
      </section>

      {/* TABELA */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="glass-card p-6 md:p-10 overflow-x-auto">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
            Tabela comparativa
          </h2>
          <table className="w-full text-sm md:text-base border-collapse min-w-[640px]">
            <thead>
              <tr className="text-left border-b border-white/10">
                <th className="py-3 pr-4 font-display font-bold"></th>
                <th className="py-3 pr-4 font-display font-bold text-primary-glow">EmitaGo</th>
                <th className="py-3 font-display font-bold">IOB Emissor</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label} className="border-b border-white/5 align-top">
                  <td className="py-3 pr-4 font-semibold whitespace-nowrap">{row.label}</td>
                  <td className="py-3 pr-4 text-foreground/90">{row.emitago}</td>
                  <td className="py-3 text-muted-foreground">{row.iob}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CONTA EM 12 MESES */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">A conta em 12 meses</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            1 CNPJ, plano básico: <span className="gradient-text">quanto sai por ano</span>?
          </h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="glass-card p-6">
              <div className="text-sm text-muted-foreground">EmitaGo</div>
              <div className="mt-2 font-display text-4xl font-bold">R$ 720<span className="text-lg">/ano</span></div>
              <p className="mt-2 text-sm text-muted-foreground">12 × R$ 60 — e só paga os meses em que realmente usar.</p>
            </div>
            <div className="glass-card p-6">
              <div className="text-sm text-muted-foreground">IOB Emissor</div>
              <div className="mt-2 font-display text-4xl font-bold">R$ 1.020<span className="text-lg">/ano</span></div>
              <p className="mt-2 text-sm text-muted-foreground">12 × R$ 85 — R$ 300/ano a mais que o EmitaGo.</p>
            </div>
            <div className="glass-card p-6 border-primary/40">
              <div className="text-sm text-muted-foreground">Com CIOT (20 emissões/mês)</div>
              <div className="mt-2 font-display text-4xl font-bold">R$ 1.080 <span className="text-base text-muted-foreground">vs</span> R$ 1.619<span className="text-lg">/ano</span></div>
              <p className="mt-2 text-sm text-muted-foreground">
                EmitaGo: 12 × (R$ 60 + 20 × R$ 1,50). IOB + CIOT (20 créditos/mês): 12 × (R$ 85 + R$ 49,90).
                R$ 538,80/ano a mais no IOB, porque lá o CIOT é um pacote mensal fixo e no EmitaGo você
                paga só por emissão.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PARA QUEM */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-card p-8">
            <h2 className="font-display text-2xl font-bold">EmitaGo vale mais a pena se você:</h2>
            <ul className="mt-6 space-y-3 text-sm md:text-base">
              {EMITAGO_FIT.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary-glow mt-1 shrink-0" />
                  <span className="text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-8">
            <h2 className="font-display text-2xl font-bold">IOB Emissor pode valer mais a pena se você:</h2>
            <ul className="mt-6 space-y-3 text-sm md:text-base">
              {IOB_FIT.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary-glow mt-1 shrink-0" />
                  <span className="text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">Perguntas frequentes</div>
          <h2 className="font-display text-3xl md:text-4xl font-bold">Dúvidas sobre o comparativo, respondidas.</h2>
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
            Teste o EmitaGo e <span className="gradient-text">compare na prática</span>.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Ative um CNPJ por R$ 60 no mês e emita sem limite.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.02] transition"
              style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
            >
              Falar no WhatsApp <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              to="/planos"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-4 text-base font-medium hover:bg-white/5 transition"
            >
              Ver planos
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4 text-primary-glow" /> Atendimento humano, das 07h às 00h
          </p>
        </div>
      </section>
    </div>
  );
}
