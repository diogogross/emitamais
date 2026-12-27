// Busca instantânea do portal sobre índice 100% estático (matérias,
// ferramentas, guias oficiais, profissões e serviços). Sem banco, sem
// Supabase, sem chamada de rede.
//
// Escolha registrada (19/12/2026): NÃO entrou Fuse.js. O índice tem
// poucas centenas de itens e a busca abaixo (sem acento, por token,
// prefixo/substring + tolerância a 1 erro de digitação em palavra
// longa) entrega o mesmo resultado prático sem somar dependência nem
// peso ao bundle do portal.
import { blogPosts } from "./blog-posts";
import { officialGuides } from "./official-guides";
import { postStamp } from "./portal-dates";

export type SearchItem = {
  kind: "Matéria" | "Profissão" | "Ferramenta" | "Guia oficial" | "Serviços";
  title: string;
  desc: string;
  href: string;
  external?: boolean;
  keywords: string;
  stamp: number;
};

const FERRAMENTAS: { nome: string; to: string; desc: string }[] = [
  { nome: "Calculadora do teto do MEI", to: "/ferramentas/teto-mei", desc: "Quanto falta para o teto de R$ 110 mil em 2027 e o risco de desenquadramento." },
  { nome: "Recibo e ordem de serviço", to: "/ferramentas/recibo-ordem-servico", desc: "Gerador de recibo em PDF e ordem de serviço, grátis." },
  { nome: "Gerador de QR Code Pix", to: "/ferramentas/gerador-qr-code-pix", desc: "Pix copia e cola grátis, com ou sem valor." },
  { nome: "Validador de CPF e CNPJ", to: "/ferramentas/validador-cpf-cnpj", desc: "Confira os dígitos verificadores antes de emitir." },
  { nome: "Consulta de CNPJ e SINTEGRA", to: "/ferramentas/consulta-cnpj", desc: "Inscrição estadual, endereço e validador em lote." },
  { nome: "Consulta de códigos fiscais", to: "/ferramentas/consulta-codigos", desc: "NBS, NCM, LC 116, cIndOp e cClassTrib com busca." },
  { nome: "Consulta de CFOP", to: "/ferramentas/consulta-cfop", desc: "Tabela de CFOP com busca por código ou operação." },
  { nome: "Validador de chave de acesso", to: "/ferramentas/validador-chave-acesso", desc: "Confira os 44 dígitos da NF-e, NFC-e e CT-e." },
  { nome: "Conversor XML para PDF", to: "/ferramentas/conversor-xml-pdf", desc: "XML fiscal em PDF oficial, imagem e juntar PDFs grátis." },
  { nome: "Leitor de XML da NF-e", to: "/ferramentas/leitor-xml-nfe", desc: "Abra o XML e veja a nota organizada." },
  { nome: "Calculadora IBS e CBS", to: "/ferramentas/calculadora-ibs-cbs", desc: "Simule o imposto da reforma tributária na sua operação." },
  { nome: "Alíquota do Simples Nacional", to: "/ferramentas/aliquota-simples-nacional", desc: "Alíquota efetiva e DAS estimado por anexo." },
  { nome: "Multa por cancelar nota em 2027", to: "/ferramentas/multa-cancelamento-nota", desc: "Simule os 33% e 66% e veja os prazos de cancelamento." },
  { nome: "Busca de rejeição/erro SEFAZ", to: "/blog/rejeicoes-sefaz", desc: "Código 204, 209, 217, 539, 684, 696, 778: significado, causa e passo a passo." },
  { nome: "Tabelas INSS, IRRF e Simples 2026", to: "/blog/tabelas-inss-irrf-simples", desc: "Faixas oficiais vigentes, isenção do IR até R$ 5.000 e anexos do Simples." },
  { nome: "Calculadora de salário líquido CLT", to: "/blog/calculadoras#salario-liquido", desc: "INSS e IRRF de 2026 com a redução até R$ 7.350 e memória de cálculo." },
  { nome: "Calculadora de férias + 1/3", to: "/blog/calculadoras#ferias", desc: "Férias com ou sem abono pecuniário, descontos e líquido." },
  { nome: "Calculadora de 13º salário", to: "/blog/calculadoras#decimo-terceiro", desc: "Primeira e segunda parcela com INSS e IRRF de 2026." },
  { nome: "Calculadora de preço de venda", to: "/blog/calculadoras#preco-venda", desc: "Markup por dentro com imposto do Simples, taxas e margem." },
  { nome: "Todas as ferramentas fiscais gratuitas", to: "/ferramentas", desc: "Ferramentas gratuitas e sem cadastro para MEI, empresa e contador." },
];

export const portalSearchIndex: SearchItem[] = [
  ...blogPosts.map((p) => ({
    kind: (p.slug.endsWith("-precisa-emitir-nota-fiscal") ? "Profissão" : "Matéria") as SearchItem["kind"],
    title: p.title,
    desc: p.excerpt,
    href: `/blog/${p.slug}`,
    keywords: `${p.slug.replaceAll("-", " ")} ${p.category}`,
    stamp: postStamp(p),
  })),
  ...FERRAMENTAS.map((f) => ({
    kind: "Ferramenta" as const, title: f.nome, desc: f.desc, href: f.to,
    keywords: "ferramenta gratis calculadora consulta rejeicao erro sefaz inss irrf simples salario ferias decimo terceiro preco venda", stamp: 0,
  })),
  ...officialGuides.map((g) => ({
    kind: "Guia oficial" as const, title: g.name, desc: g.desc, href: g.href,
    external: true, keywords: `oficial governo ${g.group}`, stamp: 0,
  })),
  {
    kind: "Serviços", title: "Serviços de contadores e assessorias",
    desc: "Busque contador por estado e cidade ou anuncie seu escritório grátis.",
    href: "/blog/servicos", keywords: "contador assessoria servicos cidade estado", stamp: 0,
  },
  {
    kind: "Serviços", title: "Sua profissão precisa emitir nota?",
    desc: "Guias de emissão de nota fiscal por profissão: psicólogo, dentista, médico e mais.",
    href: "/blog/profissoes", keywords: "profissao profissoes guia nfse", stamp: 0,
  },
  {
    kind: "Guia oficial", title: "Guias oficiais do governo",
    desc: "DAS, PGDAS-D, e-CAC, Emissor Nacional e outros serviços oficiais reunidos.",
    href: "/blog/guias-oficiais", keywords: "oficial governo receita das pgdas ecac", stamp: 0,
  },
];

export function normalize(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Distância de edição limitada a 1 (troca, falta ou sobra de 1 letra).
function oneEditAway(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

const prepared = portalSearchIndex.map((item) => ({
  item,
  title: normalize(item.title),
  body: normalize(`${item.title} ${item.desc} ${item.keywords}`),
  words: normalize(`${item.title} ${item.keywords}`).split(/[^a-z0-9]+/).filter(Boolean),
}));

export function searchPortal(query: string, limit = 8): SearchItem[] {
  const tokens = normalize(query).split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
  if (!tokens.length) return [];
  const scored: { item: SearchItem; score: number }[] = [];
  for (const { item, title, body, words } of prepared) {
    let score = 0;
    for (const token of tokens) {
      if (title.includes(token)) score += title.startsWith(token) ? 6 : 4;
      else if (words.some((w) => w.startsWith(token))) score += 3;
      else if (body.includes(token)) score += 1;
      else if (token.length >= 5 && words.some((w) => oneEditAway(token, w))) score += 2;
      else { score = -1; break; }
    }
    if (score >= 0) scored.push({ item, score });
  }
  return scored
    .sort((a, b) => b.score - a.score || b.item.stamp - a.item.stamp)
    .slice(0, limit)
    .map((s) => s.item);
}
