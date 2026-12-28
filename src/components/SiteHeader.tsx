import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  ClipboardList,
  FileText,
  Menu,
  ShoppingCart,
  Sprout,
  Truck,
  X,
} from "lucide-react";

const docTypes = [
  { name: "NFe", slug: "nfe", desc: "Nota Fiscal Eletrônica para venda de produtos, com envio direto à SEFAZ.", icon: FileText },
  { name: "NFCe", slug: "nfce", desc: "PDV online integrado — cupom fiscal eletrônico para o varejo.", icon: ShoppingCart },
  { name: "NFSe", slug: "nfse", desc: "Nota de serviço integrada a municípios brasileiros, conforme disponibilidade da integração.", icon: Briefcase },
  { name: "CTe / CTeOS + CIOT", slug: "cte", desc: "Conhecimento de transporte para cargas e operações de serviço, com CIOT integrado para operações de transporte rodoviário.", icon: Truck },
  { name: "MDFe", slug: "mdfe", desc: "Manifesto eletrônico de documentos fiscais para o transporte.", icon: ClipboardList },
  { name: "NFPe", slug: "nfpe", desc: "Nota fiscal do produtor rural, emissão simplificada e legalizada.", icon: Sprout },
];

const tools = [
  { name: "Todas as ferramentas gratuitas", to: "/ferramentas", desc: "12 ferramentas fiscais grátis, sem cadastro" },
  { name: "Consulta de CNPJ e SINTEGRA", to: "/ferramentas/consulta-cnpj", desc: "Inscrição estadual, endereço e validador em lote" },
  { name: "Consulta de códigos fiscais", to: "/ferramentas/consulta-codigos", desc: "NBS, NCM, LC 116, cIndOp e cClassTrib" },
  { name: "Validador de chave de acesso", to: "/ferramentas/validador-chave-acesso", desc: "Confira os 44 dígitos da NF-e, NFC-e e CT-e" },
  { name: "Leitor de XML da NF-e", to: "/ferramentas/leitor-xml-nfe", desc: "Abra o XML e veja a nota organizada" },
  { name: "Consulta de CFOP", to: "/ferramentas/consulta-cfop", desc: "Tabela de CFOP com busca por código ou operação" },
  { name: "Gerador de QR Code Pix", to: "/ferramentas/gerador-qr-code-pix", desc: "Pix copia e cola grátis, com ou sem valor" },
  { name: "Recibo e ordem de serviço", to: "/ferramentas/recibo-ordem-servico", desc: "Gerador de recibo em PDF e OS grátis" },
  { name: "Calculadora IBS e CBS", to: "/ferramentas/calculadora-ibs-cbs", desc: "Simule o imposto da reforma tributária" },
  { name: "Multa por cancelar nota em 2027", to: "/ferramentas/multa-cancelamento-nota", desc: "Simule os 33% e 66% e veja os prazos" },
  { name: "Calculadora do teto do MEI", to: "/ferramentas/teto-mei", desc: "Limite de R$ 110 mil em 2027 e desenquadramento" },
  { name: "Alíquota do Simples Nacional", to: "/ferramentas/aliquota-simples-nacional", desc: "Alíquota efetiva e DAS estimado por anexo" },
  { name: "Validador de CPF e CNPJ", to: "/ferramentas/validador-cpf-cnpj", desc: "Confira dígitos e gere números para teste" },
] as const;

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/95 shadow-[0_8px_30px_rgba(0,0,0,0.25)] border-b border-white/10 print:hidden">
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
          <Link to="/" hash="certificado" className="hover:text-foreground transition">Certificado Digital</Link>
          <Link to="/planos" className="hover:text-foreground transition">Planos</Link>
          <Link to="/blog" className="hover:text-foreground transition">Portal</Link>
          <div className="relative group">
            <button
              type="button"
              className="hover:text-foreground transition inline-flex items-center gap-1"
              aria-haspopup="true"
            >
              Ferramentas
              <ChevronDown className="w-3.5 h-3.5 transition group-hover:rotate-180" />
            </button>
            <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 z-50">
              <div className="w-[600px] max-w-[92vw] rounded-2xl border border-white/10 bg-background/95 backdrop-blur-xl shadow-2xl p-2 grid grid-cols-2">
                {tools.map((tool) => (
                  <Link
                    key={tool.to}
                    to={tool.to}
                    className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-white/5 transition"
                  >
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-foreground">{tool.name}</span>
                      <span className="block text-xs text-muted-foreground line-clamp-1">{tool.desc}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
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
            <Link to="/" hash="documentos" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/5 transition">Documentos fiscais</Link>
            <Link to="/" hash="certificado" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/5 transition">Certificado Digital</Link>
            <Link to="/planos" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/5 transition">Planos</Link>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/5 transition">Portal</Link>
            <div className="px-4 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ferramentas</div>
            {tools.map((tool) => (
              <Link key={tool.to} to={tool.to} onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-white/5 transition">{tool.name}</Link>
            ))}
            <Link to="/planos" onClick={() => setMobileMenuOpen(false)} className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition">
              Ver planos <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
