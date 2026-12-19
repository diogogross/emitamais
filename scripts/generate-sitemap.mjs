import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import ts from "typescript";

const ROOT = process.cwd();
const BLOG_SOURCE = path.join(ROOT, "src/lib/blog-posts.ts");
const TRANSPORT_BLOG_SOURCE = path.join(ROOT, "src/lib/transport-blog-posts.ts");
const CONTRA_CTE_BLOG_SOURCE = path.join(ROOT, "src/lib/contra-cte-blog-posts.ts");
const SEFAZ_SUPPORT_BLOG_SOURCE = path.join(ROOT, "src/lib/sefaz-support-blog-posts.ts");
const SEFAZ_STATUS_BLOG_SOURCE = path.join(ROOT, "src/lib/sefaz-status-blog-post.ts");
const SMART_POS_BLOG_SOURCE = path.join(ROOT, "src/lib/smart-pos-blog-post.ts");
const NFE_OPERACOES_BLOG_SOURCE = path.join(ROOT, "src/lib/nfe-operacoes-blog-posts.ts");
const NFCE_BLOG_SOURCE = path.join(ROOT, "src/lib/nfce-blog-posts.ts");
const CNPJ_TECNICO_BLOG_SOURCE = path.join(ROOT, "src/lib/cnpj-tecnico-blog-posts.ts");
const NFSE_BLOG_SOURCE = path.join(ROOT, "src/lib/nfse-blog-posts.ts");
const PROFISSAO_BLOG_SOURCE = path.join(ROOT, "src/lib/profissao-blog-posts.ts");
const NOTICIAS_BLOG_SOURCE = path.join(ROOT, "src/lib/noticias-blog-posts.ts");
const SITEMAP_PATH = path.join(ROOT, "public/sitemap.xml");
const NEWS_SITEMAP_PATH = path.join(ROOT, "public/news-sitemap.xml");
const SITE_URL = "https://www.emitago.com.br";
const SITEMAP_NAMESPACE = "http://www.sitemaps.org/schemas/sitemap/0.9";

const MONTHS = new Map([
  ["jan", 1], ["janeiro", 1],
  ["fev", 2], ["feb", 2], ["fevereiro", 2],
  ["mar", 3], ["marco", 3], ["março", 3],
  ["abr", 4], ["apr", 4], ["abril", 4],
  ["mai", 5], ["may", 5], ["maio", 5],
  ["jun", 6], ["junho", 6],
  ["jul", 7], ["julho", 7],
  ["ago", 8], ["aug", 8], ["agosto", 8],
  ["set", 9], ["sep", 9], ["setembro", 9],
  ["out", 10], ["oct", 10], ["outubro", 10],
  ["nov", 11], ["novembro", 11],
  ["dez", 12], ["dec", 12], ["dezembro", 12],
]);

function fail(message) {
  console.error(`[sitemap] ERRO: ${message}`);
  process.exit(1);
}

function readString(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }
  return undefined;
}

function propertyValue(objectLiteral, propertyName) {
  const property = objectLiteral.properties.find((item) =>
    ts.isPropertyAssignment(item) &&
    ((ts.isIdentifier(item.name) && item.name.text === propertyName) ||
      (ts.isStringLiteral(item.name) && item.name.text === propertyName))
  );
  return property && ts.isPropertyAssignment(property)
    ? readString(property.initializer)
    : undefined;
}

function toIsoDate(value, fieldName, slug) {
  if (!value) return undefined;
  const match = value.trim().match(/^(\d{1,2})\s+([\p{L}]+)\s+(\d{4})$/u);
  if (!match) fail(`data "${value}" inválida em ${fieldName} do artigo "${slug}". Use "14 Nov 2026".`);

  const day = Number(match[1]);
  const month = MONTHS.get(match[2].toLocaleLowerCase("pt-BR"));
  const year = Number(match[3]);
  if (!month) fail(`mês não reconhecido em ${fieldName} do artigo "${slug}": ${match[2]}.`);

  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    fail(`data impossível em ${fieldName} do artigo "${slug}": ${value}.`);
  }
  return date.toISOString().slice(0, 10);
}

function extractBlogPosts(sourceText, sourcePath = BLOG_SOURCE, arrayName = "blogPosts") {
  const source = ts.createSourceFile(
    sourcePath,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS
  );

  const declaration = source.statements
    .filter(ts.isVariableStatement)
    .flatMap((statement) => [...statement.declarationList.declarations])
    .find((item) => ts.isIdentifier(item.name) && item.name.text === arrayName);

  if (!declaration || !declaration.initializer || !ts.isArrayLiteralExpression(declaration.initializer)) {
    fail('não foi possível localizar o array "blogPosts" em src/lib/blog-posts.ts.');
  }

  const posts = declaration.initializer.elements.filter(ts.isObjectLiteralExpression).map((element) => {
    if (!ts.isObjectLiteralExpression(element)) {
      fail("cada artigo em blogPosts precisa ser um objeto literal.");
    }

    const slug = propertyValue(element, "slug");
    const title = propertyValue(element, "title");
    const date = propertyValue(element, "date");
    const updatedAt = propertyValue(element, "updatedAt");

    if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      fail(`slug ausente ou inválido em um artigo: "${slug ?? ""}".`);
    }
    if (!date) fail(`o artigo "${slug}" precisa ter uma data de publicação.`);

    return {
      slug,
      title: title ?? slug,
      publishedDate: toIsoDate(date, "date", slug),
      modifiedDate: updatedAt ? toIsoDate(updatedAt, "updatedAt", slug) : undefined,
    };
  });

  const slugs = new Set();
  for (const post of posts) {
    if (slugs.has(post.slug)) fail(`slug duplicado: "${post.slug}".`);
    slugs.add(post.slug);
  }

  return posts;
}

function readExistingStaticUrls(xml) {
  const urls = [];
  const blocks = xml.match(/<url>\s*[\s\S]*?<\/url>/g) ?? [];

  for (const block of blocks) {
    const location = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    if (!location) continue;

    const parsed = new URL(location);
    if (parsed.origin !== SITE_URL) {
      fail(`URL fora do domínio canônico encontrada no sitemap: ${location}`);
    }

    // The blog detail URLs are rebuilt from the source of truth below.
    if (parsed.pathname.startsWith("/blog/") && !["/blog/profissoes", "/blog/servicos", "/blog/guias-oficiais", "/blog/indicadores", "/blog/calculadoras", "/blog/rejeicoes-sefaz", "/blog/tabelas-inss-irrf-simples"].includes(parsed.pathname)) continue;

    const lastmod = block.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1];
    urls.push({ location, lastmod });
  }

  return urls;
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

const [blogSource, transportBlogSource, contraCteBlogSource, sefazSupportBlogSource, sefazStatusBlogSource, smartPosBlogSource, nfeOperacoesBlogSource, nfceBlogSource, cnpjTecnicoBlogSource, nfseBlogSource, profissaoBlogSource, noticiasBlogSource, existingSitemap] = await Promise.all([
  readFile(BLOG_SOURCE, "utf8"),
  readFile(TRANSPORT_BLOG_SOURCE, "utf8"),
  readFile(CONTRA_CTE_BLOG_SOURCE, "utf8"),
  readFile(SEFAZ_SUPPORT_BLOG_SOURCE, "utf8"),
  readFile(SEFAZ_STATUS_BLOG_SOURCE, "utf8"),
  readFile(SMART_POS_BLOG_SOURCE, "utf8"),
  readFile(NFE_OPERACOES_BLOG_SOURCE, "utf8"),
  readFile(NFCE_BLOG_SOURCE, "utf8"),
  readFile(CNPJ_TECNICO_BLOG_SOURCE, "utf8"),
  readFile(NFSE_BLOG_SOURCE, "utf8"),
  readFile(PROFISSAO_BLOG_SOURCE, "utf8"),
  readFile(NOTICIAS_BLOG_SOURCE, "utf8"),
  readFile(SITEMAP_PATH, "utf8"),
]);

const posts = [
  ...extractBlogPosts(blogSource),
  ...extractBlogPosts(transportBlogSource, TRANSPORT_BLOG_SOURCE, "transportBlogPosts"),
  ...extractBlogPosts(contraCteBlogSource, CONTRA_CTE_BLOG_SOURCE, "contraCteBlogPosts"),
  ...extractBlogPosts(sefazSupportBlogSource, SEFAZ_SUPPORT_BLOG_SOURCE, "sefazSupportBlogPosts"),
  ...extractBlogPosts(sefazStatusBlogSource, SEFAZ_STATUS_BLOG_SOURCE, "sefazStatusBlogPosts"),
  ...extractBlogPosts(smartPosBlogSource, SMART_POS_BLOG_SOURCE, "smartPosBlogPosts"),
  ...extractBlogPosts(nfeOperacoesBlogSource, NFE_OPERACOES_BLOG_SOURCE, "nfeOperacoesBlogPosts"),
  ...extractBlogPosts(nfceBlogSource, NFCE_BLOG_SOURCE, "nfceBlogPosts"),
  ...extractBlogPosts(cnpjTecnicoBlogSource, CNPJ_TECNICO_BLOG_SOURCE, "cnpjTecnicoBlogPosts"),
  ...extractBlogPosts(nfseBlogSource, NFSE_BLOG_SOURCE, "nfseBlogPosts"),
  ...extractBlogPosts(profissaoBlogSource, PROFISSAO_BLOG_SOURCE, "profissaoBlogPosts"),
  ...extractBlogPosts(noticiasBlogSource, NOTICIAS_BLOG_SOURCE, "noticiasBlogPosts"),
];
const staticUrls = readExistingStaticUrls(existingSitemap);
// Páginas do portal alteradas em 19/12/2026 (guias oficiais no topo,
// vitrine de ferramentas, calendário, cotações/clima, AdSense só no portal):
// lastmod atualizado para o Google recrawlear. Guias oficiais entra se faltar.
const PORTAL_UPDATED = "2026-12-19";
const PORTAL_PATHS = ["/blog", "/blog/servicos", "/blog/profissoes", "/blog/guias-oficiais", "/blog/indicadores", "/blog/calculadoras", "/blog/rejeicoes-sefaz", "/blog/tabelas-inss-irrf-simples", "/ferramentas"];
for (const item of staticUrls) {
  if (PORTAL_PATHS.includes(new URL(item.location).pathname)) item.lastmod = PORTAL_UPDATED;
}
for (const portalPage of ["/blog/guias-oficiais", "/blog/indicadores", "/blog/calculadoras", "/blog/rejeicoes-sefaz", "/blog/tabelas-inss-irrf-simples"]) {
  if (!staticUrls.some((item) => new URL(item.location).pathname === portalPage)) {
    staticUrls.push({ location: `${SITE_URL}${portalPage}`, lastmod: PORTAL_UPDATED });
  }
}
const blogUrls = posts.map((post) => ({
  location: `${SITE_URL}/blog/${post.slug}`,
  // Toda URL de artigo passa a ter lastmod: data de atualização quando houver,
  // senão a data de publicação (evita URLs sem lastmod no sitemap).
  lastmod: post.modifiedDate ?? post.publishedDate,
}));

const allUrls = [...staticUrls, ...blogUrls];
const uniqueUrls = new Set(allUrls.map((item) => item.location));
if (uniqueUrls.size !== allUrls.length) fail("foram encontradas URLs duplicadas no sitemap.");
if (allUrls.length > 50_000) fail("o sitemap ultrapassou o limite de 50.000 URLs.");

const entries = allUrls.map(({ location, lastmod }) => {
  const lastmodTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
  return `  <url>\n    <loc>${escapeXml(location)}</loc>${lastmodTag}\n  </url>`;
});

const output = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="${SITEMAP_NAMESPACE}">\n${entries.join("\n")}\n</urlset>\n`;
await writeFile(SITEMAP_PATH, output, "utf8");

console.log(
  `[sitemap] Gerado com sucesso: ${allUrls.length} URLs totais, ${posts.length} artigos e ${staticUrls.length} páginas institucionais.`
);

// News sitemap (Google News): só matérias publicadas/atualizadas nas
// últimas 48h, gerado a cada build a partir das matérias estáticas.
// As matérias guardam só a data (sem hora): publication_date usa o
// início do dia em America/Sao_Paulo (-03:00), sem inventar horário.
// Sem matéria na janela, sai um urlset válido e vazio (spec do Google).
const NEWS_WINDOW_MS = 48 * 60 * 60 * 1000;
const now = Date.now();
const newsPosts = posts
  .map((post) => ({ ...post, when: Date.parse(`${post.modifiedDate ?? post.publishedDate}T00:00:00-03:00`) }))
  .filter((post) => now - post.when >= 0 && now - post.when <= NEWS_WINDOW_MS)
  .sort((a, b) => b.when - a.when)
  .slice(0, 1000);
const newsEntries = newsPosts.map((post) => {
  const iso = `${post.modifiedDate ?? post.publishedDate}T00:00:00-03:00`;
  return `  <url>\n    <loc>${escapeXml(`${SITE_URL}/blog/${post.slug}`)}</loc>\n    <news:news>\n      <news:publication>\n        <news:name>EmitaGo Notícias Fiscais</news:name>\n        <news:language>pt</news:language>\n      </news:publication>\n      <news:publication_date>${iso}</news:publication_date>\n      <news:title>${escapeXml(post.title)}</news:title>\n    </news:news>\n  </url>`;
});
const newsOutput = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="${SITEMAP_NAMESPACE}" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${newsEntries.length ? `\n${newsEntries.join("\n")}\n` : ""}</urlset>\n`;
await writeFile(NEWS_SITEMAP_PATH, newsOutput, "utf8");
console.log(`[news-sitemap] Gerado com ${newsPosts.length} matérias das últimas 48h.`);
