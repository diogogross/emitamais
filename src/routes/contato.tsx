import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — EmitaGo" },
      { name: "description", content: "Fale com a EmitaGo: e-mail contato@emitago.com.br, WhatsApp comercial e suporte humano das 07h às 00h." },
      { property: "og:title", content: "Contato — EmitaGo" },
      { property: "og:description", content: "Fale com a EmitaGo: e-mail contato@emitago.com.br, WhatsApp comercial e suporte humano das 07h às 00h." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.emitago.com.br/contato" },
      { property: "og:image", content: "https://www.emitago.com.br/og-emita.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.emitago.com.br/contato" }],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen text-foreground overflow-x-hidden" style={{ background: "var(--gradient-hero)" }}>
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-24">

        <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Contato</div>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.05]">Fale com a <span className="gradient-text">EmitaGo</span></h1>
        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <p>Atendemos empresas, MEIs, prestadores de serviço, transportadoras e contadores que emitem nota fiscal. Suporte humano todos os dias, das <strong className="text-foreground">07h às 00h</strong>.</p>
          <div className="glass-card p-6 space-y-3">
            <p><strong className="text-foreground">E-mail:</strong> <a href="mailto:contato@emitago.com.br" className="underline underline-offset-4 text-foreground">contato@emitago.com.br</a></p>
            <p><strong className="text-foreground">WhatsApp comercial:</strong> <a href="https://wa.me/5554991193146?text=Ol%C3%A1!%20Quero%20conhecer%20o%20emissor%20EmitaGo." target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-foreground">+55 54 99119-3146</a></p>
            <p><strong className="text-foreground">Escritório:</strong> Av. Dr. Álvaro Severo de Miranda, 1106, Annes, Passo Fundo/RS, CEP 99022-032</p>
            <p><strong className="text-foreground">Horário de suporte:</strong> todos os dias, das 07h às 00h</p>
          </div>
          <h2 className="font-display text-2xl font-bold text-foreground">Para cada assunto</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-foreground">Conhecer o emissor ou a parceria para contadores:</strong> chame no WhatsApp comercial ou veja os <Link to="/planos" className="underline underline-offset-4 text-foreground">planos</Link> (R$ 60/CNPJ/mês; parceria white-label R$ 40/CNPJ/mês acima de 5 CNPJs, sem fidelidade).</li>
            <li><strong className="text-foreground">Erro ou rejeição na nota:</strong> suporte humano no WhatsApp, das 07h às 00h. Tenha em mãos o código da rejeição.</li>
            <li><strong className="text-foreground">Correção em matéria do portal:</strong> e-mail para contato@emitago.com.br com o link da matéria.</li>
            <li><strong className="text-foreground">Dados pessoais (LGPD):</strong> e-mail para contato@emitago.com.br, aos cuidados do Encarregado de Dados (DPO), conforme a <Link to="/privacidade" className="underline underline-offset-4 text-foreground">Política de Privacidade</Link>.</li>
          </ul>
          <p>Conheça também a página <a href="/sobre" className="underline underline-offset-4 text-foreground">Sobre a EmitaGo</a>.</p>
        </div>
      </section>
    </div>
  );
}
