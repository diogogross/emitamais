import { createFileRoute, Link } from "@tanstack/react-router";
import { adsenseHeadScript } from "@/lib/adsense";
import { portalManifestLink } from "@/lib/portal-pwa";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Calendar, MapPin, Sparkles, UserRound } from "lucide-react";
import { PortalComments } from "@/components/PortalComments";
import { PortalAvatar } from "@/components/portal-avatar";
import {
  fetchPost,
  portalConfigured,
  type CommunityPost,
} from "@/lib/portal-supabase";

const BASE_URL = "https://www.emitago.com.br";

export const Route = createFileRoute("/blog/comunidade/$id")({
  loader: async ({ params }) => {
    let post: CommunityPost | null = null;
    try {
      post = await fetchPost(params.id);
    } catch {
      post = null;
    }
    return { post };
  },
  head: ({ loaderData, params }) => {
    const url = `${BASE_URL}/blog/comunidade/${params.id}`;
    const post = loaderData?.post;
    if (!post) {
      return {
        meta: [
          { title: "Publicação da comunidade | EmitaGo Notícias Fiscais" },
          {
            name: "description",
            content:
              "Dúvidas e conteúdos de contadores e empresas na comunidade do portal EmitaGo Notícias Fiscais.",
          },
          { name: "robots", content: "noindex, follow" },
        ],
        links: [{ rel: "canonical", href: url }, portalManifestLink],
      };
    }
    const description = post.body.replace(/\s+/g, " ").trim().slice(0, 160);
    const image = post.image_url || `${BASE_URL}/og-emita.png`;
    return {
      meta: [
        { title: `${post.title} | Comunidade EmitaGo` },
        { name: "description", content: description },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { name: "author", content: post.author_name },
        { name: "article:section", content: post.category },
        { property: "og:locale", content: "pt_BR" },
        { property: "og:site_name", content: "EmitaGo" },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:title", content: post.title },
        { property: "og:description", content: description },
        { property: "og:image", content: image },
        { property: "article:published_time", content: post.created_at },
        { property: "article:author", content: post.author_name },
        { property: "article:section", content: post.category },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: post.title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }, portalManifestLink],
      scripts: [adsenseHeadScript,
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "DiscussionForumPosting",
            "@id": `${url}#post`,
            headline: post.title,
            text: post.body,
            url,
            image: post.image_url ? [post.image_url] : undefined,
            datePublished: post.created_at,
            articleSection: post.category,
            inLanguage: "pt-BR",
            author: { "@type": "Person", name: post.author_name },
            publisher: {
              "@type": "Organization",
              name: "EmitaGo",
              url: BASE_URL,
              logo: { "@type": "ImageObject", url: `${BASE_URL}/favicon-emita.svg` },
            },
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            isPartOf: { "@id": `${BASE_URL}/blog` },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${BASE_URL}/` },
              { "@type": "ListItem", position: 2, name: "EmitaGo Notícias Fiscais", item: `${BASE_URL}/blog` },
              { "@type": "ListItem", position: 3, name: post.category, item: `${BASE_URL}/blog` },
              { "@type": "ListItem", position: 4, name: post.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: ComunidadePostPage,
});

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

function ComunidadePostPage() {
  const { id } = Route.useParams();
  const { post: initial } = Route.useLoaderData();
  const [post, setPost] = useState<CommunityPost | null>(initial);
  const [loading, setLoading] = useState(false);
  const [imageOk, setImageOk] = useState(true);
  const triedClientLoad = useRef(false);

  // Se o servidor não trouxe o post (ex.: configuração só no cliente), tenta uma vez no navegador.
  useEffect(() => {
    if (triedClientLoad.current || post || !portalConfigured) return;
    triedClientLoad.current = true;
    setLoading(true);
    fetchPost(id)
      .then(setPost)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id, post]);

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <div className="bg-[#071b3a] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-5 sm:px-6">
          <Link to="/blog" className="min-w-0"><span className="block text-xl font-black leading-tight tracking-tight sm:text-2xl">O portal fiscal e contábil <span className="text-emerald-400">de quem emite</span></span><span className="mt-1 block text-xs text-slate-300 sm:text-sm">Notícias, prazos, ferramentas e serviços para empresas, contadores e prestadores</span></Link>
          <nav className="ml-auto flex flex-wrap items-center gap-2 text-sm font-bold">
            <Link to="/blog" className="rounded-full px-3 py-2 hover:bg-white/10">
              Portal
            </Link>
            <a href="/blog/servicos" className="rounded-full px-3 py-2 hover:bg-white/10">
              Encontrar contador
            </a>
            <a
              href="/blog/painel"
              className="rounded-full bg-emerald-500 px-4 py-2 font-black text-[#071b3a]"
            >
              Postar na comunidade
            </a>
          </nav>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 md:py-12">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-emerald-700"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar ao portal
        </Link>

        {!portalConfigured ? (
          <div
            className="mt-8 border border-amber-300 bg-amber-50 p-5 text-amber-950"
            role="status"
          >
            <p className="flex items-center gap-2 text-lg font-black">
              <Sparkles className="h-5 w-5" /> Comunidade em configuração
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              As publicações da comunidade estão sendo ligadas ao banco do portal. Assim que a
              configuração terminar, esta página mostra o post e os comentários.
            </p>
          </div>
        ) : loading ? (
          <p className="py-16 text-center font-bold text-slate-500">Carregando publicação…</p>
        ) : !post ? (
          <div className="mt-8 bg-slate-100 p-6">
            <h1 className="text-3xl font-black">Publicação não encontrada</h1>
            <p className="mt-2 text-slate-600">
              Ela pode ter sido removida na moderação ou ainda estar aguardando aprovação. Veja as
              outras dúvidas e notícias no portal.
            </p>
            <Link
              to="/blog"
              className="mt-4 inline-block bg-[#071b3a] px-4 py-2.5 font-black text-white"
            >
              Ir ao portal
            </Link>
          </div>
        ) : (
          <article>
            <p className="mt-6 text-sm font-black uppercase tracking-widest text-emerald-700">
              {post.category} · Comunidade
            </p>
            <h1 className="mt-2 text-4xl font-black leading-[1.08] md:text-5xl">{post.title}</h1>

            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-slate-500">
              <span className="inline-flex items-center gap-2">
                <PortalAvatar name={post.author_name} logoUrl={post.author_logo_url} className="h-9 w-9 text-xs" />
                <span className="font-bold text-slate-700">{post.author_name}</span>
              </span>
              {(post.city || post.uf) && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {[post.city, post.uf].filter(Boolean).join("/")}
                </span>
              )}
              {formatDate(post.created_at) && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" /> {formatDate(post.created_at)}
                </span>
              )}
            </p>

            {post.image_url && imageOk && (
              <img
                src={post.image_url}
                alt={post.title}
                onError={() => setImageOk(false)}
                className="mt-7 aspect-[16/9] w-full object-cover"
                loading="lazy"
              />
            )}

            <div className="mt-7 space-y-5 text-lg leading-[1.75] text-slate-800">
              {post.body
                .split(/\n{2,}/)
                .map((paragraph) => paragraph.trim())
                .filter(Boolean)
                .map((paragraph, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
            </div>

            <div className="mt-10">
              <PortalComments postRef={post.id} />
            </div>

            <section className="mt-10 grid items-center gap-5 bg-[#071b3a] p-6 text-white md:grid-cols-[1fr_auto]">
              <div>
                <p className="font-black uppercase tracking-widest text-emerald-400">
                  Precisa de contador?
                </p>
                <h2 className="mt-1 text-2xl font-black">
                  Veja contadores e assessorias da comunidade
                </h2>
                <p className="mt-1 text-slate-300">
                  Busque por serviço, cidade e UF e peça contato pelo formulário.
                </p>
              </div>
              <a
                href="/blog/servicos"
                className="rounded-full bg-emerald-500 px-6 py-3 text-center font-black text-[#071b3a]"
              >
                Encontrar contador
              </a>
            </section>
          </article>
        )}
      </main>
    </div>
  );
}
