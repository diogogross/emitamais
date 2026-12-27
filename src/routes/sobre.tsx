import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre a EmitaGo — emissor fiscal online" },
      { name: "description", content: "Conheça a EmitaGo: emissor fiscal online para empresas, MEIs, prestadores e contadores, com suporte humano das 07h às 00h." },
      { property: "og:title", content: "Sobre a EmitaGo — emissor fiscal online" },
      { property: "og:description", content: "Conheça a EmitaGo: emissor fiscal online para empresas, MEIs, prestadores e contadores, com suporte humano das 07h às 00h." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.emitago.com.br/sobre" },
      { property: "og:image", content: "https://www.emitago.com.br/og-emita.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.emitago.com.br/sobre" }],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen text-foreground overflow-x-hidden" style={{ background: "var(--gradient-hero)" }}>
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-24">

        <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Sobre nós</div>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.05]">Sobre a <span className="gradient-text">EmitaGo</span></h1>
        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <p>A EmitaGo é um emissor fiscal online para empresas, MEIs, prestadores de serviço, transportadoras e contadores. A plataforma emite NF-e, NFC-e, NFS-e, CT-e, CT-e OS, MDF-e, NFP-e e CIOT pelo computador, pelo celular e pela maquininha como PDV.</p>
          <p>Nosso trabalho é tirar a burocracia da emissão: a EmitaGo cria os usuários e configura a empresa no sistema, o cliente confere os dados fiscais e emite. O plano custa <strong className="text-foreground">R$ 60/CNPJ/mês</strong> (R$ 40/CNPJ/mês acima de 5 CNPJs), pré-pago e sem fidelidade. O CIOT é cobrado à parte, R$ 1,50 por emissão, e o certificado digital A1 custa R$ 129,90 por 12 meses. O suporte é humano, todos os dias das 07h às 00h.</p>
          <h2 className="font-display text-2xl font-bold text-foreground">Quem responde pela EmitaGo</h2>
          <p>A operação e o conteúdo editorial são responsabilidade de <strong className="text-foreground">Diogo Gross de Meira</strong>, que atende os clientes, acompanha as mudanças da legislação fiscal e revisa o que publicamos no portal. Conheça a página do <a href="/autor/diogo-gross" className="underline underline-offset-4 text-foreground">responsável editorial</a>.</p>
          <h2 className="font-display text-2xl font-bold text-foreground">Nosso portal de conteúdo</h2>
          <p>No <Link to="/blog" className="underline underline-offset-4 text-foreground">portal EmitaGo</Link> publicamos guias e notícias fiscais para empresas e contadores: prazos, rejeições de nota, Simples Nacional, reforma tributária e certificado digital. As matérias são escritas a partir de fontes oficiais — Receita Federal, SEFAZ, Portal Nacional da NFS-e, CFC e Diário Oficial — e indicam a fonte e a data de atualização. Quando uma norma muda, atualizamos a matéria em vez de deixar informação vencida no ar.</p>
          <p>Encontrou um erro ou uma informação desatualizada? Avise pelo e-mail <a href="mailto:contato@emitago.com.br" className="underline underline-offset-4 text-foreground">contato@emitago.com.br</a> que corrigimos.</p>
          <h2 className="font-display text-2xl font-bold text-foreground">Onde estamos</h2>
          <p>Escritório: Av. Dr. Álvaro Severo de Miranda, 1106, Annes, Passo Fundo/RS, CEP 99022-032.<br/>E-mail: <a href="mailto:contato@emitago.com.br" className="underline underline-offset-4 text-foreground">contato@emitago.com.br</a><br/>WhatsApp comercial: <a href="https://wa.me/5554991193146" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 text-foreground">+55 54 99119-3146</a></p>
          <p>Veja também nossa <Link to="/privacidade" className="underline underline-offset-4 text-foreground">Política de Privacidade</Link>, os <Link to="/termos" className="underline underline-offset-4 text-foreground">Termos de Uso</Link> e a página de <a href="/contato" className="underline underline-offset-4 text-foreground">contato</a>.</p>
        </div>
      </section>
    </div>
  );
}
