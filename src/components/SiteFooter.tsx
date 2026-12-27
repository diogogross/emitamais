import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import { openCookiePreferences } from "@/components/CookieConsent";
import { WHATSAPP_URL } from "@/lib/whatsapp";

export function SiteFooter() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  return (
    <footer className="relative mt-16 border-t border-white/10 bg-[#17152b]">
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
          {!isHome && (
            <p className="mt-4 text-sm leading-relaxed text-white/85 max-w-lg">
              Prefere resolver na hora?{" "}
              <a href="https://manual.emitago.com.br/" target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-4 hover:text-white/85 transition">
                Manual EmitaGo com assistente
              </a>{" "}
              — 26 aulas passo a passo e ajuda no erro da nota, com as telas de onde ajustar. Suporte humano continua das 07h às 00h, sem chatbot.
            </p>
          )}
          <a
            href="mailto:contato@emitago.com.br"
            className="mt-3 flex items-center gap-2 text-sm text-white/85 hover:text-white transition"
          >
            <Mail className="w-4 h-4" /> contato@emitago.com.br
          </a>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-widest text-white/80 font-semibold">Navegação</div>
          <ul className="mt-4 space-y-2.5 text-sm text-white/85">
            <li><a href="/#produto" className="hover:text-white transition">O produto</a></li>
            <li><a href="/#documentos" className="hover:text-white transition">Documentos fiscais</a></li>
            <li><a href="/solucoes/sistema-notas-fiscais" className="hover:text-white transition">Sistema de notas fiscais</a></li>
            <li><Link to="/planos" className="hover:text-white transition">Planos</Link></li>
            <li><Link to="/para-contadores" className="hover:text-white transition">Para contadores</Link></li>
            <li><Link to="/para-mei" className="hover:text-white transition">Para MEI</Link></li>
            <li><Link to="/certificado-digital" className="hover:text-white transition">Certificado Digital</Link></li>
            <li><Link to="/ferramentas" className="hover:text-white transition">Ferramentas fiscais gratuitas</Link></li>
            <li><Link to="/ferramentas/consulta-cnpj" className="hover:text-white transition">Consulta de CNPJ e SINTEGRA</Link></li>
            <li><Link to="/ferramentas/consulta-codigos" className="hover:text-white transition">Consulta de códigos fiscais</Link></li>
            <li><Link to="/ferramentas/validador-chave-acesso" className="hover:text-white transition">Validador de chave de acesso</Link></li>
            <li><Link to="/ferramentas/leitor-xml-nfe" className="hover:text-white transition">Leitor de XML da NF-e</Link></li>
            <li><Link to="/ferramentas/consulta-cfop" className="hover:text-white transition">Consulta de CFOP</Link></li>
            <li><Link to="/ferramentas/gerador-qr-code-pix" className="hover:text-white transition">Gerador de QR Code Pix</Link></li>
            <li><Link to="/ferramentas/recibo-ordem-servico" className="hover:text-white transition">Recibo e ordem de serviço</Link></li>
            <li><Link to="/ferramentas/calculadora-ibs-cbs" className="hover:text-white transition">Calculadora IBS e CBS</Link></li>
            <li><Link to="/ferramentas/multa-cancelamento-nota" className="hover:text-white transition">Multa por cancelar nota em 2027</Link></li>
            <li><Link to="/ferramentas/teto-mei" className="hover:text-white transition">Calculadora do teto do MEI</Link></li>
            <li><Link to="/ferramentas/aliquota-simples-nacional" className="hover:text-white transition">Alíquota do Simples Nacional</Link></li>
            <li><Link to="/ferramentas/validador-cpf-cnpj" className="hover:text-white transition">Validador de CPF e CNPJ</Link></li>
            <li><Link to="/blog" className="hover:text-white transition">Portal</Link></li>
            {!isHome && (
              <li><a href="https://manual.emitago.com.br/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Manual EmitaGo</a></li>
            )}
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-widest text-white/80 font-semibold">Legal</div>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li><a href="/sobre" className="hover:text-white transition">Sobre a EmitaGo</a></li>
            <li><a href="/contato" className="hover:text-white transition">Contato</a></li>
            <li><a href="/autor/diogo-gross" className="hover:text-white transition">Responsável editorial</a></li>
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
          <div>Av. Dr. Álvaro Severo de Miranda, 1106, Annes, Passo Fundo/RS · contato@emitago.com.br</div>
        </div>
      </div>
    </footer>
  );
}
