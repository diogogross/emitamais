import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { WHATSAPP_URL, WHATSAPP_CERTIFICADO_URL } from "@/lib/whatsapp";
import { CERTIFICADO_A1_CPF_URL, CERTIFICADO_A1_CNPJ_URL } from "@/lib/certificado";
import {
  ArrowUpRight,
  FileText,
  Zap,
  ShieldCheck,
  Smartphone,
  Cloud,
  Repeat,
  CreditCard,
  Truck,
  Store,
  Sparkles,
  Check,
  ArrowRight,
  KeyRound,
  Shirt,
  Wrench,
  Croissant,
  Stethoscope,
  Plus,
  ShoppingCart,
  Briefcase,
  ClipboardList,
  Sprout,
  Scissors,
  Warehouse,
  Car,
  Headphones,
  Clock3,
  UserRound,
  MessageCircle,
} from "lucide-react";


// Fotografias reais da Pexels (licença gratuita), escolhidas para cada mensagem da Hero.
import heroSlide1 from "@/hero-slide1.webp";
const heroPerson = heroSlide1;
const heroPerson2 = "https://images.pexels.com/photos/21405528/pexels-photo-21405528.jpeg?auto=compress&cs=tinysrgb&w=1280&q=70";
const truckHero = "https://images.pexels.com/photos/15595843/pexels-photo-15595843.jpeg?auto=compress&cs=tinysrgb&w=1280&q=70";
const heroServicos = "https://images.pexels.com/photos/10318045/pexels-photo-10318045.jpeg?auto=compress&cs=tinysrgb&w=1280&q=70";
const heroMaquininha = "https://images.pexels.com/photos/8834118/pexels-photo-8834118.jpeg?auto=compress&cs=tinysrgb&w=1280&q=70";
const heroProduto = "https://images.pexels.com/photos/4487383/pexels-photo-4487383.jpeg?auto=compress&cs=tinysrgb&w=1280&q=70";



import dashboardMock from "@/assets/dashboard-real.jpg";
import dashboardList from "@/assets/dashboard-list.jpg";
import emissaoOndeVende from "@/assets/emissao-onde-vende.webp";
import dashEmpresa from "@/assets/screens/dash-empresa.png";
import pdvScreen from "@/assets/screens/pdv.png";
import nfeScreen from "@/assets/screens/nfe.png";
import { heroMockup, heroMockupVertical } from "@/assets/hero-mockup-images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Emissor de NF-e Online a partir de R$ 60/CNPJ | EmitaGo"
      },
      {
        name: "description",
        content:
          "Emita nota fiscal online: NF-e, NFC-e, NFS-e, CT-e e MDF-e por R$ 60/CNPJ/mês até 5 CNPJs. Pré-pago, sem fidelidade e emissão ilimitada no mês pago.",
      },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "author", content: "EmitaGo" },
      { name: "application-name", content: "EmitaGo" },
      { name: "theme-color", content: "#24113f" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "EmitaGo" },
      { property: "og:url", content: "https://www.emitago.com.br/" },
      {
        property: "og:title",
        content: "Emissor de Notas Fiscais Online com preço por CNPJ | EmitaGo",
      },
      {
        property: "og:description",
        content:
          "Emita NF-e, NFS-e, NFC-e, CT-e e MDF-e online. Pague R$ 60 por CNPJ/mês até 5 CNPJs ou R$ 40 acima de 5, no modelo pré-pago, sem fidelidade e sem taxa de implementação.",
      },
      { property: "og:image", content: "https://www.emitago.com.br/og-emita.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "675" },
      { property: "og:image:alt", content: "EmitaGo — emissor de notas fiscais online" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Emissor de Notas Fiscais Online com preço por CNPJ | EmitaGo",
      },
      {
        name: "twitter:description",
        content:
          "Emita NF-e, NFS-e, NFC-e, CT-e e MDF-e online. Planos pré-pagos de R$ 60 por CNPJ/mês até 5 CNPJs e R$ 40 acima de 5, sem fidelidade e sem taxa de implementação.",
      },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
      { name: "twitter:image:alt", content: "EmitaGo — emissor de notas fiscais online" },
    ],
    links: [
      { rel: "canonical", href: "https://www.emitago.com.br/" },
      { rel: "alternate", hrefLang: "pt-BR", href: "https://www.emitago.com.br/" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.emitago.com.br/" },
      { rel: "preload", as: "image", href: heroMockup, fetchpriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "EmitaGo",
          applicationCategory: "BusinessApplication",
          applicationSubCategory: "Fiscal invoicing software",
          operatingSystem: "Web browser",
          url: "https://www.emitago.com.br/",
          inLanguage: "pt-BR",
          description:
            "Sistema online para emissão de NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e NFP-e. Oferece recursos relacionados ao CIOT conforme a operação. Gerencie múltiplos CNPJs no mesmo painel, com preço por CNPJ conforme a quantidade contratada.",
          featureList: [
            "Emissão de NFe",
            "Emissão de NFCe",
            "Emissão de NFSe",
            "Emissão de CTe e CTeOS",
            "Emissão de MDFe",
            "Emissão de NFPe",
            "Recursos relacionados ao CIOT, conforme a operação",
            "PDV online",
            "Acesso pelo celular, tablet e computador",
          ],
          offers: [
            {
              "@type": "Offer",
              name: "Plano por CNPJ — até 5 CNPJs",
              price: 60.00,
              priceCurrency: "BRL",
              url: "https://www.emitago.com.br/planos",
              description: "R$ 60,00 por CNPJ/mês para contratação de até 5 CNPJs. Modelo pré-pago, sem fidelidade.",
            },
            {
              "@type": "Offer",
              name: "Plano por CNPJ — acima de 5 CNPJs",
              price: 40.00,
              priceCurrency: "BRL",
              url: "https://www.emitago.com.br/planos",
              description: "R$ 40,00 por CNPJ/mês na contratação de mais de 5 CNPJs. Modelo pré-pago, sem fidelidade.",
            },
          ],
          provider: { "@id": "https://www.emitago.com.br/#organization" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          "@id": "https://www.emitago.com.br/#produto",
          name: "EmitaGo — Sistema Emissor de Notas Fiscais",
          url: "https://www.emitago.com.br/",
          description: "Sistema fiscal online para múltiplos CNPJs. Pré-pago: R$ 60,00 por CNPJ/mês até 5 CNPJs e R$ 40,00 acima de 5, sem fidelidade e sem taxa de implementação.",
          image: "https://www.emitago.com.br/og-emita.png",
          category: "Software de emissão fiscal",
          brand: {
            "@type": "Brand",
            name: "EmitaGo",
          },
          offers: [
            {
              "@type": "Offer",
              name: "Plano por CNPJ — até 5 CNPJs",
              price: 60.00,
              priceCurrency: "BRL",
              url: "https://www.emitago.com.br/planos",
              description: "R$ 60,00 por CNPJ/mês para contratação de até 5 CNPJs. Modelo pré-pago, sem fidelidade.",
            },
            {
              "@type": "Offer",
              name: "Plano por CNPJ — acima de 5 CNPJs",
              price: 40.00,
              priceCurrency: "BRL",
              url: "https://www.emitago.com.br/planos",
              description: "R$ 40,00 por CNPJ/mês na contratação de mais de 5 CNPJs. Modelo pré-pago, sem fidelidade.",
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "EmitaGo | Emissor de Nota Fiscal Online",
          url: "https://www.emitago.com.br/",
          inLanguage: "pt-BR",
          description:
            "Página oficial do EmitaGo, emissor de notas fiscais online e soluções de Certificado Digital A1.",
          isPartOf: { "@id": "https://www.emitago.com.br/#website" },
          about: [
            { "@type": "Thing", name: "Emissão de nota fiscal eletrônica" },
            { "@type": "Thing", name: "Certificado Digital A1" },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "O EmitaGo funciona para qualquer segmento?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Sim. Atendemos comércio, serviços, indústria, transporte e produtor rural, com os principais documentos fiscais em um único sistema.",
              },
            },
            {
              "@type": "Question",
              name: "Quais documentos fiscais o EmitaGo emite?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "NFe, NFCe, NFSe, CTe, CTeOS, MDFe, NFPe e CIOT, conforme a operação e a integração fiscal disponível.",
              },
            },
            {
              "@type": "Question",
              name: "Preciso instalar algum programa para usar o sistema?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Não. O EmitaGo funciona 100% online pelo navegador, no computador, tablet ou celular. Também pode rodar em maquininhas Smart POS Android homologadas.",
              },
            },
            {
              "@type": "Question",
              name: "Quanto custa o EmitaGo e como funciona o pré-pago?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "O EmitaGo funciona no modelo pré-pago: R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs e R$ 40,00 por CNPJ ativo/mês acima de 5 CNPJs. Sem fidelidade ou cartão de crédito.",
              },
            },
            {
              "@type": "Question",
              name: "Posso gerenciar vários CNPJs no mesmo painel?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Sim. Você pode gerenciar múltiplos CNPJs no mesmo painel. O valor por CNPJ ativo é de R$ 60,00/mês para até 5 CNPJs e R$ 40,00/mês acima de 5. O pagamento é antecipado e contempla somente os CNPJs contratados.",
              },
            },
            {
              "@type": "Question",
              name: "Preciso pagar nos meses em que não emitir notas?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "O modelo é pré-pago. Você paga antecipadamente pelo mês em que precisar usar cada CNPJ. Nos meses em que não precisar emitir, não é necessário pagar pelo uso daquele CNPJ, conforme as condições comerciais contratadas.",
              },
            },
            {
              "@type": "Question",
              name: "Vocês atendem NFSe da minha cidade?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "O EmitaGo possui integrações com municípios brasileiros. Para confirmar uma cidade específica, consulte nossa equipe.",
              },
            },
            {
              "@type": "Question",
              name: "Quanto custa e como funciona o Certificado Digital A1?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "O Certificado Digital A1 para CPF ou CNPJ custa R$ 129,90, tem validade de 12 meses e pode ser emitido 100% online por videoconferência.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});;

// Fotos reais Pexels (licença gratuita) por público, com degradê escuro sobre a imagem
const cardProdutorRural = "https://images.pexels.com/photos/31226932/pexels-photo-31226932.jpeg?auto=compress&cs=tinysrgb&w=1280&q=70";
const audienceCards = [
  { badge: "Mais vendido", audience: "Comércio e varejo", docs: "NF-e + NFC-e no PDV", slug: "nfce", desc: "Vendeu, emitiu: cupom fiscal na maquininha, no celular ou no computador, sem travar a fila do caixa.", icon: Store, img: heroMaquininha, alt: "Atendimento em balcão de comércio com maquininha de cartão" },
  { badge: "Mais vendido", audience: "Prestador de serviço", docs: "NFS-e sem portal travando", slug: "nfse", desc: "Nota de serviço integrada ao município, sem depender do emissor nacional lento na hora de faturar.", icon: Briefcase, img: heroServicos, alt: "Profissional prestando serviço em salão" },
  { badge: "CT-e · MDF-e · CIOT", audience: "Transporte e guincho", docs: "CT-e, MDF-e e CIOT", slug: "cte", desc: "Documento da carga e do frete no mesmo lugar, do celular, mesmo sem NF-e da carga quando ela é dispensada. CIOT R$ 1,50 por emissão, separado.", icon: Truck, img: truckHero, alt: "Caminhão em rodovia" },
  { badge: "Sem papelada", audience: "Produtor rural", docs: "NFP-e simplificada", slug: "nfpe", desc: "Nota do produtor rural legalizada e simples de emitir, sem papelada e sem ir até a cidade.", icon: Sprout, img: cardProdutorRural, alt: "Colheita de soja com colheitadeira e caminhão no Brasil" },
];


const features = [
  { icon: Zap, title: "Emissão em segundos", desc: "Fluxo otimizado, do cadastro à autorização SEFAZ." },
  { icon: ShieldCheck, title: "Regras fiscais atualizadas", desc: "Recursos fiscais mantidos conforme as integrações e atualizações do sistema." },
  { icon: Smartphone, title: "100% responsivo", desc: "Celular, tablet ou desktop — mesma experiência." },
  { icon: CreditCard, title: "Recebimentos integrados", desc: "Pix, cartão e boleto direto no sistema." },
  { icon: Cloud, title: "Online em nuvem", desc: "Acesse de qualquer lugar, com backups automáticos." },
  { icon: Repeat, title: "Atualizações fiscais", desc: "Acompanhe mudanças fiscais sem precisar refazer seu fluxo de emissão." },
];

const planPerks = [
  "Documentos fiscais: NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e NFP-e, além de recursos relacionados ao CIOT",
  "Emissão ilimitada de notas no mês pago para cada CNPJ ativo",
  "Gerenciamento de múltiplos CNPJs no mesmo painel, com cobrança individual por CNPJ ativo",
  "Modelo pré-pago: pague apenas pelos meses em que precisar emitir",
  "Sem fidelidade e sem multa por cancelamento",
  "Sem taxa de implementação",
  "PDV online integrado",
  "Atualizações fiscais e suporte conforme as condições do plano",
];

function Index() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll progress bar (rAF-throttled to avoid layout thrash per scroll event)
    const bar = progressRef.current;
    let ticking = false;
    const update = () => {
      ticking = false;
      if (!bar) return;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? h.scrollTop / max : 0;
      bar.style.transform = `scaleX(${pct})`;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Reveal on scroll (IntersectionObserver)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -80px 0px" },
    );
    document
      .querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-stagger]")
      .forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen text-foreground overflow-x-clip" style={{ background: "var(--gradient-hero)" }}>
      {/* overflow-x-clip (não hidden): hidden cria contêiner de rolagem e quebra o sticky dos cards mobile */}
      {/* Scroll progress */}
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />


      <main id="main-content">
      {/* HERO NOVA (19/12/2026, aprovada pelo Diogo).
          Slides antigos preservados: componente HeroSlider logo abaixo,
          intacto e sem uso. Para voltar aos slides, trocar <HeroNova />
          por <HeroSlider />. Backup da home anterior: branch
          backup-home-slides-2026-12-19. */}
      <HeroNova />


      {/* CLIENTES marquee */}
      <section className="border-y border-white/5 py-10 overflow-hidden bg-black/20 relative z-10">
        <div className="text-center mb-6 px-6">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-2">Segmentos atendidos</div>
          <h2 className="font-display text-2xl md:text-3xl font-bold">
            Emissor de notas fiscais online para <span className="gradient-text">diferentes tipos de negócio</span>
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />
          <div className="flex gap-5 animate-marquee whitespace-nowrap" aria-label="Exemplos de segmentos atendidos">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex gap-5 shrink-0" aria-hidden={i === 1}>
                {[
                  { name: "Borracharia 24h", seg: "Automotivo", color: "#111111", Icon: Car, style: "font-black italic" },
                  { name: "Borracharia Regis", seg: "Pneus", color: "#1F1F1F", Icon: Wrench, style: "font-black tracking-tight" },
                  { name: "Borracharia Duarte", seg: "Automotivo", color: "#E85A2C", Icon: Car, style: "font-black" },
                  { name: "Zahra Estética", seg: "Saúde e Beleza", color: "#8E2C8E", Icon: Sparkles, style: "italic font-semibold tracking-wide" },
                  { name: "Clínica Tânia Fidalgo", seg: "Estética", color: "#C2185B", Icon: Scissors, style: "italic font-semibold" },
                  { name: "Clínica Dra. Poly Moema", seg: "Estética", color: "#0071BC", Icon: Stethoscope, style: "font-bold" },
                  { name: "KM Transportes Rodoviários", seg: "Cargas", color: "#003DA5", Icon: Truck, style: "font-black tracking-tight" },
                  { name: "Uppertruck Express", seg: "Transportadora", color: "#E30613", Icon: Truck, style: "font-black italic" },
                  { name: "Ultra Logística", seg: "Transporte e Armazenagem", color: "#004D40", Icon: Warehouse, style: "font-black tracking-tight" },
                  { name: "Coronel Box 7", seg: "Automotivo", color: "#1F1F1F", Icon: Car, style: "font-black tracking-tight" },
                ].map((b) => (

                  <div
                    key={b.name + i}
                    className="flex items-center gap-3 rounded-2xl bg-white px-5 py-3 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)] ring-1 ring-black/5"
                  >
                    <span
                      className="w-10 h-10 rounded-xl grid place-items-center text-white shrink-0"
                      style={{ background: b.color }}
                    >
                      <b.Icon className="w-5 h-5" strokeWidth={2.4} />
                    </span>
                    <div className="flex flex-col leading-tight">
                      <span
                        className={`font-display text-base ${b.style}`}
                        style={{ color: b.color }}
                      >
                        {b.name}
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-black/50">{b.seg}</span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SEGMENTOS */}
      <section className="section-light w-full" data-reveal="up">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-24">
          <h2 className="text-center font-display text-3xl md:text-4xl font-bold mb-12">
            O <span className="gradient-text">emissor fiscal</span> entende o seu <span className="font-extrabold">segmento</span> para você não ter limites
          </h2>
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
            data-reveal-stagger
          >
            {[
              { icon: Truck, label: "Transportadora" },
              { icon: Shirt, label: "Moda e Vestuário" },
              { icon: Wrench, label: "Oficinas" },
              { icon: Store, label: "Comércio e Varejo" },
              { icon: Croissant, label: "Panificadora e Confeitaria" },
              { icon: Stethoscope, label: "Saúde e Clínicas" },
            ].map((s) => (
              <div
                key={s.label}
                className="glass-card p-6 flex flex-col items-center text-center gap-4 transition-transform hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-full bg-[oklch(0.95_0.02_295)] grid place-items-center">
                  <s.icon className="w-7 h-7" style={{ color: "oklch(0.45 0.22 295)" }} />
                </div>
                <span className="text-sm font-medium leading-tight">{s.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <div className="glass-card px-6 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-current grid place-items-center opacity-70">
                <Plus className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium">Diversos segmentos atendidos</span>
            </div>
          </div>
        </div>
      </section>



      {/* PRODUTO showcase */}
      <section id="produto" className="section-light section-connector w-full" data-reveal="up"><div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <div className="glass-card p-2 glow-ring">
              <img
                src={dashboardMock}
                alt="Dashboard do sistema EmitaGo"
                loading="lazy" decoding="async"
                width={1600}
                height={720}
                className="w-full rounded-xl"
              />
            </div>
            <div className="glass-card p-2 glow-ring mt-5 ml-8 md:ml-16 hidden sm:block">
              <img
                src={dashboardList}
                alt="Tela de listagem de notas fiscais do EmitaGo"
                loading="lazy" decoding="async"
                width={1600}
                height={1008}
                className="w-full rounded-xl"
              />
            </div>
          </div>


          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">O produto</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Tecnologia completa com <span className="gradient-text">praticidade</span> em cada detalhe.
            </h2>
            <p className="mt-5 text-muted-foreground text-lg">
              Um sistema modular e responsivo — construído para empresas e contadores que precisam de conformidade sem complexidade.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {features.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="glass-card p-5 hover:-translate-y-0.5 transition">
                  <div className="w-10 h-10 rounded-xl grid place-items-center mb-3" style={{ background: "var(--gradient-primary)" }}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="font-semibold">{title}</div>
                  <p className="text-sm text-muted-foreground mt-1">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div></section>

      {/* DOCUMENTOS — MOCKUP 02/01/2027: dor + preço + CTA + cards por público (aguardando aprovação do Diogo) */}
      <section id="documentos" className="section-dark section-connector w-full" data-reveal="scale"><div className="max-w-7xl mx-auto px-6 py-24">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Para quem emite todo dia</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Sua nota travou? Emite em segundos, <span className="gradient-text">com gente de verdade no suporte.</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e, NFP-e e CIOT num sistema só, no computador, no celular e na maquininha. A EmitaGo cadastra sua empresa, você só emite.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 rounded-3xl ring-1 ring-white/10 bg-white/[0.04] p-6 md:p-8">
          <div>
            <div className="font-display text-4xl md:text-5xl font-bold text-white leading-none">R$ 60<span className="text-xl md:text-2xl text-white/70 font-semibold">/CNPJ/mês</span></div>
            <div className="mt-2 text-sm text-white/75">Pré-pago, sem fidelidade, emissão ilimitada no mês pago.</div>
          </div>
          <ul className="space-y-2 text-sm text-white/85">
            <li className="flex items-center gap-2"><Headphones className="w-4 h-4 text-accent" /> Suporte humano das 07h à meia-noite, sem robô</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent" /> 20 empresas ativas emitindo · 943 documentos emitidos</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-accent" /> Cadastro feito pela EmitaGo, você confere e emite</li>
          </ul>
          <div className="flex flex-wrap gap-3 lg:ml-auto">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3.5 font-semibold text-[#06351c] hover:brightness-110 transition">
              <MessageCircle className="w-5 h-5" /> Falar no WhatsApp
            </a>
            <a href="/planos" className="inline-flex items-center gap-2 rounded-full ring-1 ring-white/30 px-6 py-3.5 font-semibold text-white hover:bg-white/10 transition">
              Ver planos <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-4 relative order-2 lg:order-1">
            {/* Padrão agência EmitaGo: cor chapada, tipografia gigante, dispositivos limpos, sem cara de IA */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none h-full min-h-[560px] rounded-[2rem] overflow-hidden ring-1 ring-white/10 bg-[#0a1a3f]">
              <div className="relative flex items-center justify-between px-6 pt-6">
                <div className="font-display text-xl font-bold text-white">Emita<span className="text-[#22c55e]">Go</span></div>
                <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#0a1a3f]">Suporte humano 07h–00h</span>
              </div>
              <div className="relative px-6 mt-4 font-display font-extrabold leading-[0.95] text-white text-[44px]">
                PC.<br />Celular.<br /><span className="text-[#22c55e]">Maquininha.</span>
              </div>

              {/* Computador */}
              <div className="absolute left-1/2 -translate-x-[58%] bottom-40 w-[92%] max-w-[340px]">
                <div className="rounded-t-xl bg-[#111827] p-1.5 pb-0 ring-1 ring-white/25">
                  <div className="rounded-t-lg bg-white overflow-hidden">
                    <div className="flex items-center justify-between bg-[#0a1a3f] px-3 py-1.5">
                      <span className="text-[10px] font-bold text-white">Emita<span className="text-[#22c55e]">Go</span></span>
                      <span className="text-[9px] font-semibold text-white/80">Dashboard</span>
                    </div>
                    <div className="px-3 py-2.5">
                      <div className="flex gap-1.5">
                        {["NF-e", "NFS-e", "CT-e"].map((d) => (
                          <span key={d} className="rounded-md bg-[#e8eefc] px-2 py-1 text-[9px] font-bold text-[#0a1a3f]">{d} ✓</span>
                        ))}
                      </div>
                      <div className="mt-2.5 flex items-end gap-1 h-10" aria-hidden="true">
                        {[35, 55, 42, 68, 52, 82, 64, 95].map((h, i) => (
                          <span key={i} className={`flex-1 rounded-sm ${i === 7 ? "bg-[#22c55e]" : "bg-[#16306e]"}`} style={{ height: `${h}%` }} />
                        ))}
                      </div>
                      <div className="mt-1.5 text-[9px] font-semibold text-slate-500">Emissões do mês · sem dado real</div>
                    </div>
                  </div>
                </div>
                <div className="mx-auto h-2 w-[112%] -ml-[6%] rounded-b-xl bg-[#1f2937] ring-1 ring-white/20" />
              </div>

              {/* Celular com tela real do PDV em homologação */}
              <div className="absolute left-4 bottom-6 w-[34%] max-w-[140px] rounded-[1.4rem] bg-black p-1.5 ring-1 ring-white/30 shadow-[0_18px_40px_rgba(0,0,0,0.55)]">
                <img src={pdvScreen} alt="Tela real do PDV EmitaGo em ambiente de homologação" loading="lazy" decoding="async" className="block w-full h-auto rounded-[1.05rem]" />
              </div>

              {/* Maquininha PDV */}
              <div className="absolute right-4 bottom-6 w-[30%] max-w-[128px] rounded-[1.1rem] bg-[#f97316] p-2 pt-3 shadow-[0_18px_40px_rgba(0,0,0,0.55)] ring-1 ring-black/20">
                <div className="mx-auto mb-2 h-1.5 w-3/5 rounded-full bg-black/35" aria-hidden="true" />
                <div className="rounded-lg bg-white px-2 py-2.5 text-center">
                  <div className="mx-auto grid place-items-center w-6 h-6 rounded-full bg-[#22c55e] text-white text-xs font-bold">✓</div>
                  <div className="mt-1 text-[10px] font-extrabold text-slate-900 leading-tight">NFC-e<br />autorizada</div>
                  <div className="text-[8px] font-semibold text-slate-500">direto na maquininha</div>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-1" aria-hidden="true">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <span key={i} className="h-1.5 rounded-full bg-black/30" />
                  ))}
                </div>
              </div>

              <div className="absolute right-4 top-[36%] rounded-xl bg-white px-3 py-2 shadow-lg">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-900"><span className="grid place-items-center w-4 h-4 rounded-full bg-[#22c55e] text-white text-[9px]">✓</span> NF-e autorizada</div>
                <div className="text-[10px] text-slate-500">direto na SEFAZ</div>
              </div>
              <div className="absolute left-4 top-[47%] rounded-xl bg-white px-3 py-2 shadow-lg">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-900"><span className="grid place-items-center w-4 h-4 rounded-full bg-[#22c55e] text-white text-[9px]">✓</span> CT-e + MDF-e</div>
                <div className="text-[10px] text-slate-500">CIOT R$ 1,50/emissão</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 order-1 lg:order-2">
            {/* Mobile: cards empilham ao rolar (sticky stacking); desktop: grade 2x2 */}
            <div className="flex flex-col gap-4 sm:grid sm:grid-cols-2 sm:h-full">
              {audienceCards.map(({ badge, audience, docs, slug, desc, icon: Icon, img, alt }, i) => (
                <a
                  key={slug}
                  href={`/solucoes/${slug}`}
                  style={{ top: `calc(84px + ${i * 16}px)`, zIndex: i + 1 }}
                  className="group overflow-hidden rounded-2xl p-6 ring-1 ring-white/15 flex flex-col min-h-[340px] sm:min-h-[320px] max-sm:motion-safe:sticky sm:relative max-sm:shadow-[0_-12px_40px_rgba(0,0,0,0.55)] bg-[#0a1a3f] sm:hover:ring-white/40 sm:hover:-translate-y-1 sm:transition-all sm:duration-300"
                >
                  <img src={img} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                  {/* Degradê escuro: foto aparece no topo, texto branco legível embaixo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050d24]/[0.96] via-[#050d24]/70 via-45% to-[#050d24]/15" aria-hidden="true" />
                  <div className="relative flex flex-col h-full">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl grid place-items-center bg-white text-[#0a1a3f] shadow-lg">
                        <Icon className="w-5 h-5" strokeWidth={2} />
                      </div>
                      <span className="shrink-0 rounded-full bg-[#22c55e] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#052e16]">{badge}</span>
                    </div>
                    <div className="mt-auto pt-16">
                      <div className="text-xs uppercase tracking-[0.2em] text-[#4ade80] font-bold">{audience}</div>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-white leading-tight">{docs}</h3>
                      <p className="mt-2 text-sm text-white/90 leading-relaxed">{desc}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-white group-hover:gap-2 transition-all">
                        Ver como funciona <ArrowRight className="w-4 h-4 text-[#4ade80]" />
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 glass-card p-6 flex flex-wrap items-center gap-4 justify-between">
          <div className="text-sm text-muted-foreground">
            <span className="text-foreground font-medium">Extras inclusos:</span> TEF, multiempresas, IBPT automático, XML para a contabilidade. Contador? Parceria white-label R$ 40/CNPJ acima de 5.
          </div>
          <a href="/planos" className="text-sm font-medium text-primary-glow inline-flex items-center gap-1 hover:gap-2 transition-all">
            Ver planos <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div></section>

      {/* RECURSOS: responsive/mobile */}
      <section id="recursos" className="section-light section-connector w-full" data-reveal="left"><div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="order-2 lg:order-1">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Multiplataforma</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Do PDV ao mobile — <span className="gradient-text">sem perder controle.</span>
            </h2>
            <p className="mt-5 text-slate-700 text-lg leading-relaxed">
              Dashboard da empresa, PDV e emissores móveis. Mesma experiência fluida em qualquer tela.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Dashboard em tempo real com métricas de emissão",
                "PDV completo com integração de meios de pagamento",
                "Cadastros simplificados de produtos, clientes e empresas",
                "Emissão em lote e envio automático por e-mail",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-slate-800">
                  <span className="mt-0.5 w-5 h-5 rounded-full grid place-items-center shrink-0" style={{ background: "var(--gradient-primary)" }}>
                    <Check className="w-3 h-3 text-white" />
                  </span>
                  <span className="font-medium">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div
              className="absolute inset-0 -z-10 blur-3xl opacity-60"
              style={{ background: "radial-gradient(circle at 60% 40%, oklch(0.7 0.25 305 / 0.4), transparent 65%)" }}
            />
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {[
                { label: "Dash Empresa", src: dashEmpresa },
                { label: "PDV", src: pdvScreen },
                { label: "NFe", src: nfeScreen },
              ].map(({ label, src }, i) => (
                <div
                  key={label}
                  className="glass-card p-2 flex flex-col animate-float overflow-hidden"
                  style={{ animationDelay: `${(i % 3) * 0.6}s` }}
                >
                  <div className="rounded-lg overflow-hidden ring-1 ring-white/10 bg-white/5">
                    <img
                      src={src}
                      alt={`Tela ${label} do sistema EmitaGo`}
                      loading="lazy" decoding="async"
                      className="w-full h-auto block"
                    />
                  </div>
                  <div className="flex items-center justify-between px-1 pt-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                    <span>{label}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div></section>

      {/* EMISSÃO ONDE A VENDA ACONTECE */}
      <section id="smartpos" className="section-light w-full" data-reveal="up"><div className="max-w-7xl mx-auto px-6 py-20 md:py-24">
        <img
          src={emissaoOndeVende}
          alt="Emissão onde a venda acontece — NFC-e direto na maquininha, no celular ou com TEF integrado"
          width={1696}
          height={1392}
          loading="lazy" decoding="async"
          className="w-full rounded-3xl"
        />

        {/* Marquee de adquirentes */}
        <div className="mt-14">
          <p className="text-center text-[11px] uppercase tracking-[0.3em] text-muted-foreground">Homologado com as principais adquirentes</p>
          <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
              {[0, 1].map((copy) => (
                <div key={copy} aria-hidden={copy === 1} className="flex items-center gap-12 pr-12 shrink-0">
                  {[
                    { name: "Vero", color: "#1F3D8A", style: "font-black italic tracking-tight" },
                    { name: "Stone", color: "#00A868", style: "font-bold lowercase tracking-tight" },
                    { name: "PagBank", color: "#0B8E4E", style: "font-semibold" },
                    { name: "Mercado Pago", color: "#2D9CDB", style: "font-semibold" },
                    { name: "Clover", color: "#149954", style: "font-semibold lowercase" },
                    { name: "Rede Itaú", color: "#EE4D2D", style: "font-black lowercase tracking-tight" },
                    { name: "Azulzinha", color: "#1F3D8A", style: "font-bold lowercase tracking-tight" },
                    { name: "Bin Fiserv", color: "#E85A2C", style: "font-black lowercase" },
                    { name: "Sicredi", color: "#00995D", style: "italic font-bold" },
                    { name: "Getnet", color: "#E4002B", style: "font-black lowercase tracking-tight" },
                    { name: "Cielo", color: "#003A70", style: "font-semibold lowercase" },
                    { name: "SiPag", color: "#7BB53C", style: "font-black lowercase tracking-tight" },
                  ].map((brand) => (
                    <span key={brand.name} className={`font-display text-xl md:text-2xl whitespace-nowrap opacity-70 ${brand.style}`} style={{ color: brand.color }}>
                      {brand.name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div></section>


      {/* CERTIFICADO DIGITAL */}
      <section id="certificado" className="section-light section-connector w-full" data-reveal="up"><div className="max-w-7xl mx-auto px-6 py-24">
        <div className="glass-card relative overflow-hidden p-10 md:p-14">
          <div
            className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl opacity-40 pointer-events-none"
            style={{ background: "var(--gradient-primary)" }}
          />
          <div
            className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{ background: "var(--gradient-accent)" }}
          />
          <div className="relative grid lg:grid-cols-[1.4fr_auto] gap-10 items-center">
            <div className="max-w-2xl">
              <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4 flex items-center gap-2">
                <KeyRound className="w-3.5 h-3.5" /> Certificado Digital
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
                Seu <span className="gradient-text">certificado digital</span> pronto em minutos.
              </h2>
              <p className="mt-5 text-muted-foreground text-lg">
                Certificado Digital A1 CPF e CNPJ — sem token, sem cartão, sem leitora. Emissão 100% online, com
                validação por videoconferência e suporte especializado do começo ao fim.
              </p>
              <div className="mt-6 inline-flex items-baseline gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">por apenas</span>
                <span className="text-sm text-muted-foreground">R$</span>
                <span className="font-display text-3xl font-bold gradient-text leading-none">129,90</span>
              </div>
            </div>
            <div className="flex flex-col gap-3 shrink-0">
              <a
                href={CERTIFICADO_A1_CPF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.03] transition"
                style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
              >
                Comprar A1 CPF
                <ArrowUpRight className="w-5 h-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={CERTIFICADO_A1_CNPJ_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.03] transition"
                style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
              >
                Comprar A1 CNPJ
                <ArrowUpRight className="w-5 h-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={WHATSAPP_CERTIFICADO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-sm font-medium text-primary-glow underline underline-offset-2 hover:opacity-80"
              >
                Prefere pelo WhatsApp?
              </a>
            </div>
          </div>
        </div>
      </div></section>



      {/* SUPORTE HUMANO — cores de alto contraste */}
      <section id="suporte" className="section-light section-connector w-full" data-reveal="up">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#dbe4f5] bg-white p-8 md:p-12 lg:p-14 text-[#17152b] shadow-[0_25px_70px_-25px_rgba(36,17,63,0.22)]">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl opacity-20"
              style={{ background: "radial-gradient(circle, #8ab8ff 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full blur-3xl opacity-20"
              style={{ background: "radial-gradient(circle, #d5a8ff 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div className="relative grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-14 items-center">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#cbd9f3] bg-[#eef4ff] px-4 py-2 text-xs font-semibold tracking-wide text-[#244b9b]">
                  <Headphones className="h-4 w-4 text-[#2859bd]" />
                  SUPORTE EMITAGO
                </div>
                <h2 className="mt-5 font-display text-3xl md:text-5xl font-bold leading-tight text-[#17152b]">
                  Aqui você fala com <span className="text-[#2859bd]">pessoas de verdade.</span>
                </h2>
                <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-[#45445a]">
                  Ficou com dúvida na emissão de uma nota ou precisa de ajuda com o sistema? Nosso time está pronto para conversar e ajudar você a seguir com sua rotina fiscal.
                </p>
                <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4 text-sm text-[#34334a]">
                  <div className="inline-flex items-center gap-2.5">
                    <Clock3 className="h-5 w-5 text-[#2859bd]" />
                    <span><strong className="text-[#17152b]">Das 07h às 00h</strong> — horário de atendimento</span>
                  </div>
                  <div className="inline-flex items-center gap-2.5">
                    <UserRound className="h-5 w-5 text-[#2859bd]" />
                    <span>Atendimento humano, sem chatbot</span>
                  </div>
                </div>
              </div>
              <div className="relative flex flex-col items-start lg:items-center gap-3">
                <a
                  href="https://wa.me/5554991193146?text=Ol%C3%A1%21%20Estou%20no%20site%20da%20EmitaGo%20e%20preciso%20de%20ajuda%20com%20o%20sistema."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2859bd] px-7 py-4 text-sm md:text-base font-semibold text-white shadow-[0_10px_25px_-8px_rgba(40,89,189,0.55)] transition hover:bg-[#1f469a] hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2859bd] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  <MessageCircle className="h-5 w-5" />
                  Falar com nosso suporte
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <span className="text-xs text-[#65647a]">Chame a equipe pelo WhatsApp</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className="section-dark section-connector w-full" data-reveal="scale"><div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Planos</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Preços que <span className="gradient-text">cabem no seu bolso.</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Comece pequeno, escale sem trocar de sistema. Sem taxa de implementação.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto items-stretch">
          <div
            className="relative glass-card p-8 md:p-10 flex flex-col glow-ring border-primary/40"
            style={{ background: "linear-gradient(180deg, oklch(0.35 0.15 300 / 0.5), oklch(0.22 0.09 295 / 0.5))" }}
          >
            <span className="absolute -top-3 left-8 text-[10px] uppercase tracking-widest rounded-full px-3 py-1 font-semibold" style={{ background: "var(--gradient-accent)", color: "var(--accent-foreground)" }}>
              Plano único
            </span>
            <div className="mt-3 font-display text-2xl font-bold">EmitaGo</div>
            <p className="text-sm text-muted-foreground mt-1">Pré-pago: pague pelo CNPJ que usar, sem fidelidade.</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-sm text-muted-foreground">R$</span>
              <span className="font-display text-5xl md:text-6xl font-bold">60</span>
              <span className="text-sm text-muted-foreground"> / CNPJ ativo / mês de uso</span>
            </div>
            <div className="mt-2 text-sm leading-relaxed text-muted-foreground">
              <span className="block font-semibold text-foreground">SISTEMA PRÉ-PAGO</span>
              <span className="mt-2 block">Pague somente pelo mês que utilizar!</span>
              <span className="mt-2 block">Sem contratos, sem fidelidade e sem necessidade de cartão de crédito. O pagamento antecipado libera o mês de uso de cada CNPJ; você ativa somente os CNPJs que precisar.</span>
              <span className="mt-4 block font-semibold text-foreground">VALORES POR CNPJ:</span>
              <ul className="mt-2 space-y-2">
                <li>R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs.</li>
                 <li>R$ 40,00 por CNPJ ativo/mês para empresas com mais de 5 CNPJs.</li>
              </ul>
              <span className="mt-3 block">Cada CNPJ ativo é cobrado individualmente. O pagamento contempla apenas os CNPJs contratados.</span>
            </div>
            <ul className="mt-6 space-y-3 text-sm flex-1">
              {planPerks.map((perk) => (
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
            style={{ background: "linear-gradient(180deg, oklch(0.35 0.15 300 / 0.5), oklch(0.22 0.09 295 / 0.5))" }}
          >
            <span className="absolute -top-3 left-8 text-[10px] uppercase tracking-widest rounded-full px-3 py-1 font-semibold" style={{ background: "var(--gradient-accent)", color: "var(--accent-foreground)" }}>
              Combo
            </span>
            <div className="mt-3 font-display text-2xl font-bold">Certificado Digital A1</div>
            <p className="text-sm text-muted-foreground mt-1">PJ ou PF, emissão 100% online em minutos.</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-sm text-muted-foreground">a partir de R$</span>
              <span className="font-display text-6xl font-bold">129</span>
              <span className="text-sm text-muted-foreground">,90</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm flex-1">
              {[
                "Certificado Digital A1 PJ ou PF",
                "Ganhe o 1º mês grátis do EmitaGo",
                "Validade de 12 meses",
                "Emissão 100% online, sem sair de casa",
                "Compatível com NFe, NFCe, NFSe, CTe e MDFe",
                "Suporte especializado na instalação",
              ].map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary-glow mt-0.5 shrink-0" />
                  <span className="text-foreground/85">{perk}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <a
                href={CERTIFICADO_A1_CPF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full py-3 font-semibold text-accent-foreground hover:scale-[1.02] transition"
                style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
              >
                Comprar A1 CPF
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={CERTIFICADO_A1_CNPJ_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full py-3 font-semibold text-accent-foreground hover:scale-[1.02] transition"
                style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
              >
                Comprar A1 CNPJ
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={WHATSAPP_CERTIFICADO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-sm font-medium text-primary-glow underline underline-offset-2 hover:opacity-80"
              >
                Prefere pelo WhatsApp?
              </a>
            </div>
          </div>
        </div>



      </div></section>

      {/* CONFIANÇA E CAPACIDADES */}
      <section id="depoimentos" className="section-dark section-connector w-full" data-reveal="up">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Feito para a rotina fiscal</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Menos complexidade, <span className="gradient-text">mais controle.</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Recursos pensados para empresas, contadores e profissionais que precisam emitir documentos fiscais com praticidade.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              { title: "Operação online", text: "Acesse a emissão e a gestão fiscal de onde estiver, sem depender de instalação local.", icon: Cloud },
              { title: "Documentos integrados", text: "Centralize NFe, NFCe, NFSe, CTe, MDFe e outros documentos em um único ambiente.", icon: FileText },
              { title: "Mais produtividade", text: "Automatize tarefas da rotina fiscal e mantenha as informações organizadas em um só lugar.", icon: Zap },
            ].map((item) => (
              <article key={item.title} className="glass-card p-7">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 ring-1 ring-primary/20 grid place-items-center mb-5">
                  <item.icon className="w-5 h-5 text-primary-glow" />
                </div>
                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="numeros" className="section-light section-connector w-full" data-reveal="left">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="glass-card p-8 md:p-14 relative overflow-hidden">
            <div
              className="absolute inset-0 -z-10 opacity-40"
              style={{ background: "radial-gradient(circle at 20% 30%, oklch(0.7 0.25 305 / 0.35), transparent 60%)" }}
            />
            <div className="max-w-3xl">
              <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Estrutura do produto</div>
              <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
                Uma plataforma fiscal <span className="gradient-text">completa.</span>
              </h2>
              <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
                Emissão online, PDV, certificado digital e recursos para diferentes necessidades fiscais, com uma experiência simples de usar.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ["NFe", "Nota Fiscal eletrônica"],
                ["NFCe", "Nota para consumidor"],
                ["NFSe", "Nota de serviço"],
                ["CTe / MDFe", "Transporte e logística"],
              ].map(([value, label]) => (
                <div key={value} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="font-display text-2xl font-bold gradient-text">{value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-light section-connector w-full" data-reveal="right">
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Perguntas frequentes</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-950">
              Dúvidas sobre o <span className="gradient-text">emissor de notas fiscais EmitaGo.</span>
            </h2>
            <p className="mt-4 text-slate-600 text-lg">
              Respostas rápidas sobre o EmitaGo e o Certificado Digital.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {[
              {
                q: "O EmitaGo funciona para qualquer segmento?",
                a: "Sim. Atendemos comércio, serviços, indústria, transporte e produtor rural, com os principais documentos fiscais em um único sistema.",
              },
              {
                q: "Quais documentos fiscais o EmitaGo emite?",
                a: "NFe, NFCe, NFSe, CTe, CTeOS, MDFe, NFPe e CIOT, conforme a operação e a integração fiscal disponível.",
              },
              {
                q: "Preciso instalar algum programa para usar o sistema?",
                a: "Não. O EmitaGo funciona 100% online pelo navegador, no computador, tablet ou celular. Também pode rodar em maquininhas Smart POS Android homologadas.",
              },
              {
                q: "Quanto custa o EmitaGo e como funciona o pré-pago?",
                a: "O EmitaGo funciona no modelo pré-pago: R$ 60,00 por CNPJ ativo/mês para até 5 CNPJs e R$ 40,00 por CNPJ ativo/mês acima de 5 CNPJs. Sem fidelidade ou cartão de crédito.",
              },
              {
                q: "Posso gerenciar vários CNPJs no mesmo painel?",
                a: "Sim. Você pode gerenciar múltiplos CNPJs no mesmo painel. O valor por CNPJ ativo é de R$ 60,00/mês para até 5 CNPJs e R$ 40,00/mês acima de 5. O pagamento é antecipado e contempla somente os CNPJs contratados.",
              },
              {
                q: "Preciso pagar nos meses em que não emitir notas?",
                a: "O modelo é pré-pago. Você paga antecipadamente pelo mês em que precisar usar cada CNPJ. Nos meses em que não precisar emitir, não é necessário pagar pelo uso daquele CNPJ, conforme as condições comerciais contratadas.",
              },
              {
                q: "Vocês atendem NFSe da minha cidade?",
                a: "O EmitaGo possui integrações com municípios brasileiros. Para confirmar uma cidade específica, consulte nossa equipe.",
              },
              {
                q: "Quanto custa e como funciona o Certificado Digital A1?",
                a: "O Certificado Digital A1 para CPF ou CNPJ custa R$ 129,90, tem validade de 12 meses e pode ser emitido 100% online por videoconferência.",
              },
            ].map((item) => (
              <details key={item.q} className="group rounded-2xl border border-slate-200 bg-white/90 px-5 py-4 shadow-sm open:pb-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&_::-webkit-details-marker]:hidden">
                  <span className="font-display text-base md:text-lg font-semibold text-slate-900">{item.q}</span>
                  <span className="w-8 h-8 rounded-full grid place-items-center border border-slate-200 bg-slate-50 text-primary-glow transition group-open:rotate-45 shrink-0">
                    <span className="text-lg leading-none">+</span>
                  </span>
                </summary>
                <p className="mt-3 pr-10 text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark section-connector w-full" data-reveal="scale"><div className="max-w-7xl mx-auto px-6 py-24">
        <div
          className="glass-card p-10 md:p-16 text-center relative overflow-hidden glow-ring"
          style={{ background: "linear-gradient(135deg, oklch(0.30 0.15 295 / 0.7), oklch(0.20 0.09 295 / 0.7))" }}
        >
          <div
            className="absolute inset-0 -z-10 opacity-40"
            style={{ background: "radial-gradient(circle at 30% 20%, oklch(0.7 0.25 305 / 0.6), transparent 60%), radial-gradient(circle at 70% 80%, oklch(0.75 0.2 60 / 0.4), transparent 55%)" }}
          />
          <h2 className="font-display text-4xl md:text-6xl font-bold max-w-3xl mx-auto">
            Pronto para modernizar <span className="gradient-text">sua emissão fiscal?</span>
          </h2>
          <p className="mt-5 text-muted-foreground text-lg max-w-xl mx-auto">
            Fale com nosso time e descubra como o EmitaGo pode acelerar sua operação.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-accent-foreground hover:scale-[1.02] transition"
              style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
            >
              Começar agora <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="#planos" className="rounded-full border border-white/15 px-7 py-4 font-medium hover:bg-white/5 transition">
              Ver planos e condições
            </a>
          </div>
        </div>
      </div></section>

      {/* SEO: páginas específicas de soluções fiscais */}
      <section aria-labelledby="solucoes-fiscais-title" className="border-t border-white/10 bg-[oklch(0.16_0.05_285)]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-16">
          <h2 id="solucoes-fiscais-title" className="font-display text-2xl md:text-3xl font-bold text-white">Sistema de notas fiscais online: conheça o EmitaGo</h2>
          <p className="mt-3 max-w-3xl text-sm md:text-base leading-relaxed text-white/70">O EmitaGo é um sistema de emissão de notas fiscais para empresas que precisam emitir documentos de produto, serviço, varejo e transporte. Compare os recursos, consulte a cobertura fiscal e escolha a solução adequada à sua operação.</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm">
            <li><a className="text-white font-semibold underline underline-offset-4 hover:text-white/80" href="/solucoes/sistema-notas-fiscais">Sistema de notas fiscais para empresas</a></li>
            <li><a className="text-white/85 underline-offset-4 hover:underline hover:text-white" href="/solucoes/nfe">Emissor de NF-e para produtos</a></li>
            <li><a className="text-white/85 underline-offset-4 hover:underline hover:text-white" href="/solucoes/nfce">NFC-e e cupom fiscal para varejo</a></li>
            <li><a className="text-white/85 underline-offset-4 hover:underline hover:text-white" href="/solucoes/pdv-smart-pos">PDV com NFC-e e Smart POS</a></li>
            <li><a className="text-white/85 underline-offset-4 hover:underline hover:text-white" href="/solucoes/nfse">Emissão de NFS-e para serviços</a></li>
            <li><a className="text-white/85 underline-offset-4 hover:underline hover:text-white" href="/solucoes/nfpe">Nota fiscal para produtor rural</a></li>
            <li><a className="text-white/85 underline-offset-4 hover:underline hover:text-white" href="/solucoes/cte">CT-e para transportadoras</a></li>
            <li><a className="text-white/85 underline-offset-4 hover:underline hover:text-white" href="/solucoes/cte-os">Emissor de CT-e OS modelo 67</a></li>
            <li><a className="text-white/85 underline-offset-4 hover:underline hover:text-white" href="/solucoes/mdfe">MDF-e para transporte de cargas</a></li>
            <li><a className="text-white/85 underline-offset-4 hover:underline hover:text-white" href="/solucoes/ciot">Emissor de CIOT e contratação de frete</a></li>
          </ul>
        </div>
      </section>

      </main>

    </div>
  );
}

const HERO_SLIDE_COUNT = 6;


const HERO_DOCS = ["NF-e", "NFC-e", "NFS-e", "CT-e", "CT-e OS", "MDF-e", "NFP-e", "CIOT", "Contra-CTE"];

function HeroNova() {
  return (
    <section className="relative overflow-hidden bg-white text-[#0b2a52]">
      {/* Hero vertical SÓ no mobile (v3 aprovada pelo Diogo em 29/12/2026):
          imagem vertical com a palavra EmitaGo inteira atrás da moça,
          título sobreposto no topo branco e CTA + preço abaixo.
          Desktop abaixo permanece idêntico ao aprovado. */}
      <div className="md:hidden">
        <div className="relative">
          <img
            src={heroMockupVertical}
            alt="Empresária sorrindo para a câmera e mostrando a maquininha com o PDV EmitaGo aberto, ao lado de notebook e celular com o emissor, em frente à marca EmitaGo gigante"
            width={1080} height={1122} fetchPriority="high" decoding="async"
            className="block w-full h-auto"
          />
          <div className="absolute inset-x-0 top-0 px-5 pt-6">
            <div className="font-display text-[1.65rem] font-extrabold leading-[1.08]">
              Emita nota fiscal<br />sem complicação.
            </div>
            <div aria-hidden="true" className="mt-2.5 h-1 w-10 rounded bg-[#16a34a]" />
          </div>
          <p className="absolute inset-x-0 bottom-[4%] px-5 text-center text-[13px] font-bold text-[#0b2a52]">No computador, no celular e na maquininha.</p>
        </div>
        <div className="flex items-center gap-5 px-5 py-5">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-[#16a34a] px-6 py-3.5 font-bold text-white">
            Começar agora <ArrowRight className="w-4 h-4" />
          </a>
          <div className="leading-none">
            <div className="font-display text-3xl font-black">R$ 60</div>
            <div className="text-sm font-semibold text-[#33506f]">/CNPJ/mês</div>
            <div className="mt-1 text-[10px] uppercase tracking-widest text-[#5b7694]">sem fidelidade</div>
          </div>
        </div>
      </div>
      <div className="relative hidden md:block">
        <picture>
          <img
            src={heroMockup}
            alt="Empresária sorrindo para a câmera e mostrando a maquininha com o PDV EmitaGo aberto, ao lado de notebook e celular com o emissor, em frente à marca EmitaGo gigante"
            width={1920} height={944} fetchPriority="high" decoding="async"
            className="block w-full h-auto"
          />
        </picture>
        {/* Link real sobre o botão da imagem (desktop) */}
        <a
          href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Começar agora pelo WhatsApp"
          className="hidden md:block absolute left-[3.4%] top-[72%] w-[17.2%] h-[8%] rounded-2xl z-10"
        />
        {/* Ligação de fundos: tom do site nas bordas + degradê no pé
            derretendo para o fundo escuro da seção Segmentos.
            Só CSS, sem animação e sem alterar a imagem aprovada. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_0%_0%,oklch(0.45_0.25_300/0.14),transparent_60%),radial-gradient(55%_45%_at_100%_100%,oklch(0.7_0.2_45/0.12),transparent_60%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-10 md:h-14 bg-[linear-gradient(to_bottom,oklch(0.18_0.08_295/0.35),transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 md:h-40 bg-[linear-gradient(to_bottom,transparent_0%,oklch(0.18_0.08_295/0.55)_55%,oklch(0.18_0.08_295)_100%)]" />
      </div>
    </section>
  );
}

function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n: number) => setI((n + HERO_SLIDE_COUNT) % HERO_SLIDE_COUNT);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % HERO_SLIDE_COUNT), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden">
        {/* Top gradient for menu legibility */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-40 md:h-48 z-30"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Slide (vertical transition via key change) */}
        <div key={i} className="hero-slide-vertical">
          {i === 0 ? <HeroSlide1 /> : i === 1 ? <HeroSlide2 /> : i === 2 ? <HeroSlide3 /> : i === 3 ? <HeroSlide4 /> : i === 4 ? <HeroSlide5 /> : <HeroSlide6 />}
        </div>

        {/* Controles do carrossel: dots + pausa acessível */}
        <div className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center gap-3 z-30">
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Continuar apresentação automática" : "Pausar apresentação automática"}
            className="grid place-items-center w-9 h-9 rounded-full bg-black/35 backdrop-blur border border-white/15 text-white text-xs font-semibold hover:bg-black/55 transition"
          >
            {paused ? "▶" : "Ⅱ"}
          </button>
          <div className="flex flex-col items-center justify-center gap-2">
            {Array.from({ length: HERO_SLIDE_COUNT }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setI(idx)}
                aria-label={`Ir para slide ${idx + 1}`}
                aria-current={idx === i ? "true" : undefined}
                className={`w-6 rounded-full transition-all ${
                  idx === i ? "h-10 bg-primary-glow" : "h-6 bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>

      </div>

    </section>

  );
}

function HeroFullBleed({
  image,
  alt,
  eyebrow,
  title,
  titleAccent,
  description,
  ctaLabel,
  ctaHref,
  ctaTo,
  secondaryLabel,
  secondaryHref,
  stats,
  eager = false,
  imagePosition = "center",
}: {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  ctaLabel: string;
  ctaHref?: string;
  ctaTo?: string;
  secondaryLabel: string;
  secondaryHref: string;
  stats: [string, string][];
  eager?: boolean;
  imagePosition?: string;
}) {
  const CtaEl: any = "a";
  const isExternalCta = (ctaHref || WHATSAPP_URL).startsWith("http");
  const ctaProps: any = {
    href: ctaHref || WHATSAPP_URL,
    ...(isExternalCta ? { target: "_blank", rel: "noopener noreferrer" } : {}),
  };
  return (
    <div className="relative overflow-hidden h-[560px] md:h-[600px] animate-fade-in bg-[oklch(0.16_0.08_295)]">
      {/* The image remains inside the slide on every viewport. On mobile it stays in the visual composition instead of entering normal flow. */}
      <img
        src={image}
        srcSet={image.includes("images.pexels.com") ? `${image.replace("w=1280", "w=640")} 640w, ${image} 1280w` : undefined}
        sizes="100vw"
        alt={alt}
        {...(eager
          ? { fetchPriority: "high" as const, decoding: "async" as const }
          : { loading: "lazy" as const, decoding: "async" as const })}
        width={1920}
        height={1088}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: imagePosition, filter: "brightness(1.12) saturate(1.06)" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(13,8,25,0.94) 0%, rgba(13,8,25,0.84) 29%, rgba(13,8,25,0.58) 48%, rgba(13,8,25,0.14) 72%, rgba(13,8,25,0) 100%), linear-gradient(0deg, rgba(13,8,25,0.20) 0%, transparent 34%)",
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-14 pt-28 pb-8 md:py-14 flex flex-col justify-start md:justify-end h-[560px] md:h-[600px] md:max-w-none">
        <div className="md:max-w-3xl">
          <div className="mb-3 text-[11px] md:text-sm uppercase tracking-[0.20em] md:tracking-[0.24em] font-semibold text-white/80">
            {eyebrow}
          </div>
          <h1 className="font-display text-[2rem] md:text-5xl lg:text-6xl font-bold leading-[1.04] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)] max-w-[22rem] md:max-w-none">
            {title} <span className="gradient-text">{titleAccent}</span>
          </h1>
          <p className="mt-4 text-sm md:text-base text-white/90 max-w-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
            {description}
          </p>
          <div className="mt-5 md:mt-6 flex flex-wrap items-center gap-3 md:gap-4">
            <CtaEl
              {...ctaProps}
              className="group inline-flex items-center gap-2 rounded-full px-5 md:px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:scale-[1.02]"
              style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
            >
              {ctaLabel}
              <ArrowUpRight className="w-4 h-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </CtaEl>
            <a href={secondaryHref} className="inline-flex items-center gap-2 text-sm font-medium text-white/95 hover:text-white">
              {secondaryLabel} <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="mt-5 md:mt-6 hidden sm:flex flex-wrap gap-5 md:gap-7 text-sm">
            {stats.map(([n, l]) => (
              <div key={l}>
                <div className="font-display text-xl md:text-2xl font-bold gradient-text">{n}</div>
                <div className="text-[10px] md:text-xs uppercase tracking-widest text-white/75 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroSlide1() {
  return (
    <HeroFullBleed
      image={heroPerson}
      alt="Empresário trabalhando em notebook em ambiente profissional iluminado"
      eyebrow="Plataforma completa de emissão fiscal"
      title="Emissor de NF-e online"
      titleAccent="a partir de R$ 60/CNPJ"
      description="Emita NF-e para produtos, NFC-e para o varejo e NFS-e para serviços, além de documentos de transporte, em um único sistema online. Integração com mais de 1.600 municípios para NFS-e. Sistema pré-pago, com valores por CNPJ conforme a quantidade contratada."
      ctaLabel="Conferir planos"
      ctaHref="#planos"
      secondaryLabel="Ver o produto"
      secondaryHref="#produto"
      stats={[
        ["+1.600", "municípios NFSe"],
        ["7", "documentos fiscais"],
        ["Online", "emissão fiscal"],
      ]}
      eager
      imagePosition="50% 35%"
    />
  );
}

function HeroSlide2() {
  return (
    <HeroFullBleed
      image={heroPerson2}
      alt="Profissional realizando atendimento online em escritório iluminado"
      eyebrow="Certificado Digital A1 CPF e CNPJ"
      title="Seu certificado digital"
      titleAccent="por apenas R$ 129,90."
      description="Emissão A1 CPF ou CNPJ 100% online por videoconferência, sem token, sem cartão e sem leitora. Pronto em minutos."
      ctaLabel="Emitir por R$ 129,90"
      ctaHref="/certificado-digital"
      secondaryLabel="Ver todos os modelos"
      secondaryHref="/certificado-digital"
      stats={[
        ["R$ 129,90", "A1 CPF ou CNPJ"],
        ["100%", "online"],
        ["Minutos", "para receber"],
      ]}
    />
  );
}

function HeroSlide3() {
  return (
    <HeroFullBleed
      image={truckHero}
      alt="Caminhão de carga trafegando por rodovia durante o dia"
      eyebrow="Documentos de transporte"
      title="Sua transportadora"
      titleAccent="sem nota travada."
      description="Emita CT-e e MDF-e ilimitados no mês ativo do CNPJ, consulte a calculadora da ANTT e utilize os recursos de CIOT com custo adicional. Tudo em um único sistema para sua operação de cargas."
      ctaLabel="Começar agora"
      ctaHref={WHATSAPP_URL}
      secondaryLabel="Ver documentos"
      secondaryHref="#documentos"
      stats={[
        ["CTe", "conhecimento de transporte"],
        ["MDFe", "manifesto eletrônico"],
        ["CIOT", "custo adicional"],
      ]}
    />
  );
}

function HeroSlide4() {
  return (
    <HeroFullBleed
      image={heroServicos}
      alt="Profissional realizando atendimento de beleza em salão"
      eyebrow="Nota Fiscal de Serviços"
      title="NFSe integrada com"
      titleAccent="+1.600 municípios."
      description="Emita nota de serviço da sua cidade em segundos. Integração direta com a prefeitura, sem precisar acessar portal externo."
      ctaLabel="Emitir NFSe agora"
      ctaHref={WHATSAPP_URL}
      secondaryLabel="Ver documentos"
      secondaryHref="#documentos"
      stats={[
        ["+1.600", "municípios integrados"],
        ["100%", "online"],
        ["1 clique", "envio à prefeitura"],
      ]}
    />
  );
}

function HeroSlide5() {
  return (
    <HeroFullBleed
      image={heroMaquininha}
      alt="Cliente realizando pagamento com cartão em um pequeno comércio"
      eyebrow="Cupom fiscal na maquininha"
      title="NFCe direto da"
      titleAccent="sua maquininha."
      description="Venda, receba e emita o cupom fiscal na mesma tela, com PDV integrado para Smart POS Android."
      ctaLabel="Testar na maquininha"
      ctaHref={WHATSAPP_URL}
      secondaryLabel="Ver documentos"
      secondaryHref="#documentos"
      stats={[
        ["Android", "smart POS"],
        ["Pix", "cartão e boleto"],
        ["WhatsApp", "envio automático"],
      ]}
    />
  );
}

function HeroSlide6() {
  return (
    <HeroFullBleed
      image={heroProduto}
      alt="Equipe conferindo mercadorias em um centro de distribuição"
      eyebrow="Nota Fiscal de Produto"
      title="NFe autorizada em"
      titleAccent="segundos."
      description="Emissão de Nota Fiscal Eletrônica para venda de produtos, com envio direto à SEFAZ, XML pronto para a contabilidade e DANFE em PDF."
      ctaLabel="Emitir NFe agora"
      ctaHref={WHATSAPP_URL}
      secondaryLabel="Ver documentos"
      secondaryHref="#documentos"
      stats={[
        ["Autorização", "fluxo online"],
        ["XML", "para contabilidade"],
        ["DANFE", "em PDF"],
      ]}
    />
  );
}





