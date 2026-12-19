import { createFileRoute, Link } from "@tanstack/react-router";
import { WHATSAPP_CERTIFICADO_URL } from "@/lib/whatsapp";
import { CERTIFICADO_A1_CPF_URL, CERTIFICADO_A1_CNPJ_URL } from "@/lib/certificado";
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  KeyRound,
  Building2,
  User,
  Video,
  ShieldCheck,
  Check,
  Zap,
  Clock,
  Lock,
  Wifi,
  Target,
} from "lucide-react";

const faqs: { q: string; a: string; link?: { label: string; to: string } }[] = [
  {
    q: "Quanto custa o certificado digital A1?",
    a: "R$ 129,90, pagamento único, com 12 meses de validade. Não há taxa de emissão, mensalidade ou custo escondido — é esse preço, esse modelo, essa velocidade.",
  },
  {
    q: "Qual é a validade do certificado A1?",
    a: "12 meses a partir da emissão. Avisamos com antecedência quando chegar a hora de renovar, para a sua operação nunca parar.",
  },
  {
    q: "Como funciona a emissão por videoconferência?",
    a: "Você compra pelo botão Comprar A1 CPF ou Comprar A1 CNPJ, agenda a videochamada no melhor horário e entra na reunião com o RG em mãos. Um agente credenciado valida os seus dados em minutos e o arquivo A1 é liberado na hora, pronto para instalar. Se preferir, também pode chamar no WhatsApp.",
  },
  {
    q: "Qual a diferença entre o A1 para CPF e para CNPJ?",
    a: "O A1 CPF (e-CPF) é o certificado da pessoa física: assina documentos, acessa o e-CAC e o gov.br em nível ouro. O A1 CNPJ (e-CNPJ) é o certificado da empresa: emite NF-e, NFC-e, NFS-e, CT-e e MDF-e e acessa SEFAZ e prefeituras. Os dois custam R$ 129,90.",
  },
  {
    q: "O que preciso ter em mãos para emitir?",
    a: "Documento de identidade com foto (RG) e CPF do titular ou do representante legal. Para CNPJ, também o cartão CNPJ e o contrato social. E um computador ou celular com câmera para a videochamada.",
  },
  {
    q: "Quem emite o certificado digital A1?",
    a: "A emissão é feita em parceria com a Rede Certi, com validação 100% online por videoconferência, dentro dos padrões ICP-Brasil.",
  },
  {
    q: "Quem compra o certificado ganha o 1º mês grátis do EmitaGo?",
    a: "Sim. Quem emite o A1 com a gente ganha o primeiro mês do emissor EmitaGo grátis. Depois, o plano é R$ 60 por CNPJ ativo por mês até 5 CNPJs (R$ 40 por CNPJ acima de 5), sem fidelidade.",
    link: { label: "Conhecer os planos", to: "/planos" },
  },
  {
    q: "Como renovar o certificado digital A1 vencido ou perto de vencer?",
    a: "É só comprar um novo A1 CPF ou CNPJ por R$ 129,90 e fazer a validação por videoconferência: o novo certificado sai com 12 meses de validade e você instala no lugar do antigo. Não precisa esperar vencer — renovar antes evita parar a emissão de notas.",
  },
  {
    q: "MEI precisa de certificado digital A1?",
    a: "Para emitir NF-e de produto, sim: o MEI usa o A1 CNPJ (e-CNPJ) para assinar a nota na SEFAZ. Para NFS-e de serviço pelo Emissor Nacional, o login gov.br costuma bastar. Se você vende mercadoria, o A1 CNPJ de R$ 129,90 resolve.",
  },
  {
    q: "O certificado A1 serve para emitir NF-e, NFC-e, NFS-e, CT-e e MDF-e?",
    a: "Sim. O A1 CNPJ assina NF-e, NFC-e, NFS-e, CT-e e MDF-e nos sistemas emissores, incluindo o EmitaGo (R$ 60 por CNPJ/mês, pré-pago, sem fidelidade). Quem emite o A1 com a gente ainda ganha o 1º mês do emissor grátis.",
    link: { label: "Ver planos do emissor", to: "/planos" },
  },
  {
    q: "E se eu precisar de ajuda para instalar o certificado?",
    a: "O suporte especializado na instalação está incluso. A nossa equipe acompanha você do começo ao fim — do agendamento da videochamada até o certificado instalado e pronto para emitir nota.",
  },
];

export const Route = createFileRoute("/certificado-digital")({
  head: () => ({
    meta: [
      { title: "Certificado Digital A1 Online CPF e CNPJ R$ 129,90 | EmitaGo" },
      {
        name: "description",
        content:
          "R$ 129,90 — certificado digital A1 online CPF ou CNPJ. Comprar ou renovar com emissão por videoconferência em minutos, 12 meses de validade. Para MEI, empresa e NF-e.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "EmitaGo" },
      { property: "og:type", content: "product" },
      { property: "og:url", content: "https://www.emitago.com.br/certificado-digital" },
      { property: "og:title", content: "Certificado Digital A1 Online CPF e CNPJ — R$ 129,90" },
      {
        property: "og:description",
        content:
          "A1 CPF ou CNPJ com 12 meses de validade. Emitido em minutos por videochamada. Sem token, sem cartório.",
      },
      { property: "og:image", content: "https://www.emitago.com.br/og-emita.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "675" },
      { property: "og:image:alt", content: "EmitaGo — Certificado Digital A1 para CPF e CNPJ" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Certificado Digital A1 Online CPF e CNPJ — R$ 129,90" },
      { name: "twitter:description", content: "Emissão 100% online por videoconferência. 12 meses de validade." },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
      { name: "twitter:image:alt", content: "EmitaGo — Certificado Digital A1 para CPF e CNPJ" },
    ],
    links: [
      { rel: "canonical", href: "https://www.emitago.com.br/certificado-digital" },
      { rel: "alternate", hrefLang: "pt-BR", href: "https://www.emitago.com.br/certificado-digital" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.emitago.com.br/certificado-digital" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Certificado Digital A1 CPF e CNPJ",
          description:
            "Certificado Digital A1 para pessoa física (CPF) ou pessoa jurídica (CNPJ), emitido 100% online por videoconferência ICP-Brasil, com 12 meses de validade.",
          brand: { "@type": "Brand", name: "EmitaGo" },
          category: "Certificado Digital ICP-Brasil",
          image: ["https://www.emitago.com.br/og-emita.png"],
          offers: [
            {
              "@type": "Offer",
              name: "Certificado Digital A1 CPF (e-CPF) 12 meses",
              sku: "A1-CPF",
              price: "129.90",
              priceCurrency: "BRL",
              priceValidUntil: "2027-12-31",
              availability: "https://schema.org/InStock",
              url: CERTIFICADO_A1_CPF_URL,
              seller: { "@type": "Organization", name: "EmitaGo" },
            },
            {
              "@type": "Offer",
              name: "Certificado Digital A1 CNPJ (e-CNPJ) 12 meses",
              sku: "A1-CNPJ",
              price: "129.90",
              priceCurrency: "BRL",
              priceValidUntil: "2027-12-31",
              availability: "https://schema.org/InStock",
              url: CERTIFICADO_A1_CNPJ_URL,
              seller: { "@type": "Organization", name: "EmitaGo" },
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
            { "@type": "ListItem", position: 2, name: "Certificado Digital A1", item: "https://www.emitago.com.br/certificado-digital" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: CertificadoDigital,
});

const models = [
  {
    tag: "Pessoa Jurídica",
    title: "A1 CNPJ",
    href: CERTIFICADO_A1_CNPJ_URL,
    cta: "Comprar A1 CNPJ",
    subtitle: "Para sua empresa, MEI ou escritório contábil.",
    icon: Building2,
    accent: "var(--gradient-primary)",
    bullets: [
      "Emissão de NFe, NFCe, NFSe, CTe e MDFe",
      "Assinatura de contratos e procurações",
      "Acesso ao e-CAC, SEFAZ e prefeituras",
      "Instala em qualquer computador, sem token",
    ],
  },
  {
    tag: "Pessoa Física",
    title: "A1 CPF",
    href: CERTIFICADO_A1_CPF_URL,
    cta: "Comprar A1 CPF",
    subtitle: "Para você, autônomo, profissional ou MEI.",
    icon: User,
    accent: "linear-gradient(135deg, #2859bd, #E85A2C)",
    bullets: [
      "Assinatura de documentos com validade jurídica",
      "Acesso ao portal e-CAC e Receita Federal",
      "Login no Gov.br em nível ouro",
      "Envio de declarações e recibos digitais",
    ],
  },
];

const steps = [
  { icon: Target, title: "1. Escolha", desc: "CPF ou CNPJ. Um preço, um modelo, zero enrolação." },
  { icon: Video, title: "2. Videochamada", desc: "Validação em minutos com um agente credenciado, direto do seu celular." },
  { icon: Zap, title: "3. Pronto", desc: "Arquivo A1 liberado na hora, pronto para emitir nota e assinar tudo." },
];

const objections = [
  { icon: Lock, title: "Chega de token perdido", desc: "A1 é arquivo digital. Instala no PC e acabou. Sem USB, sem leitora, sem drama." },
  { icon: Clock, title: "Chega de fila em cartório", desc: "Videoconferência do sofá. Não precisa sair de casa, não precisa reconhecer firma." },
  { icon: Wifi, title: "Chega de sistema fora do ar", desc: "Emissão direta pelo EmitaGo — se der problema, a gente resolve por você." },
  { icon: ShieldCheck, title: "Chega de sustos com validade", desc: "Avisamos com antecedência quando renovar. Você nunca mais perde o prazo." },
];

function CertificadoDigital() {
  return (
    <div className="min-h-screen text-foreground overflow-x-hidden" style={{ background: "var(--gradient-hero)" }}>
      {/* NAV */}

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-14">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4 flex items-center gap-2">
              <KeyRound className="w-3.5 h-3.5" /> Certificado Digital A1
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.02]">
              Seu <span className="gradient-text">certificado digital A1</span> em minutos.
              <br />
              Sem token. Sem cartório. Sem desculpa
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              A1 para CPF ou CNPJ por <strong className="text-foreground">R$ 129,90</strong>, com 12 meses de validade e
              emissão 100% online por videochamada. Você entra na reunião com o RG na mão e sai com o certificado
              instalado — do sofá, do escritório, de onde estiver.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={CERTIFICADO_A1_CPF_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.02] transition"
                style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
              >
                Comprar A1 CPF <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={CERTIFICADO_A1_CNPJ_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.02] transition"
                style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
              >
                Comprar A1 CNPJ <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={WHATSAPP_CERTIFICADO_URL} target="_blank" rel="noopener noreferrer"
                className="text-sm font-medium text-primary-glow underline underline-offset-2 hover:opacity-80"
              >
                Prefere pelo WhatsApp?
              </a>
              <div className="text-sm text-muted-foreground flex items-center gap-2">
                <Video className="w-4 h-4 text-primary-glow" /> Validação por videoconferência
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-xs text-muted-foreground">
              <span className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-primary-glow" /> ICP-Brasil</span>
              <span className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-primary-glow" /> Aceito pela Receita, SEFAZ e prefeituras</span>
              <span className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-primary-glow" /> Suporte na instalação incluso</span>
            </div>
          </div>

          {/* PRICE CARD */}
          <div
            className="relative glass-card p-8 md:p-10 glow-ring border-primary/40"
            style={{ background: "linear-gradient(180deg, rgba(23,21,43,0.55), rgba(23,21,43,0.55))" }}
          >
            <span className="absolute -top-3 left-8 text-[10px] uppercase tracking-widest rounded-full px-3 py-1 font-semibold" style={{ background: "var(--gradient-accent)", color: "var(--accent-foreground)" }}>
              Preço único
            </span>
            <div className="mt-3 font-display text-2xl font-bold">Certificado A1</div>
            <p className="text-sm text-muted-foreground mt-1">CPF ou CNPJ, você escolhe.</p>

            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-sm text-muted-foreground">R$</span>
              <span className="font-display text-7xl font-bold leading-none">129</span>
              <span className="text-lg text-muted-foreground">,90</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">pagamento único · 12 meses de validade</div>

            <ul className="mt-8 space-y-3 text-sm">
              {[
                "A1 CPF ou CNPJ (você escolhe)",
                "Emissão por videochamada em minutos",
                "12 meses de validade",
                "Arquivo digital — sem token, sem cartão",
                "Compatível com NFe, NFCe, NFSe, CTe e MDFe",
                "Suporte especializado na instalação",
                "1º mês grátis do EmitaGo para quem emite o A1",
              ].map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary-glow mt-0.5 shrink-0" />
                  <span className="text-foreground/90">{perk}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3">
              <a
                href={CERTIFICADO_A1_CPF_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-semibold text-accent-foreground hover:scale-[1.02] transition"
                style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
              >
                Comprar A1 CPF — R$ 129,90 <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={CERTIFICADO_A1_CNPJ_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-semibold text-accent-foreground hover:scale-[1.02] transition"
                style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
              >
                Comprar A1 CNPJ — R$ 129,90 <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={WHATSAPP_CERTIFICADO_URL} target="_blank" rel="noopener noreferrer"
                className="text-center text-sm font-medium text-primary-glow underline underline-offset-2 hover:opacity-80"
              >
                Prefere comprar pelo WhatsApp?
              </a>
            </div>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              Emissão em parceria com a{" "}
              <a
                href="https://redecerti.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-glow underline underline-offset-2 hover:opacity-80"
              >
                Rede Certi
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* MISSÃO */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="glass-card p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ background: "var(--gradient-primary)" }} />
          <div className="relative max-w-3xl">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Nossa missão</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
              Acabar com a <span className="gradient-text">burocracia fiscal</span> que trava o seu negócio
            </h2>
            <p className="mt-5 text-muted-foreground text-lg">
              Existe muita gente ganhando dinheiro complicando o que deveria ser simples: token que quebra, cartório que
              fecha, sistema que não responde, preço que muda toda hora. Aqui é diferente. <strong className="text-foreground">Um modelo, um preço, uma videochamada.</strong>{" "}
              Você compra, entra na reunião, valida e emite. Sem letras miúdas, sem upsell escondido, sem enrolação.
            </p>
          </div>
        </div>
      </section>

      {/* MODELOS */}
      <section id="modelos" className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Só trabalhamos com <span className="gradient-text">A1</span>. E tem motivo
          </h2>
          <p className="mt-3 text-muted-foreground">
            A1 é arquivo digital — instala no computador e pronto. Nada de token USB caindo, nada de leitora
            incompatível, nada de mídia extra pra comprar. É o certificado que resolve.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {models.map(({ tag, title, subtitle, icon: Icon, accent, bullets, href, cta }) => (
            <div key={title} className="glass-card p-8 flex flex-col hover:-translate-y-1 transition">
              <div className="flex items-center gap-4 mb-6">
                <span
                  className="w-14 h-14 rounded-2xl grid place-items-center shrink-0"
                  style={{ background: accent, boxShadow: "var(--shadow-glow)" }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-accent">{tag}</div>
                  <div className="font-display text-3xl font-bold leading-none mt-1">{title}</div>
                  <div className="text-xs text-muted-foreground mt-1.5">{subtitle}</div>
                </div>
              </div>

              <ul className="space-y-2.5 flex-1">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-foreground/90">
                    <Check className="w-4 h-4 text-primary-glow mt-0.5 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-white/5 flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-muted-foreground">R$</span>
                  <span className="font-display text-3xl font-bold ml-1">129,90</span>
                  <span className="text-xs text-muted-foreground ml-1">/ 12 meses</span>
                </div>
                <a
                  href={href} target="_blank" rel="noopener noreferrer"
                  className="text-sm font-medium text-primary-glow inline-flex items-center gap-1 hover:gap-2 transition-all"
                >
                  {cta} <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VIDEOCHAMADA */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
          <div className="glass-card p-8 md:p-10 relative overflow-hidden aspect-[4/3] flex flex-col justify-between">
            <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle at 30% 30%, rgba(40,89,189,0.5), transparent 60%)" }} />
            <div className="relative flex items-center gap-2 text-xs text-primary-glow">
              Validação por videochamada, cerca de 5 minutos
            </div>
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl grid place-items-center mb-4" style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}>
                <Video className="w-9 h-9 text-white" />
              </div>
              <div className="font-display text-2xl font-bold">Videoconferência ICP-Brasil</div>
              <p className="text-sm text-muted-foreground mt-2">
                RG em mãos, câmera ligada, 5 minutinhos. Ao final da chamada, seu A1 já está pronto.
              </p>
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Do <span className="gradient-text">clique à emissão</span> em minutos
            </h2>
            <p className="mt-4 text-muted-foreground">
              Chega de rodar cartório, chega de agendar autenticação, chega de esperar dias. A validação é feita por
              videochamada com um agente credenciado ICP-Brasil, no horário que der pra você.
            </p>

            <div className="mt-8 space-y-4">
              {steps.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="w-11 h-11 rounded-xl grid place-items-center shrink-0" style={{ background: "var(--gradient-primary)" }}>
                    <Icon className="w-5 h-5 text-white" />
                  </span>
                  <div>
                    <div className="font-display font-bold">{title}</div>
                    <div className="text-sm text-muted-foreground mt-0.5">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OBJEÇÕES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Você não precisa mais aguentar <span className="gradient-text">isso</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {objections.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card p-6 flex gap-4">
              <span className="w-11 h-11 rounded-xl grid place-items-center shrink-0" style={{ background: "var(--gradient-accent)" }}>
                <Icon className="w-5 h-5 text-white" />
              </span>
              <div>
                <div className="font-display text-lg font-bold">{title}</div>
                <div className="text-sm text-muted-foreground mt-1">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPRAR / RENOVAR / MEI / NF-e */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Comprar ou renovar <span className="gradient-text">certificado digital A1 online</span>
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Precisa comprar o primeiro certificado ou renovar o A1 que está vencendo? O processo é o mesmo: escolha
            CPF ou CNPJ, pague online R$ 129,90, envie os documentos e faça a validação por videoconferência. Em
            minutos o arquivo A1 está liberado, com 12 meses de validade — sem token, sem cartório e sem sair de casa.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Para <strong className="text-foreground">MEI e empresa que emite NF-e</strong>, o certificado certo é o A1
            CNPJ (e-CNPJ): ele assina NF-e, NFC-e, NFS-e, CT-e e MDF-e. Combinando com o emissor EmitaGo, quem emite
            o A1 ganha o 1º mês do emissor grátis; depois são R$ 60 por CNPJ/mês, pré-pago e sem fidelidade, com
            suporte humano das 07h às 00h.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link to="/planos" className="text-primary-glow font-medium underline underline-offset-2 hover:opacity-80">Planos do emissor</Link>
            <Link to="/solucoes/$slug" params={{ slug: "nfe" }} className="text-primary-glow font-medium underline underline-offset-2 hover:opacity-80">Sistema de emissão de NF-e</Link>
            <Link to="/solucoes/$slug" params={{ slug: "nfce" }} className="text-primary-glow font-medium underline underline-offset-2 hover:opacity-80">Sistema de emissão de NFC-e</Link>
            <Link to="/solucoes/$slug" params={{ slug: "nfse" }} className="text-primary-glow font-medium underline underline-offset-2 hover:opacity-80">Sistema de emissão de NFS-e</Link>
            <Link to="/para-mei" className="text-primary-glow font-medium underline underline-offset-2 hover:opacity-80">EmitaGo para MEI</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-3xl mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Perguntas frequentes sobre o <span className="gradient-text">certificado digital A1</span>
          </h2>
        </div>

        <div className="max-w-3xl space-y-4">
          {faqs.map(({ q, a, link }) => (
            <div key={q} className="glass-card p-6 md:p-7">
              <h3 className="font-display text-lg font-bold">{q}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {a}
                {link && (
                  <>
                    {" "}
                    <Link to={link.to} className="text-primary-glow font-medium underline underline-offset-2 hover:opacity-80">
                      {link.label}
                    </Link>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>

        <p className="max-w-3xl mt-10 text-sm text-muted-foreground">
          Quer entender melhor? Leia no blog:{" "}
          <Link to="/blog/$slug" params={{ slug: "certificado-digital-a1-a3" }} className="text-primary-glow underline underline-offset-2 hover:opacity-80">
            Certificado Digital A1 ou A3: qual escolher?
          </Link>
          {", "}
          <Link to="/blog/$slug" params={{ slug: "renovacao-certificado-digital" }} className="text-primary-glow underline underline-offset-2 hover:opacity-80">
            Renovação do certificado digital
          </Link>
          {" e "}
          <Link to="/blog/$slug" params={{ slug: "revogacao-certificado" }} className="text-primary-glow underline underline-offset-2 hover:opacity-80">
            Revogação de certificado
          </Link>
          .
        </p>
      </section>

      {/* CTA */}
      <section id="emitir" className="max-w-5xl mx-auto px-6 py-24">
        <div
          className="glass-card p-10 md:p-14 text-center relative overflow-hidden glow-ring border-primary/40"
          style={{ background: "linear-gradient(180deg, rgba(23,21,43,0.55), rgba(23,21,43,0.55))" }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            R$ <span className="gradient-text">129,90</span>. Uma videochamada.
            <br />
            Seu certificado pronto hoje
          </h2>
          <p className="mt-5 text-muted-foreground text-lg max-w-2xl mx-auto">
            Não tem letras miúdas. Não tem taxa escondida. Não tem upgrade obrigatório. É esse preço, esse modelo, essa
            velocidade.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={CERTIFICADO_A1_CPF_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-9 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.02] transition"
              style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
            >
              Comprar A1 CPF — R$ 129,90 <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={CERTIFICADO_A1_CNPJ_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-9 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.02] transition"
              style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
            >
              Comprar A1 CNPJ — R$ 129,90 <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
            <a
              href={WHATSAPP_CERTIFICADO_URL} target="_blank" rel="noopener noreferrer"
              className="text-sm font-medium text-primary-glow underline underline-offset-2 hover:opacity-80"
            >
              Prefere comprar pelo WhatsApp?
            </a>
            <Link to="/" className="text-sm font-medium hover:text-primary-glow transition">
              Voltar ao início
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
