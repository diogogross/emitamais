import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { adsenseHeadScript } from "@/lib/adsense";
import { portalManifestLink } from "@/lib/portal-pwa";
import { ArticleReactions } from "@/components/portal-engagement";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  Sparkles,
  User,
} from "lucide-react";
import { blogPosts, getPostBySlug, type BlogSection } from "@/lib/blog-posts";
import { PortalComments } from "@/components/PortalComments";
import { portalImage } from "@/lib/portal-images";
import { ArticleActions } from "@/components/article-actions";

const RELATED_POST_SLUGS: Record<string, string[]> = {
  "nfe-passo-a-passo": ["como-emitir-nfe-passo-a-passo-2027", "nfe-ibs-cbs-novos-campos-2027", "rejeicao-nfe-como-identificar-e-corrigir"],
  "como-emitir-nfe-passo-a-passo-2027": ["nfe-passo-a-passo", "como-emitir-nota-fiscal-simples-nacional-2027", "nfe-ibs-cbs-novos-campos-2027"],
  "nota-fiscal-devolucao-como-emitir-nfe": ["nfe-passo-a-passo", "cancelamento-nfe", "cfop-na-nfe-o-que-e-como-escolher"],
  "cancelamento-nfe": ["nfe-passo-a-passo", "rejeicao-nfe-como-identificar-e-corrigir", "xml-nfe-o-que-e-como-baixar-e-guardar"],
  "certificado-digital-a1-a3": ["nfe-passo-a-passo", "como-emitir-nfe-passo-a-passo-2027", "certificado-nuvem-bird-id"],
  "como-emitir-nota-fiscal-simples-nacional-2027": ["como-emitir-nfe-passo-a-passo-2027", "nfse-servicos", "emissao-nfse-empresas-padrao-nacional"],
  "nota-fiscal-produtor-rural-rs-2027": ["contra-nota-produtor-rural-rs-como-emitir", "nfe-passo-a-passo", "como-emitir-nfe-passo-a-passo-2027"],
  "contra-nota-produtor-rural-rs-como-emitir": ["nota-fiscal-produtor-rural-rs-2027", "nota-fiscal-devolucao-como-emitir-nfe", "nfe-passo-a-passo"],
  "nfe-ibs-cbs-novos-campos-2027": ["simples-nacional-2027-resolucao-cgsn-196", "ibs-cbs-2027-lucro-real-presumido", "ibs-cbs-transicao-2026-2027-o-que-muda"],
  "ibs-cbs-2027-lucro-real-presumido": ["simples-nacional-2027-resolucao-cgsn-196", "nfe-ibs-cbs-novos-campos-2027", "ibs-cbs-transicao-2026-2027-o-que-muda"],
  "simples-nacional-2027-resolucao-cgsn-196": ["ibs-cbs-simples-nacional-2027", "pgdas-d-2027-reforma-tributaria-fs12-competencia", "simples-ibs-cbs-consultar-opcao-cancelamento-2027"],
  "nfse-servicos": ["nfse-mei-2027-como-emitir", "emissao-nfse-empresas-padrao-nacional", "como-emitir-nota-fiscal-simples-nacional-2027"],
  "nfse-mei-2027-como-emitir": ["nfse-servicos", "emissao-nfse-empresas-padrao-nacional", "mei-nota-fiscal-pessoa-fisica-2027"],
  "emissao-nfse-empresas-padrao-nacional": ["nfse-servicos", "nfse-mei-2027-como-emitir", "reforma-tributaria-cbs-ibs"],
  "ibs-cbs-transicao-2026-2027-o-que-muda": ["ibs-e-cbs-diferenca-federal-estadual-municipal", "nfe-ibs-cbs-novos-campos-2027", "checklist-reforma-tributaria-empresa-2027"],
  "ibs-e-cbs-diferenca-federal-estadual-municipal": ["ibs-cbs-transicao-2026-2027-o-que-muda", "credito-ibs-cbs-como-funciona-empresa", "nota-fornecedor-ibs-cbs-credito-comprador"],
  "credito-ibs-cbs-como-funciona-empresa": ["nota-fornecedor-ibs-cbs-credito-comprador", "ibs-e-cbs-diferenca-federal-estadual-municipal", "ibs-cbs-simples-nacional-2027"],
  "nota-fornecedor-ibs-cbs-credito-comprador": ["credito-ibs-cbs-como-funciona-empresa", "nfe-ibs-cbs-novos-campos-2027", "ibs-cbs-transicao-2026-2027-o-que-muda"],
  "nfce-varejo": ["ibs-cbs-nfce-varejo-pdv-2027", "nfe-passo-a-passo", "nfe-ibs-cbs-novos-campos-2027"],
  "nfce-em-contingencia-o-que-fazer-sem-internet": ["nfce-varejo", "sefaz-fora-do-ar-o-que-fazer", "como-emitir-nfce-na-smart-pos"],
  "ibs-cbs-nfce-varejo-pdv-2027": ["nfce-varejo", "nfe-ibs-cbs-novos-campos-2027", "ibs-cbs-transicao-2026-2027-o-que-muda"],
  "ibs-cbs-cte-transporte-frete-2027": ["ciot-para-todos-2026-o-que-mudou", "ibs-cbs-transicao-2026-2027-o-que-muda", "checklist-reforma-tributaria-empresa-2027"],
  "simples-ibs-cbs-consultar-opcao-cancelamento-2027": ["simples-nacional-2027-resolucao-cgsn-196", "ibs-cbs-simples-nacional-2027", "pgdas-d-2027-reforma-tributaria-fs12-competencia"],
  "mei-limite-faturamento-2027-110-mil": ["mei-limite-proporcional-2027", "mei-ultrapassou-limite-faturamento-2027", "mei-dois-funcionarios-2027"],
  "mei-dois-funcionarios-2027": ["mei-limite-faturamento-2027-110-mil", "mei-limite-proporcional-2027", "dasn-simei-2027-como-declarar-2026"],
  "das-mei-2027-valor-contribuicao": ["dasn-simei-2027-como-declarar-2026", "mei-limite-faturamento-2027-110-mil", "mei-ibs-cbs-2027-o-que-muda"],
  "dasn-simei-2027-como-declarar-2026": ["mei-limite-faturamento-2027-110-mil", "das-mei-2027-valor-contribuicao", "mei-ultrapassou-limite-faturamento-2027"],
  "mei-ibs-cbs-2027-o-que-muda": ["ibs-cbs-transicao-2026-2027-o-que-muda", "mei-limite-faturamento-2027-110-mil", "das-mei-2027-valor-contribuicao"],
  "mei-limite-proporcional-2027": ["mei-limite-faturamento-2027-110-mil", "mei-ultrapassou-limite-faturamento-2027", "mei-dois-funcionarios-2027"],
  "mei-ultrapassou-limite-faturamento-2027": ["mei-limite-faturamento-2027-110-mil", "mei-limite-proporcional-2027", "dasn-simei-2027-como-declarar-2026"],
  "danfe-nfe-o-que-e-para-que-serve-e-como-consultar": ["xml-nfe-o-que-e-como-baixar-e-guardar", "rejeicao-nfe-como-identificar-e-corrigir", "cfop-na-nfe-o-que-e-como-escolher"],
  "danfe-simplificado-o-que-e-quando-usar": ["danfe-nfe-o-que-e-para-que-serve-e-como-consultar", "xml-nfe-o-que-e-como-baixar-e-guardar", "nfe-passo-a-passo"],
  

  "sefaz-fora-do-ar-o-que-fazer": ["sefaz-instavel-como-emitir-nota-fiscal-sem-retrabalho", "organizar-emissao-notas-fiscais-evitar-atrasos", "nfe-passo-a-passo"],
  "sefaz-instavel-como-emitir-nota-fiscal-sem-retrabalho": ["sefaz-fora-do-ar-o-que-fazer", "organizar-emissao-notas-fiscais-evitar-atrasos", "nfe-passo-a-passo"],
  "organizar-emissao-notas-fiscais-evitar-atrasos": ["sefaz-fora-do-ar-o-que-fazer", "sefaz-instavel-como-emitir-nota-fiscal-sem-retrabalho", "como-emitir-nfe-passo-a-passo-2027"],
  "rejeicao-nfe-como-identificar-e-corrigir": ["nfe-passo-a-passo", "cancelamento-nfe", "carta-correcao-eletronica"],
  "rejeicao-1115-ibs-cbs-nao-informado": ["rejeicao-nfe-como-identificar-e-corrigir", "nfe-ibs-cbs-novos-campos-2027", "ibs-cbs-transicao-2026-2027-o-que-muda"],
  "xml-nfe-o-que-e-como-baixar-e-guardar": ["danfe-nfe-o-que-e-para-que-serve-e-como-consultar", "nfe-passo-a-passo", "manifestacao-destinatario"],
  "cfop-na-nfe-o-que-e-como-escolher": ["nota-fiscal-devolucao-como-emitir-nfe", "nfe-passo-a-passo", "como-emitir-nota-fiscal-simples-nacional-2027"],
  "checklist-reforma-tributaria-empresa-2027": ["ibs-cbs-transicao-2026-2027-o-que-muda", "nfe-ibs-cbs-novos-campos-2027", "ibs-cbs-2027-lucro-real-presumido"],
  "ibs-cbs-simples-nacional-2027": ["simples-nacional-2027-resolucao-cgsn-196", "pgdas-d-2027-reforma-tributaria-fs12-competencia", "nfse-nacional-ibs-cbs-simples-2027"],
  "pgdas-d-2027-reforma-tributaria-fs12-competencia": ["simples-nacional-2027-resolucao-cgsn-196", "nfse-nacional-ibs-cbs-simples-2027", "simples-ibs-cbs-consultar-opcao-cancelamento-2027"],
  "nfse-nacional-ibs-cbs-simples-2027": ["nfse-servicos", "nfse-mei-2027-como-emitir", "emissao-nfse-empresas-padrao-nacional"],
  "cte-transporte": ["como-emitir-cte-transportadora-passo-a-passo", "ciot-para-todos-2026-o-que-mudou", "cte-ibs-cbs-2027-transportadoras"],
  "mdfe-frota": ["mdfe-como-emitir-e-encerrar-manifesto", "cte-transporte", "manifesto-de-carga-o-que-e-para-que-serve"],
  "carta-correcao-eletronica": ["rejeicao-nfe-como-identificar-e-corrigir", "cancelamento-nfe", "nfe-passo-a-passo"],
  "manifestacao-destinatario": ["xml-nfe-o-que-e-como-baixar-e-guardar", "nfe-passo-a-passo", "nota-fiscal-devolucao-como-emitir-nfe"],
  "reforma-tributaria-cbs-ibs": ["ibs-cbs-transicao-2026-2027-o-que-muda", "ibs-e-cbs-diferenca-federal-estadual-municipal", "checklist-reforma-tributaria-empresa-2027"],
  "ciot-contratacao-autonomos": ["ciot-para-todos-2026-o-que-mudou", "calculadora-antt-piso-minimo-frete-como-calcular", "cte-transporte"],
  "damdfe-fiscalizacao": ["mdfe-como-emitir-e-encerrar-manifesto", "manifesto-de-carga-o-que-e-para-que-serve", "cte-transporte"],
  "cte-globalizado": ["como-emitir-cte-transportadora-passo-a-passo", "cte-transporte", "manifesto-de-carga-o-que-e-para-que-serve"],
  "seguro-carga-transporte": ["cte-transporte", "mdfe-como-emitir-e-encerrar-manifesto", "ciot-para-todos-2026-o-que-mudou"],
  "rntrc-transportadora": ["cte-transporte", "ciot-para-todos-2026-o-que-mudou", "emissor-de-manifesto-de-carga-para-transportadora"],
  "certificado-nuvem-bird-id": ["certificado-digital-a1-a3", "e-cnpj-e-cpf-diferencas", "certificado-contador-procuracao"],
  "e-cnpj-e-cpf-diferencas": ["certificado-digital-a1-a3", "renovacao-certificado-digital", "certificado-contador-procuracao"],
  "renovacao-certificado-digital": ["certificado-digital-a1-a3", "revogacao-certificado", "certificado-nuvem-bird-id"],
  "revogacao-certificado": ["certificado-digital-a1-a3", "renovacao-certificado-digital", "certificado-contador-procuracao"],
  "certificado-contador-procuracao": ["certificado-digital-a1-a3", "e-cnpj-e-cpf-diferencas", "renovacao-certificado-digital"],
  "mei-nota-fiscal-pessoa-fisica-2027": ["nfse-mei-2027-como-emitir", "mei-ibs-cbs-2027-o-que-muda", "como-emitir-nota-fiscal-simples-nacional-2027"],
  "cte-ibs-cbs-2027-transportadoras": ["cte-transporte", "ibs-cbs-cte-transporte-frete-2027", "ibs-cbs-transicao-2026-2027-o-que-muda"],
  "ibs-cbs-reforma-tributaria-nota-fiscal-2027": ["ibs-cbs-transicao-2026-2027-o-que-muda", "nfe-ibs-cbs-novos-campos-2027", "checklist-reforma-tributaria-empresa-2027"],
  "nfse-ibs-cbs-calendario-prazos-2027": ["nfse-nacional-ibs-cbs-simples-2027", "nfse-servicos", "ibs-cbs-transicao-2026-2027-o-que-muda"],
  "ciot-para-todos-2026-o-que-mudou": ["ciot-contratacao-autonomos", "calculadora-antt-piso-minimo-frete-como-calcular", "cte-transporte"],
  "como-emitir-cte-transportadora-passo-a-passo": ["cte-transporte", "cte-ibs-cbs-2027-transportadoras", "ciot-para-todos-2026-o-que-mudou"],
  "mdfe-como-emitir-e-encerrar-manifesto": ["mdfe-frota", "manifesto-de-carga-o-que-e-para-que-serve", "cte-transporte"],
  "calculadora-antt-piso-minimo-frete-como-calcular": ["ciot-para-todos-2026-o-que-mudou", "ciot-contratacao-autonomos", "cte-transporte"],
  "manifesto-de-carga-o-que-e-para-que-serve": ["mdfe-como-emitir-e-encerrar-manifesto", "cte-transporte", "emissor-de-manifesto-de-carga-para-transportadora"],
  "como-emitir-manifesto-de-carga-online": ["mdfe-como-emitir-e-encerrar-manifesto", "manifesto-de-carga-o-que-e-para-que-serve", "emissor-de-manifesto-de-carga-para-transportadora"],
  "manifesto-de-carga-encerramento-e-consulta": ["mdfe-como-emitir-e-encerrar-manifesto", "manifesto-de-carga-o-que-e-para-que-serve", "cte-transporte"],
  "emissor-de-manifesto-de-carga-para-transportadora": ["mdfe-como-emitir-e-encerrar-manifesto", "como-emitir-manifesto-de-carga-online", "ciot-para-todos-2026-o-que-mudou"],
  "cte-os-modelo-67": ["cte-transporte", "cte-ibs-cbs-2027-transportadoras", "ciot-para-todos-2026-o-que-mudou"],
  "cte-subcontratacao-cbs-2027-o-que-muda": ["subcontratada-ct-e-cbs-credito-2027", "como-emitir-cte-subcontratacao-transportadora-2027", "ibs-cbs-ct-e-subcontratacao-valor-liquido-2027"],
  "subcontratada-ct-e-cbs-credito-2027": ["cte-subcontratacao-cbs-2027-o-que-muda", "checklist-transportadora-subcontratacao-cbs-2027", "como-emitir-cte-subcontratacao-transportadora-2027"],
  "como-emitir-cte-subcontratacao-transportadora-2027": ["cte-subcontratacao-cbs-2027-o-que-muda", "subcontratada-ct-e-cbs-credito-2027", "cte-transporte"],
  "ibs-cbs-ct-e-subcontratacao-valor-liquido-2027": ["cte-subcontratacao-cbs-2027-o-que-muda", "subcontratada-ct-e-cbs-credito-2027", "ibs-cbs-cte-transporte-frete-2027"],
  "checklist-transportadora-subcontratacao-cbs-2027": ["cte-subcontratacao-cbs-2027-o-que-muda", "como-emitir-cte-subcontratacao-transportadora-2027", "cte-transporte"],
  "contra-cte-o-que-e-quem-emite": ["contra-cte-quando-emitir-como-funciona", "cte-subcontratacao-redespacho-agenciamento-diferencas", "cte-normal-vs-contra-cte-diferenca"],
  "contra-cte-quando-emitir-como-funciona": ["contra-cte-o-que-e-quem-emite", "cte-normal-vs-contra-cte-diferenca", "cte-subcontratacao-redespacho-agenciamento-diferencas"],
  "cte-subcontratacao-redespacho-agenciamento-diferencas": ["contra-cte-o-que-e-quem-emite", "contra-cte-quando-emitir-como-funciona", "cte-normal-vs-contra-cte-diferenca"],
  "reforma-tributaria-cte-subcontratacao-ibs-cbs": ["cte-ibs-cbs-2027-transportadoras", "contra-cte-quando-emitir-como-funciona", "cte-normal-vs-contra-cte-diferenca"],
  "cte-normal-vs-contra-cte-diferenca": ["contra-cte-o-que-e-quem-emite", "contra-cte-quando-emitir-como-funciona", "cte-subcontratacao-redespacho-agenciamento-diferencas"],

};

const MONTHS: Record<string, number> = {
  jan: 1, janeiro: 1, feb: 2, fev: 2, fevereiro: 2, mar: 3, marco: 3, março: 3,
  apr: 4, abr: 4, abril: 4, may: 5, mai: 5, maio: 5, jun: 6, junho: 6,
  jul: 7, julho: 7, aug: 8, ago: 8, agosto: 8, sep: 9, set: 9, setembro: 9,
  oct: 10, out: 10, outubro: 10, nov: 11, novembro: 11, dec: 12, dez: 12, dezembro: 12,
};

function toIsoDate(dateLabel: string): string {
  const match = dateLabel.trim().match(/^(\d{1,2})\s+([\p{L}]+)\s+(\d{4})$/u);
  if (!match) throw new Error(`Data de publicação inválida: ${dateLabel}`);
  const day = Number(match[1]);
  const month = MONTHS[match[2].toLocaleLowerCase("pt-BR")];
  const year = Number(match[3]);
  if (!month) throw new Error(`Mês não reconhecido na data: ${dateLabel}`);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (parsed.getUTCFullYear() !== year || parsed.getUTCMonth() !== month - 1 || parsed.getUTCDate() !== day) {
    throw new Error(`Data de publicação inválida: ${dateLabel}`);
  }
  return parsed.toISOString().slice(0, 10);
}

// Extrai o FAQ da seção "Perguntas frequentes" do artigo (pergunta = heading
// terminado em "?" seguido de um parágrafo com a resposta) para o JSON-LD
// FAQPage. Artigos sem essa seção não ganham o script.
function extractFaq(content: BlogSection[]): { question: string; answer: string }[] {
  const start = content.findIndex(
    (s) => s.type === "heading" && s.text === "Perguntas frequentes",
  );
  if (start === -1) return [];
  const faq: { question: string; answer: string }[] = [];
  let i = start + 1;
  while (i < content.length - 1) {
    const q = content[i];
    const a = content[i + 1];
    if (q.type !== "heading" || !q.text.trim().endsWith("?")) break;
    if (a.type !== "paragraph") break;
    faq.push({ question: q.text, answer: a.text });
    i += 2;
  }
  return faq;
}

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    // O padrão literal da rota ("/blog/$slug") vaza para o HTML no manifesto
    // do roteador (TanStack Start) e o Google chegou a rastreá-lo como URL,
    // gerando um 404 no Search Console. Um slug literal nunca é um artigo:
    // redireciona para o índice do blog em vez de devolver 404.
    if (params.slug === "$slug") {
      throw redirect({ to: "/blog", statusCode: 301 });
    }
    const post = getPostBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData, params }) => {
    const BASE_URL = "https://www.emitago.com.br";
    if (!loaderData) {
      return {
        meta: [
          { title: "Artigo não encontrado — Blog EmitaGo" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { post } = loaderData;
    const url = `${BASE_URL}/blog/${params.slug}`;
    const image = post.image.startsWith("http") ? post.image : `${BASE_URL}${post.image}`;
    const publishedDate = toIsoDate(post.date);
    const modifiedDate = toIsoDate(post.updatedAt ?? post.date);
    const faq = extractFaq(post.content);
    const fitMetaText = (value: string, maxLength: number) => {
      if (value.length <= maxLength) return value;
      const shortened = value.slice(0, maxLength - 1);
      const boundary = shortened.lastIndexOf(" ");
      return `${shortened.slice(0, boundary > 0 ? boundary : shortened.length).trimEnd()}…`;
    };
    const rawSeoTitle =
      post.seoTitle ??
      (post.title.length + " | EmitaGo".length <= 60
        ? `${post.title} | EmitaGo`
        : post.title);
    const seoTitle = fitMetaText(rawSeoTitle, 60);
    const socialTitle = fitMetaText(post.title, 60);
    const metaDescription = fitMetaText(post.excerpt, 160);
    return {
      meta: [
        { title: seoTitle },
        { name: "description", content: metaDescription },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { name: "author", content: post.author },
        { name: "article:section", content: post.category },
        { property: "og:locale", content: "pt_BR" },
        { property: "og:site_name", content: "EmitaGo" },
        { property: "og:title", content: socialTitle },
        { property: "og:description", content: metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        ...(post.imageWidth ? [{ property: "og:image:width", content: String(post.imageWidth) }] : []),
        ...(post.imageHeight ? [{ property: "og:image:height", content: String(post.imageHeight) }] : []),
        { property: "og:image:alt", content: post.imageAlt ?? post.title },
        { property: "article:published_time", content: publishedDate },
        { property: "article:modified_time", content: modifiedDate },
        { property: "article:author", content: post.author },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: socialTitle },
        { name: "twitter:description", content: metaDescription },
        { name: "twitter:image", content: image },
        { name: "twitter:image:alt", content: post.imageAlt ?? post.title },
      ],
      links: [
        portalManifestLink,
        { rel: "canonical", href: url },
        { rel: "alternate", hrefLang: "pt-BR", href: url },
        { rel: "alternate", hrefLang: "x-default", href: url },
      ],
      scripts: [adsenseHeadScript,
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: BASE_URL + "/" },
              { "@type": "ListItem", position: 2, name: "Blog Fiscal", item: BASE_URL + "/blog" },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            "@id": `${url}#article`,
            headline: post.title,
            description: post.excerpt,
            url,
            image: [image],
            datePublished: publishedDate,
            dateModified: modifiedDate,
            author: {
              "@type": "Organization",
              name: post.author,
              url: `${BASE_URL}/autor/diogo-gross`,
            },
            publisher: {
              "@type": "Organization",
              name: "EmitaGo",
              url: BASE_URL,
              logo: {
                "@type": "ImageObject",
                url: `${BASE_URL}/favicon-emita.svg`,
              },
            },
            articleSection: post.category,
            inLanguage: "pt-BR",
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            isPartOf: { "@id": "https://www.emitago.com.br/blog" },
          }),
        },
        ...(faq.length > 0
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faq.map((item) => ({
                    "@type": "Question",
                    name: item.question,
                    acceptedAnswer: {
                      "@type": "Answer",
                      text: item.answer,
                    },
                  })),
                }),
              },
            ]
          : []),
      ],
    };
  },
  notFoundComponent: ArticleNotFound,
  component: ArticlePage,
});

function ArticleNotFound() {
  return (
    <div className="min-h-screen grid place-items-center p-8" style={{ background: "var(--gradient-hero)" }}>
      <div className="text-center max-w-md">
        <h1 className="font-display text-3xl font-bold mb-3">Artigo não encontrado</h1>
        <p className="text-muted-foreground mb-6">O conteúdo que você procura não existe ou foi movido.</p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium hover:bg-white/5 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar ao blog
        </Link>
      </div>
    </div>
  );
}

function ArticlePage() {
  const { post } = Route.useLoaderData();
  const preferredSlugs = RELATED_POST_SLUGS[post.slug] ?? [];
  const preferredPosts = preferredSlugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is (typeof blogPosts)[number] => p !== undefined && p.slug !== post.slug);
  const related = [
    ...preferredPosts,
    ...blogPosts.filter((p) => p.slug !== post.slug && !preferredSlugs.includes(p.slug) && p.category === post.category),
    ...blogPosts.filter((p) => p.slug !== post.slug && !preferredSlugs.includes(p.slug) && p.category !== post.category),
  ].slice(0, 3);

  // O CTA do meio do artigo entra depois de aproximadamente metade das seções.
  const midIndex = Math.max(0, Math.ceil(post.content.length / 2) - 1);

  // Connect informational searches to the matching commercial solution without
  // forcing unrelated certificate or general-interest articles into a sales path.
  const slug = post.slug.toLowerCase();
  const solutionCta = slug.includes("smart-pos")
    ? { href: "/solucoes/pdv-smart-pos", label: "Conheça o PDV mobile com NFC-e — celular e maquininha", description: "Venda e emita NFC-e direto no celular ou no Smart POS por R$ 60/CNPJ/mês. Confirme a compatibilidade do seu equipamento antes de contratar." }
    : slug.includes("sefaz-fora-do-ar")
    ? { href: "/solucoes/sistema-notas-fiscais", label: "Conheça o emissor de notas fiscais EmitaGo", description: "Organize a emissão de NF-e, NFC-e, NFS-e e documentos de transporte em uma plataforma online. Consulte a cobertura e os recursos para sua operação." }
    : slug.includes("contra-nota")
    ? { href: "/solucoes/nfe", label: "Conheça o emissor de NF-e", description: "Veja como emitir NF-e de entrada e organizar os documentos fiscais da sua empresa." }
    : slug.includes("como-emitir-nota-fiscal-simples-nacional-2027")
      ? { href: "/solucoes/sistema-notas-fiscais", label: "Conheça o emissor de notas fiscais", description: "Conheça os recursos de emissão de NF-e e NFS-e e confirme a cobertura para sua empresa." }
      : /nfpe|produtor-rural/.test(slug)
    ? { href: "/solucoes/nfpe", label: "Conheça a solução de NFP-e", description: "Veja informações sobre emissão de nota fiscal do produtor rural e confirme os requisitos aplicáveis à sua operação e ao seu estado." }
    : slug.includes("nfse")
      ? { href: "/solucoes/nfse", label: "Conheça o emissor de NFS-e — R$ 60/CNPJ/mês", description: "A gente cadastra sua empresa e você só emite, no padrão nacional e municipal. Consulte a cobertura do seu município." }
      : slug.includes("nfce")
        ? { href: "/solucoes/nfce", label: "Conheça a solução de NFC-e", description: "Veja os recursos de emissão de cupom fiscal e PDV para o varejo." }
        : /nfe|ibs-cbs|checklist-reforma|simples-nacional/.test(slug) && !/mdfe|manifesto|antt|piso-minimo|cte|ciot|transporte|rntrc|damdfe|seguro-carga/.test(slug)
          ? { href: "/solucoes/nfe", label: "Sistema de emissão de NF-e — R$ 60/CNPJ/mês", description: "A gente cadastra sua empresa e você só emite: DANFE e XML organizados, pré-pago e sem fidelidade." }
          : /mdfe|manifesto|antt|piso-minimo/.test(slug)
            ? { href: "/solucoes/mdfe", label: "Conheça o emissor de MDF-e — R$ 60/CNPJ/mês", description: "Manifesto ilimitado no mês pago, com CT-e incluso e encerramento da viagem. CIOT a R$ 1,50 por emissão." }
            : /cte|ciot|transporte|rntrc|damdfe|seguro-carga/.test(slug)
              ? { href: "/solucoes/cte", label: "Conheça o emissor de CT-e — R$ 60/CNPJ/mês", description: "CT-e e contra-CT-e ilimitados no mês pago, com MDF-e incluso. CIOT a R$ 1,50 por emissão, sem fidelidade." }
            : /certificado|e-cnpj|e-cpf|procuracao/.test(slug)
              ? { href: "/certificado-digital", label: "Conheça o Certificado Digital A1", description: "Veja as opções de certificado digital para CPF e CNPJ e confira as condições de emissão online." }
              : null;

  // Ferramenta gratuita contextual: o artigo informativo entrega uma
  // utilidade imediata (sem cadastro) em vez de só pedir o clique comercial.
  const toolCta = /teto|mei/.test(slug)
    ? { href: "/ferramentas/teto-mei", label: "Calcule quanto falta para o teto do MEI", description: "Ferramenta gratuita, sem cadastro: informe quanto já faturou e veja o limite de 2027 e o risco de desenquadramento." }
    : /cfop/.test(slug)
      ? { href: "/ferramentas/consulta-cfop", label: "Consulte o CFOP certo da operação", description: "Ferramenta gratuita, sem cadastro: busque por código ou pela operação antes de transmitir a nota." }
      : /xml/.test(slug)
        ? { href: "/ferramentas/leitor-xml-nfe", label: "Abra o XML da NF-e organizado", description: "Ferramenta gratuita, sem cadastro: veja os dados da nota sem abrir o arquivo bruto." }
        : /cancelamento|multa/.test(slug)
          ? { href: "/ferramentas/multa-cancelamento-nota", label: "Simule a multa por cancelar nota em 2027", description: "Ferramenta gratuita, sem cadastro: veja os percentuais e os prazos antes de cancelar." }
          : /ibs|cbs|reforma/.test(slug)
            ? { href: "/ferramentas/calculadora-ibs-cbs", label: "Simule IBS e CBS na sua operação", description: "Ferramenta gratuita, sem cadastro: estime o imposto da reforma tributária no seu valor de venda." }
            : /simples|pgdas|aliquota/.test(slug)
              ? { href: "/ferramentas/aliquota-simples-nacional", label: "Calcule a alíquota efetiva do Simples", description: "Ferramenta gratuita, sem cadastro: alíquota efetiva e DAS estimado por anexo." }
              : /chave/.test(slug)
                ? { href: "/ferramentas/validador-chave-acesso", label: "Valide a chave de acesso da nota", description: "Ferramenta gratuita, sem cadastro: confira os 44 dígitos da NF-e, NFC-e e CT-e." }
                : /cnpj|sintegra/.test(slug)
                  ? { href: "/ferramentas/consulta-cnpj", label: "Consulte CNPJ e inscrição estadual", description: "Ferramenta gratuita, sem cadastro: confira os dados do cliente antes de emitir." }
                  : /ncm|nbs|codigo/.test(slug)
                    ? { href: "/ferramentas/consulta-codigos", label: "Consulte códigos fiscais (NCM, NBS, LC 116)", description: "Ferramenta gratuita, sem cadastro: encontre o código certo pelo nome que você usa no dia a dia." }
                    : /recibo|ordem-de-servico/.test(slug)
                      ? { href: "/ferramentas/recibo-ordem-servico", label: "Gere recibo e ordem de serviço em PDF", description: "Ferramenta gratuita, sem cadastro: documento pronto em A4 para enviar ao cliente." }
                      : /pix/.test(slug)
                        ? { href: "/ferramentas/gerador-qr-code-pix", label: "Gere QR Code Pix grátis", description: "Ferramenta gratuita, sem cadastro: Pix copia e cola com ou sem valor." }
                        : { href: "/ferramentas", label: "Use as ferramentas fiscais gratuitas", description: "16 ferramentas gratuitas e sem cadastro: teto do MEI, consulta de CNPJ e CFOP, validadores, leitor de XML e calculadoras." };

  // Mensagem de WhatsApp identificando a origem (artigo) e o segmento,
  // para medir qual conteúdo vira conversa — não só clique.
  const whatsappUrl = `https://wa.me/5554991193146?text=${encodeURIComponent(
    /contador|parceria|assessoria/.test(slug)
      ? `Olá, sou contador/assessoria, li o artigo "${post.title}" no blog e quero conhecer a parceria white-label do EmitaGo.`
      : `Olá, li o artigo "${post.title}" no blog e quero emitir minhas notas com o EmitaGo.`,
  )}`;

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden" style={{ background: "var(--gradient-hero)" }}>
      {/* NAV */}

      {/* HEADER */}
      <article className="max-w-3xl mx-auto px-6 pt-14 pb-8">
        <Link to="/blog" className="text-xs uppercase tracking-[0.3em] text-accent hover:opacity-80 transition inline-flex items-center gap-2 mb-6">
          {post.category}
        </Link>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-[1.05]">{post.title}</h1>
        <p className="mt-5 text-lg text-muted-foreground">{post.excerpt}</p>
        {TOP_CTAS[slug] && <TopArticleCta slug={slug} />}
        <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <User className="w-4 h-4" /> <a href="/autor/diogo-gross" className="underline underline-offset-4 hover:opacity-80">{post.author}</a>
          </span>
          <span className="inline-flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Publicado em {post.date}
          </span>
          {post.updatedAt && (
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Atualizado em {post.updatedAt}
            </span>
          )}
          <span className="inline-flex items-center gap-2">
            <Clock className="w-4 h-4" /> {post.readMin} min de leitura
          </span>
        </div>
        <ArticleActions post={post} />
      </article>

      {/* HERO IMAGE */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden ring-1 ring-white/10 glow-ring">
          <img
            src={portalImage(post, 1600)}
            alt={post.imageAlt ?? post.title}
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
            className="w-full aspect-[16/9] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* CONTEÚDO — fundo branco, estilo revista */}
      <section className="bg-white text-[#1F1F1F]">
        <article className="max-w-3xl mx-auto px-6 py-16">
          <div className="text-[17px] leading-[1.75] space-y-7">
            {post.content.map((section: BlogSection, i: number) => (
              <div key={i}>
                <SectionRenderer section={section} />
                {i === midIndex && <MidArticleCta whatsappUrl={whatsappUrl} />}
              </div>
            ))}
          </div>
        </article>

        <section className="max-w-3xl mx-auto px-6 pb-10" aria-label="Reação e salvar matéria">
          <ArticleReactions slug={post.slug} title={post.title} />
        </section>

        {solutionCta && (
          <section className="max-w-3xl mx-auto px-6 pb-16" aria-label="Solução fiscal relacionada">
            <div className="rounded-2xl border border-[#dbe4f5] bg-white p-6 md:p-8 shadow-[0_10px_30px_-18px_rgba(23,21,43,0.35)]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2859bd]">Solução relacionada</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#17152b]">{solutionCta.label}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#45445a]">{solutionCta.description}</p>
              <a
                href={solutionCta.href}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#2859bd] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1f469a]"
              >
                Ver solução <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </section>
        )}

        <section className="max-w-3xl mx-auto px-6 pb-16" aria-label="Ferramenta gratuita relacionada">
          <div className="rounded-2xl border border-[#cdeeda] bg-[#f2fbf6] p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0a7a4b]">Ferramenta gratuita</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#17152b]">{toolCta.label}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#45445a]">{toolCta.description}</p>
            <a
              href={toolCta.href}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0a7a4b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#08653e]"
            >
              Usar grátis <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div
          className="glass-card p-10 md:p-14 text-center relative overflow-hidden glow-ring"
          style={{ background: "linear-gradient(135deg, rgba(23,21,43,0.7), rgba(23,21,43,0.7))" }}
        >
          <div
            className="absolute inset-0 -z-10 opacity-40"
            style={{
              background:
                "radial-gradient(circle at 30% 20%, rgba(40,89,189,0.6), transparent 60%), radial-gradient(circle at 70% 80%, rgba(232,90,44,0.4), transparent 55%)",
            }}
          />
          <h2 className="font-display text-3xl md:text-5xl font-bold max-w-2xl mx-auto leading-tight">
            Simplifique a sua <span className="gradient-text">emissão fiscal</span> hoje.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Emita todos os documentos fiscais em um único sistema — moderno, online e sem taxa por nota.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold text-accent-foreground hover:scale-[1.02] transition"
              style={{ background: "var(--gradient-accent)", boxShadow: "var(--shadow-accent)" }}
            >
              Começar agora <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-7 py-4 font-medium hover:bg-white/5 transition"
            >
              Falar com a equipe
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-16">
        <PortalComments postRef={post.slug} dark />
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pb-24">
          <div className="mb-6">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-2">Continue lendo</div>
            <h2 className="font-display text-2xl md:text-3xl font-bold">Artigos relacionados</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group relative overflow-hidden rounded-2xl ring-1 ring-white/10 bg-white/[0.03] hover:ring-primary-glow/40 hover:-translate-y-1 transition"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={portalImage(p, 800)}
                    alt={p.imageAlt ?? p.title}
                    loading="lazy" decoding="async"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur px-3 py-1 text-[11px] uppercase tracking-widest text-white ring-1 ring-white/15">
                    {p.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold leading-tight line-clamp-2">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// CTA de topo (SEO→clique→conversa, 02/01/2027): resposta direta e botão de
// WhatsApp visíveis sem rolar, só nas páginas de dor com maior impressão.
// Mensagem pré-preenchida por dor para medir qual conteúdo vira conversa.
const TOP_CTAS: Record<
  string,
  { answer: string; whatsappText: string; links: { href: string; label: string }[] }
> = {
  "sefaz-fora-do-ar-o-que-fazer": {
    answer:
      "Nota travada nem sempre é SEFAZ fora do ar: confira o painel oficial do autorizador, não reenvie sem consultar o protocolo e só use contingência se ela existir para o seu documento e UF. Duplicar a nota é o erro mais caro.",
    whatsappText:
      "Olá, minha nota travou e não sei se é a SEFAZ. Quero emitir com suporte humano no EmitaGo.",
    links: [
      { href: "/planos", label: "Ver planos" },
      { href: "/solucoes/sistema-notas-fiscais", label: "Sistema de notas fiscais" },
    ],
  },
  "contra-cte-o-que-e-quem-emite": {
    answer:
      "Contra-CT-e é o documento de quem contratou o transporte e precisa comprovar o serviço tomado; quem emite é o tomador, não a transportadora. Em 2027 ele entra na rotina de quem subcontrata frete.",
    whatsappText: "Olá, preciso emitir contra-CT-e e quero conhecer o EmitaGo.",
    links: [
      { href: "/solucoes/cte", label: "Emitir CT-e e contra-CT-e" },
      { href: "/planos", label: "Ver planos" },
    ],
  },
  "contra-cte-quando-emitir-como-funciona": {
    answer:
      "Contra-CT-e é o documento de quem contratou o transporte e precisa comprovar o serviço tomado; quem emite é o tomador, não a transportadora. Em 2027 ele entra na rotina de quem subcontrata frete.",
    whatsappText: "Olá, preciso emitir contra-CT-e e quero conhecer o EmitaGo.",
    links: [
      { href: "/solucoes/cte", label: "Emitir CT-e e contra-CT-e" },
      { href: "/planos", label: "Ver planos" },
    ],
  },
  "cte-normal-vs-contra-cte-diferenca": {
    answer:
      "Contra-CT-e é o documento de quem contratou o transporte e precisa comprovar o serviço tomado; quem emite é o tomador, não a transportadora. Em 2027 ele entra na rotina de quem subcontrata frete.",
    whatsappText: "Olá, preciso emitir contra-CT-e e quero conhecer o EmitaGo.",
    links: [
      { href: "/solucoes/cte", label: "Emitir CT-e e contra-CT-e" },
      { href: "/planos", label: "Ver planos" },
    ],
  },
  "carta-de-correcao-cte-o-que-pode-corrigir": {
    answer:
      "Carta de correção de CT-e corrige erro de preenchimento que não muda valor, imposto, tomador nem data de emissão. Se o erro é nesses campos, o caminho é anular ou cancelar conforme o prazo, não corrigir.",
    whatsappText: "Olá, errei um CT-e e quero emitir com suporte no EmitaGo.",
    links: [
      { href: "/solucoes/cte", label: "Emitir CT-e" },
      { href: "/planos", label: "Ver planos" },
    ],
  },
  "perdao-divida-mei-inss-prazo-31-dezembro-2026": {
    answer:
      "O perdão da dívida do MEI começou em 01/01/2027 e depende de manter o DAS em dia: atrasar a guia pode cancelar o benefício. Confira o código 1573 e os prazos antes de pagar qualquer valor antigo.",
    whatsappText: "Olá, sou MEI e quero organizar minhas notas no EmitaGo.",
    links: [
      { href: "/para-mei", label: "EmitaGo para MEI" },
      { href: "/planos", label: "Ver planos" },
    ],
  },
};

function TopArticleCta({ slug }: { slug: string }) {
  const cta = TOP_CTAS[slug];
  if (!cta) return null;
  const whatsappUrl = `https://wa.me/5554991193146?text=${encodeURIComponent(cta.whatsappText)}`;
  return (
    <aside className="mt-8 overflow-hidden rounded-2xl bg-[#17152b] shadow-[0_16px_40px_-16px_rgba(23,21,43,0.6)]">
      <div className="h-1.5 bg-[#E85A2C]" aria-hidden="true" />
      <div className="p-6 md:p-8">
        <p className="text-base md:text-lg leading-relaxed text-white">{cta.answer}</p>
        <p className="mt-3 text-sm text-[#c3c9d8]">
          No EmitaGo você emite com suporte humano das 07h à meia-noite, por
          R$ 60/CNPJ/mês pré-pago, sem fidelidade.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#E85A2C] px-6 py-3 text-sm font-semibold text-white hover:scale-[1.02] transition"
          >
            Falar no WhatsApp <ArrowUpRight className="w-4 h-4" />
          </a>
          {cta.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}

function MidArticleCta({ whatsappUrl }: { whatsappUrl: string }) {
  return (
    <aside className="my-10 overflow-hidden rounded-2xl bg-[#17152b] shadow-[0_16px_40px_-16px_rgba(23,21,43,0.6)]">
      <div className="h-1.5 bg-[#E85A2C]" aria-hidden="true" />
      <div className="p-8 text-center">
        <img
          src="/logo%20transparente%20letra%20braca.png"
          alt="EmitaGo"
          width={160}
          height={48}
          loading="lazy"
          decoding="async"
          className="mx-auto h-10 w-auto object-contain"
        />
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {["NF-e", "NFC-e", "NFS-e", "CT-e", "MDF-e", "CIOT"].map((doc) => (
            <span
              key={doc}
              className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wide text-white"
            >
              {doc}
            </span>
          ))}
        </div>
        <h2 className="mt-5 font-display text-2xl md:text-3xl font-bold text-white">
          Emita essa nota no EmitaGo
        </h2>
        <p className="mt-3 text-[#c3c9d8] max-w-xl mx-auto">
          NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT num só lugar — a partir de R$ 60/CNPJ
          por mês, sem fidelidade e sem taxa de implantação.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#E85A2C] px-6 py-3 text-sm font-semibold text-white hover:scale-[1.02] transition"
          >
            Falar no WhatsApp <ArrowUpRight className="w-4 h-4" />
          </a>
          <Link
            to="/planos"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition"
          >
            Ver planos
          </Link>
        </div>
      </div>
    </aside>
  );
}

// Converte links inline no formato [texto](url) em âncoras reais. O conteúdo
// dos artigos usa essa sintaxe para links internos (ex.: /solucoes/nfe) e
// externos; sem isso o texto aparecia literalmente na página. Links externos
// abrem em nova aba; links do próprio site navegam normalmente.
function renderInlineLinks(text: string): ReactNode[] {
  const parts = text.split(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g);
  const nodes: ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) nodes.push(parts[i]);
    const label = parts[i + 1];
    const href = parts[i + 2];
    if (label && href) {
      const external = /^https?:\/\//.test(href) && !href.startsWith("https://www.emitago.com.br");
      nodes.push(
        <a
          key={`link-${i}`}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="text-[#2859bd] underline underline-offset-4 hover:opacity-80"
        >
          {label}
        </a>,
      );
    }
  }
  return nodes;
}

function SectionRenderer({ section }: { section: BlogSection }) {
  switch (section.type) {
    case "heading":
      return <h2 className="font-display text-2xl md:text-[2rem] font-bold leading-snug text-[#17152b] scroll-mt-24 pt-4">{section.text}</h2>;
    case "paragraph":
      return <p className="text-[17px] md:text-lg leading-[1.75] text-[#1F1F1F]/90">{renderInlineLinks(section.text)}</p>;
    case "list":
      return (
        <ul className="space-y-3 pl-1">
          {section.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-[17px] leading-[1.75] text-[#1F1F1F]/90">
              <span className="mt-2.5 w-2 h-2 rounded-full bg-[#2859bd] shrink-0" />
              <span>{renderInlineLinks(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="rounded-2xl bg-[#eef4ff] ring-1 ring-[#dbe4f5] border-l-4 border-l-[#E85A2C] p-6 md:p-8 shadow-[0_10px_30px_-18px_rgba(23,21,43,0.35)]">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E85A2C]">Destaque</p>
          <p className="mt-2 text-lg md:text-xl font-display leading-relaxed text-[#17152b]">
            &ldquo;{section.text}&rdquo;
          </p>
          {section.cite && <cite className="not-italic mt-3 block text-sm text-[#65647a]">— {section.cite}</cite>}
        </blockquote>
      );
    case "image":
      return (
        <figure className="my-6">
          <img src={section.src} alt={section.alt} className="w-full rounded-2xl ring-1 ring-black/10" loading="lazy" decoding="async" />
          {section.caption && (
            <figcaption className="mt-2 text-sm text-[#65647a] text-center">{section.caption}</figcaption>
          )}
        </figure>
      );
    case "source":
      return (
        <p className="text-sm leading-relaxed">
          <a href={section.href} target="_blank" rel="noopener noreferrer" className="text-[#2859bd] underline underline-offset-4 hover:opacity-80">
            {section.label}
          </a>
        </p>
      );
  }
}
