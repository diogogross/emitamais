import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/autor/diogo-gross")({
  head: () => ({
    meta: [
      { title: "Diogo Gross de Meira — responsável editorial da EmitaGo" },
      { name: "description", content: "Diogo Gross de Meira é o responsável pela operação e pelo conteúdo editorial da EmitaGo, emissor fiscal online." },
      { property: "og:title", content: "Diogo Gross de Meira — responsável editorial da EmitaGo" },
      { property: "og:description", content: "Diogo Gross de Meira é o responsável pela operação e pelo conteúdo editorial da EmitaGo, emissor fiscal online." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.emitago.com.br/autor/diogo-gross" },
      { property: "og:image", content: "https://www.emitago.com.br/og-emita.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.emitago.com.br/autor/diogo-gross" }],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen text-foreground overflow-x-hidden" style={{ background: "var(--gradient-hero)" }}>
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-24">

        <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Autor</div>
        <div className="flex items-center gap-5">
          <div aria-hidden="true" className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-2xl font-black text-[#071b3a]">DG</div>
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.05]">Diogo Gross de Meira</h1>
            <p className="mt-2 text-muted-foreground">Responsável pela operação e pelo conteúdo editorial da EmitaGo</p>
          </div>
        </div>
        <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
          <p>Diogo opera a EmitaGo no dia a dia: cadastra e configura empresas no emissor, atende clientes com erro e rejeição de nota, acompanha certificados digitais e ajuda contadores parceiros a colocar a carteira de clientes emitindo com a própria marca.</p>
          <p>É dessa rotina — NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT travando na prática — que saem os temas do <Link to="/blog" className="underline underline-offset-4 text-foreground">portal EmitaGo</Link>: prazos que vencem, rejeições da SEFAZ, mudanças do Simples Nacional, da reforma tributária e do certificado A1. As matérias da Equipe EmitaGo são revisadas por ele antes de publicar, com base em fontes oficiais como Receita Federal, SEFAZ, Portal Nacional da NFS-e e CFC.</p>
          <h2 className="font-display text-2xl font-bold text-foreground">Política editorial</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Fato fiscal só entra com fonte oficial conferida; estimativa é dita como estimativa.</li>
            <li>Matéria desatualizada é corrigida e ganha nova data de atualização.</li>
            <li>Preço citado é o preço real: R$ 60/CNPJ/mês, parceria R$ 40/CNPJ/mês acima de 5 CNPJs, CIOT R$ 1,50 por emissão, certificado A1 R$ 129,90.</li>
            <li>Erro apontado pelo leitor é corrigido — avise em <a href="mailto:contato@emitago.com.br" className="underline underline-offset-4 text-foreground">contato@emitago.com.br</a>.</li>
          </ul>
          <p>Leia as matérias no <Link to="/blog" className="underline underline-offset-4 text-foreground">portal</Link>, conheça a <a href="/sobre" className="underline underline-offset-4 text-foreground">EmitaGo</a> ou fale com a gente na página de <a href="/contato" className="underline underline-offset-4 text-foreground">contato</a>.</p>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"Person",name:"Diogo Gross de Meira",jobTitle:"Responsável editorial",url:"https://www.emitago.com.br/autor/diogo-gross",worksFor:{"@type":"Organization",name:"EmitaGo",url:"https://www.emitago.com.br"}}) }} />
        </div>
      </section>
    </div>
  );
}
