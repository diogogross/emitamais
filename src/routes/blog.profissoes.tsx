import { createFileRoute, Link } from "@tanstack/react-router";
import { adsenseHeadScript } from "@/lib/adsense";
import { portalManifestLink } from "@/lib/portal-pwa";
import { profissaoBlogPosts } from "@/lib/profissao-blog-posts";

export const Route = createFileRoute("/blog/profissoes")({
  head: () => ({
    meta: [
      { title: "Nota fiscal por profissão: psicólogo, dentista e mais | EmitaGo" },
      {
        name: "description",
        content:
          "Sua profissão precisa emitir nota fiscal? Guias de NFS-e e NF-e para psicólogo, dentista, advogado, contador, personal trainer e dezenas de profissões. Emissor R$ 60/CNPJ/mês.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.emitago.com.br/blog/profissoes" },
      { property: "og:title", content: "Nota fiscal por profissão | EmitaGo" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "EmitaGo" },
      { property: "og:image", content: "https://www.emitago.com.br/og-emita.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Nota fiscal por profissão | EmitaGo" },
      { name: "twitter:description", content: "Guias por profissão: quem precisa emitir NFS-e ou NF-e, recibo ou nota, e como emitir em segundos." },
      { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
      {
        property: "og:description",
        content:
          "Guias por profissão: quem precisa emitir NFS-e ou NF-e, recibo ou nota, e como emitir em segundos.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.emitago.com.br/blog/profissoes" }, portalManifestLink],
    scripts: [adsenseHeadScript,
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Nota fiscal por profissão",
          url: "https://www.emitago.com.br/blog/profissoes",
          inLanguage: "pt-BR",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: profissaoBlogPosts.map((post, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `https://www.emitago.com.br/blog/${post.slug}`,
              name: post.title,
            })),
          },
        }),
      },
    ],
  }),
  component: ProfissoesPage,
});

function ProfissoesPage() {
  return (
    <div className="min-h-screen text-foreground" style={{ background: "var(--gradient-hero)" }}>
      <section className="max-w-7xl mx-auto px-6 pt-14 pb-16">
        <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Blog · Profissões</div>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.05] max-w-3xl">
          Sua profissão precisa emitir <span className="gradient-text">nota fiscal?</span>
        </h1>
        <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
          Guia direto por profissão: quando a NFS-e ou NF-e é obrigatória, recibo ou nota, o erro
          mais comum do ramo e como emitir em segundos por R$ 60/CNPJ/mês, sem fidelidade e com
          suporte humano das 07h às 00h.
        </p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profissaoBlogPosts.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="glass-card p-5 hover:scale-[1.01] transition block"
            >
              <h2 className="font-display text-lg font-bold leading-snug">{post.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
            </Link>
          ))}
        </div>
        <p className="mt-10 text-muted-foreground">
          Não achou sua profissão? Veja o{" "}
          <Link to="/solucoes/$slug" params={{ slug: "nfse" }} className="underline">
            sistema de emissão de NFS-e
          </Link>{" "}
          , os{" "}
          <Link to="/planos" className="underline">
            planos
          </Link>
          , as{" "}
          <Link to="/ferramentas" className="underline">
            ferramentas gratuitas
          </Link>
          , os{" "}
          <Link to="/blog/guias-oficiais" className="underline">
            guias oficiais do governo
          </Link>{" "}
          e os{" "}
          <Link to="/blog/servicos" className="underline">
            serviços de contadores por cidade
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
