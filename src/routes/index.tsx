import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CookieConsent, openCookiePreferences } from "@/components/CookieConsent";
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
  ChevronDown,
  Menu,
  X,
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





import womanPointing from "@/assets/hero-person.webp";
import dashboardMock from "@/assets/dashboard-real.jpg";
import dashboardList from "@/assets/dashboard-list.jpg";
import smartPos from "@/assets/smart-pos.webp";
import smartPosFrame from "@/assets/smart-pos-frame.jpg";
import dashEmpresa from "@/assets/screens/dash-empresa.png";
import pdvScreen from "@/assets/screens/pdv.png";
import nfeScreen from "@/assets/screens/nfe.png";
import docNfe from "@/assets/docs/nfe.jpg";
import docNfce from "@/assets/docs/nfce.jpg";
import docNfse from "@/assets/docs/nfse.jpg";
import docCte from "@/assets/docs/cte.jpg";
import docMdfe from "@/assets/docs/mdfe.jpg";
import docNfpe from "@/assets/docs/nfpe.jpg";

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20o%20EmitaGo.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Emissor de NF-e Online a partir de R$ 60/CNPJ | EmitaGo"
      },
      {
        name: "description",
        content:
          "Emita NF-e, NFC-e, NFS-e, CT-e e MDF-e online por R$ 60/CNPJ/mês até 5 CNPJs. Pré-pago, sem fidelidade e emissão ilimitada no mês pago.",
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
      { rel: "preload", as: "image", href: "/images/hero-dashboard-desktop.jpg", imageSizes: "100vw", fetchpriority: "high" },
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

const docTypes = [
  { name: "NFe", slug: "nfe", desc: "Nota Fiscal Eletrônica para venda de produtos, com envio direto à SEFAZ.", icon: FileText, image: docNfe },
  { name: "NFCe", slug: "nfce", desc: "PDV online integrado — cupom fiscal eletrônico para o varejo.", icon: ShoppingCart, image: docNfce },
  { name: "NFSe", slug: "nfse", desc: "Nota de serviço integrada a municípios brasileiros, conforme disponibilidade da integração.", icon: Briefcase, image: docNfse },
  { name: "CTe / CTeOS + CIOT", slug: "cte", desc: "Conhecimento de transporte para cargas e operações de serviço, com CIOT integrado para operações de transporte rodoviário.", icon: Truck, image: docCte },
  { name: "MDFe", slug: "mdfe", desc: "Manifesto eletrônico de documentos fiscais para o transporte.", icon: ClipboardList, image: docMdfe },
  { name: "NFPe", slug: "nfpe", desc: "Nota fiscal do produtor rural, emissão simplificada e legalizada.", icon: Sprout, image: docNfpe },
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <div className="min-h-screen text-foreground overflow-x-hidden" style={{ background: "var(--gradient-hero)" }}>
      {/* Scroll progress */}
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5 font-display text-xl font-bold" aria-label="EmitaGo — início">
            <img src="/logo%20transparente%20letra%20braca.png" alt="EmitaGo" width={160} height={48} className="w-36 sm:w-40 h-12 object-contain drop-shadow-[0_4px_12px_rgba(59,130,246,0.5)]" />
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <div className="relative group">
              <button
                type="button"
                className="hover:text-foreground transition inline-flex items-center gap-1"
                aria-haspopup="true"
              >
                EmitaGo
                <ChevronDown className="w-3.5 h-3.5 transition group-hover:rotate-180" />
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 z-50">
                <div className="min-w-[260px] rounded-2xl border border-white/10 bg-background/95 backdrop-blur-xl shadow-2xl p-2">
                  {docTypes.map((d) => (
                    <Link
                      key={d.name}
                      to="/solucoes/$slug"
                      params={{ slug: d.slug }}
                      className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-white/5 transition"
                    >
                      <span className="mt-0.5 shrink-0 w-8 h-8 rounded-lg grid place-items-center bg-white/5 ring-1 ring-white/10">
                        <d.icon className="w-4 h-4 text-primary-glow" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-semibold text-foreground">{d.name}</span>
                        <span className="block text-xs text-muted-foreground line-clamp-1">{d.desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <a href="#certificado" className="hover:text-foreground transition">Certificado Digital</a>
            <Link to="/planos" className="hover:text-foreground transition">Planos</Link>
            <Link to="/blog" className="hover:text-foreground transition">Blog</Link>
          </div>

          <Link
            to="/planos"
            className="hidden md:inline-flex group items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium hover:bg-white/5 transition"
          >
            Ver planos
            <ArrowUpRight className="w-4 h-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/5 text-foreground hover:bg-white/10 transition"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden mx-4 mt-1 rounded-2xl border border-white/10 bg-background/95 p-3 shadow-2xl backdrop-blur-xl"
          >
            <div className="grid gap-1">
              <a href="#documentos" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/5 transition">Documentos fiscais</a>
              <a href="#certificado" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/5 transition">Certificado Digital</a>
              <Link to="/planos" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/5 transition">Planos</Link>
              <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/5 transition">Blog</Link>
              <Link to="/planos" onClick={() => setMobileMenuOpen(false)} className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition">
                Ver planos <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="main-content">
      <HeroFixo />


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

      {/* DOCUMENTOS */}
      <section id="documentos" className="section-dark section-connector w-full" data-reveal="scale"><div className="max-w-7xl mx-auto px-6 py-24">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Documentos</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Sistema de notas fiscais para <span className="gradient-text">diferentes operações.</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Organize a emissão de NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e e NFP-e em uma plataforma online. Consulte a cobertura e as integrações disponíveis para cada operação.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Person on the left */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none rounded-[2rem] overflow-hidden ring-1 ring-white/10 shadow-[0_30px_80px_-20px_rgba(120,60,255,0.5)]">
              <img
                src={womanPointing}
                alt="Especialista do EmitaGo apresentando os tipos de documentos fiscais"
                loading="lazy" decoding="async"
                width={1280}
                height={1280}
                className="block w-full h-auto"
              />

              {/* corner tick marks */}
              <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-white/40 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-white/40 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-white/40 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-white/40 rounded-br-lg" />

              {/* floating chip */}
              <div className="hidden md:flex absolute top-6 left-6 items-center gap-2 rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/20 px-3.5 py-2 text-xs font-medium text-white animate-float shadow-lg">
                <Sparkles className="w-3.5 h-3.5 text-primary-glow" /> Emissão em segundos
              </div>

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 right-6 text-[10px] uppercase tracking-[0.3em] text-white/70">
                Especialista EmitaGo
              </div>
            </div>
          </div>





          {/* Cards on the right */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="grid sm:grid-cols-2 gap-4">
              {docTypes.map(({ name, desc, icon: Icon }, i) => (
                <article
                  key={name}
                  className="group relative overflow-hidden rounded-2xl p-5 md:p-6 ring-1 ring-white/10 bg-white/[0.03] hover:ring-primary-glow/50 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(120,60,255,0.35)] transition-all duration-300"
                >
                  <div
                    className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-40 group-hover:opacity-70 transition-opacity blur-3xl"
                    style={{ background: "var(--gradient-primary)" }}
                  />
                  <span className="absolute top-3 right-4 font-display text-4xl font-bold text-white/5 group-hover:text-white/10 transition-colors">
                    0{i + 1}
                  </span>
                  <div className="relative">
                    <div
                      className="w-12 h-12 rounded-xl grid place-items-center mb-4 ring-1 ring-white/15 group-hover:scale-110 transition-transform"
                      style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}
                    >
                      <Icon className="w-6 h-6 text-white" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white leading-none">{name}</h3>
                    <p className="mt-2 text-sm text-white/70 leading-relaxed line-clamp-3">{desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>




        <div className="mt-8 glass-card p-6 flex flex-wrap items-center gap-4 justify-between">
          <div className="text-sm text-muted-foreground">
            <span className="text-foreground font-medium">Extras inclusos:</span> TEF, Multiempresas, IBPT automático, XML para contabilidade.
          </div>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary-glow inline-flex items-center gap-1 hover:gap-2 transition-all">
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

      {/* SMART POS FRAME */}
      <section className="section-light w-full" data-reveal="up"><div className="max-w-7xl mx-auto px-6 py-20 md:py-24">
        <figure className="glass-card p-3 md:p-4 glow-ring overflow-hidden">
          <img
            src={smartPosFrame}
            alt="Ilustração: vendedor emitindo NF-e direto do Smart POS"
            loading="lazy" decoding="async"
            width={1600}
            height={900}
            className="w-full rounded-xl"
          />
        </figure>
        <figcaption className="mt-8 text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-3">Smart POS</div>
          <h3 className="font-display text-3xl md:text-4xl font-bold">
            Venda direto na <span className="gradient-text">Smart POS</span>.
          </h3>
        </figcaption>
      </div></section>

      {/* SMART POS */}
      <section id="smartpos" className="section-dark section-connector w-full" data-reveal="right"><div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-14 items-center">
          {/* Device */}
          <div className="relative flex justify-center">
            <div
              className="absolute inset-0 -z-10 blur-3xl opacity-60"
              style={{ background: "radial-gradient(circle at center, oklch(0.75 0.2 60 / 0.35), transparent 65%)" }}
            />
            <img
              src={smartPos}
              alt="Smart POS Android com sistema EmitaGo rodando NFCe"
              width={780}
              height={1400}
              loading="lazy" decoding="async"
              className="relative w-full max-w-sm animate-float drop-shadow-[0_40px_60px_rgba(0,0,0,0.45)]"
            />
          </div>

          {/* Copy + logo grid */}
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Smart POS</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Venda direto na <span className="gradient-text">Smart POS</span>.
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-xl">
              Nosso sistema PDV (NFCe) integra emissão fiscal e recebimento em Smart POS Android, conforme os meios de pagamento disponíveis no produto.
            </p>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-3">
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
                <div
                  key={brand.name}
                  className="rounded-2xl bg-white aspect-[16/9] grid place-items-center px-4 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)] ring-1 ring-black/5 hover:-translate-y-0.5 transition"
                >
                  <span
                    className={`font-display text-lg md:text-xl text-center leading-none ${brand.style}`}
                    style={{ color: brand.color }}
                  >
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="text-foreground font-medium">Smart POS</span>
              Android com NFCe integrada.
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="ml-auto font-medium text-primary-glow inline-flex items-center gap-1 hover:gap-2 transition-all">
                Quero minha Smart POS <ArrowRight className="w-4 h-4" />
              </a>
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
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.03] transition shrink-0"
              style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
            >
              Emitir agora
              <ArrowUpRight className="w-5 h-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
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

      {/* FOOTER */}
      <footer className="relative mt-16 border-t border-white/10 bg-[oklch(0.14_0.05_285)]">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)" }}
        />

        <div className="max-w-7xl mx-auto px-6 py-12 md:py-14 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <img src="/logo%20transparente%20letra%20braca.png" alt="EmitaGo" width={160} height={48} loading="lazy" decoding="async" className="w-36 sm:w-40 h-12 object-contain" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/85 max-w-lg">
              Emissão fiscal online com documentos fiscais, PDV e Certificado Digital A1 em uma única plataforma.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition"
            >
              Conhecer os planos <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-widest text-white/80 font-semibold">Navegação</div>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li><a href="#produto" className="hover:text-white transition">O produto</a></li>
              <li><a href="#documentos" className="hover:text-white transition">Documentos fiscais</a></li>
              <li><a href="/solucoes/sistema-notas-fiscais" className="hover:text-white transition">Sistema de notas fiscais</a></li>
              <li><Link to="/planos" className="hover:text-white transition">Planos</Link></li>
              <li><Link to="/para-contadores" className="hover:text-white transition">Para contadores</Link></li>
              <li><Link to="/para-mei" className="hover:text-white transition">Para MEI</Link></li>
              <li><Link to="/certificado-digital" className="hover:text-white transition">Certificado Digital</Link></li>
              <li><Link to="/blog" className="hover:text-white transition">Blog</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-widest text-white/80 font-semibold">Legal</div>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><Link to="/termos" className="hover:text-white transition">Termos de uso</Link></li>
              <li><Link to="/privacidade" className="hover:text-white transition">Política de privacidade</Link></li>
              <li><Link to="/privacidade" className="hover:text-white transition">Cookies e LGPD</Link></li>
              <li><button onClick={openCookiePreferences} className="hover:text-white transition">Preferências de cookies</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/75">
            <div>© {new Date().getFullYear()} EmitaGo. Todos os direitos reservados.</div>
            <div>Emissor fiscal online para empresas brasileiras.</div>
          </div>
        </div>
      </footer>

      <CookieConsent />

    </div>
  );
}

function HeroFixo() {
  return (
    <>
      <section className="relative w-full" aria-label="EmitaGo — emissor de notas fiscais online">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-6 pt-28 md:pt-36 pb-10 md:pb-14">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <div className="mb-4 text-[11px] md:text-sm uppercase tracking-[0.24em] font-semibold text-white/70">
                Emissor fiscal online
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-[3.4rem] font-bold leading-[1.05] text-white">
                Emissor de NF-e online <span className="gradient-text">a partir de R$ 60/CNPJ</span>
              </h1>
              <p className="mt-5 text-base md:text-lg text-white/85 max-w-xl">
                NF-e, NFS-e, NFC-e, CT-e, MDF-e, CIOT e contra-CT-e em um só painel. Funciona no
                computador, no celular e na máquina de cartão como PDV. Pré-pago, sem fidelidade.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3 md:gap-4">
                <Link
                  to="/planos"
                  className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-accent-foreground transition hover:scale-[1.02]"
                  style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
                >
                  Começar agora
                  <ArrowUpRight className="w-4 h-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  Falar no WhatsApp
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="glass-card p-2 glow-ring">
                <img
                  src="/images/hero-dashboard-desktop.jpg"
                  alt="Painel do sistema EmitaGo no computador"
                  decoding="async"
                  width={665}
                  height={629}
                  className="hidden md:block w-full rounded-xl"
                />
                <img
                  src="/images/hero-dashboard-mobile.jpg"
                  alt="Painel do sistema EmitaGo no celular"
                  decoding="async"
                  width={752}
                  height={1388}
                  className="md:hidden w-full max-w-[320px] mx-auto rounded-xl max-h-[430px] object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="relative w-full border-y border-white/10 bg-black/20" aria-label="Benefícios do EmitaGo">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-6 py-6 md:py-8">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {[
              { icon: Briefcase, title: "Vários CNPJs em um só painel", desc: "Gerencie múltiplos CNPJs no mesmo painel." },
              { icon: Zap, title: "Emissão ilimitada no mês pago", desc: "Emissão ilimitada de notas no mês pago para cada CNPJ ativo." },
              { icon: Headphones, title: "Suporte humano das 07h às 00h", desc: "Atendimento humano, sem chatbot." },
              { icon: ShieldCheck, title: "Pré-pago, sem fidelidade", desc: "Pague apenas pelos meses em que precisar emitir." },
            ].map(({ icon: Icon, title, desc }) => (
              <li key={title} className="flex items-start gap-3">
                <span
                  className="shrink-0 w-10 h-10 rounded-xl grid place-items-center"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <Icon className="w-5 h-5 text-white" />
                </span>
                <span>
                  <span className="block font-semibold text-white">{title}</span>
                  <span className="block text-sm text-white/70 mt-0.5">{desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
