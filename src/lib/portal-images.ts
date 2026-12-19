// Fotos reais (Unsplash, uso permitido) por tema do conteúdo — pedido do Diogo
// em 19/12/2026: nada de imagem genérica igual para todos os artigos.
// Cada tema tem um banco de fotos; a escolha é determinística pelo slug,
// então artigos vizinhos não repetem a mesma foto e o card não muda a cada visita.
// Todas as URLs foram verificadas (HTTP 200) em 19/12/2026.
import type { BlogPost } from "@/lib/blog-posts";

const u = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

const POOLS: Record<string, string[]> = {
  saude: ["1666214280557-f1b5022eb634", "1631217868264-e5b90bb7e133", "1576091160399-112ba8d25d1d", "1622253692010-333f2da6031d", "1573497019940-1c28c88b4f3e", "1559757148-5c350d0d3c56"],
  beleza: ["1560066984-138dadb4c035", "1503951914875-452162b0f3f1", "1522337660859-02fbefca4702"],
  oficios: ["1621905251189-08b45d6a269e", "1504307651254-35680f356dfd", "1487754180451-c456f719a1fc", "1464349095431-e9a21285b5f3"],
  liberal: ["1505664194779-8beaceb93744", "1589829545856-d10d557cf95f", "1503387762-592deb58ef4e", "1581091226825-a6a2a5aee158", "1516035069371-29a1b244cc32", "1561070791-2526d30994b5", "1498050108023-c5249f4df085", "1509062522246-3755977927d7", "1571019613454-1cb2f99b2d8b"],
  transporte: ["1519003722824-194d4455a60c", "1601584115197-04ecc0da31d7", "1494412574643-ff11b0a5c1c3", "1578575437130-527eed3abbec", "1553413077-190dd305871c", "1586528116311-ad8dd3c8310d"],
  varejo: ["1441986300917-64674bd600d8", "1567401893414-76b7b1e5a7a5", "1556742049-0cfed4f6a45d", "1556740738-b6a63e27c4df", "1556742111-a301076d9d18", "1556741533-6e6a62bd8b49"],
  negocio: ["1521791136064-7986c2920216", "1553729459-efe14ef6055d", "1600880292203-757bb62b4baf", "1573496359142-b8d87734a5a2", "1519085360753-af0119f7cbe7", "1560250097-0b93528c311a"],
  escritorio: ["1554224155-6726b3ff858f", "1554224154-26032ffc0d07", "1454165804606-c3d57bc86b40", "1460925895917-afdab827c52f", "1542744173-8e7e53415bb0", "1553877522-43269d4ea984", "1522071820081-009f0129c71c", "1552664730-d307ca884978", "1507679799987-c73779587ccf", "1521737604893-d14cc237f11d"],
  certificado: ["1450101499163-c8848c66ca85", "1563013544-824ae1b704d3", "1454165804606-c3d57bc86b40"],
  reforma: ["1486406146926-c627a92ad1ab", "1449824913935-59a10b8d2000", "1477959858617-67f85cf4f1df", "1542744173-8e7e53415bb0"],
  estoque: ["1553413077-190dd305871c", "1586528116311-ad8dd3c8310d", "1587293852726-70cdb56c2866", "1578575437130-527eed3abbec"],
};

// Profissões/temas com foto específica (vale antes do banco do tema).
const SPECIFIC: [RegExp, string][] = [
  [/dentista/, "1588776814546-1ffcf47267a5"],
  [/barbeir/, "1503951914875-452162b0f3f1"],
  [/cabeleireir|manicure|esteticista|tatuador/, "1560066984-138dadb4c035"],
  [/eletricista/, "1621905251189-08b45d6a269e"],
  [/mecanico|borracheir/, "1487754180451-c456f719a1fc"],
  [/confeiteir/, "1464349095431-e9a21285b5f3"],
  [/fotograf/, "1516035069371-29a1b244cc32"],
  [/programador/, "1498050108023-c5249f4df085"],
  [/designer|social-media/, "1561070791-2526d30994b5"],
  [/professor/, "1509062522246-3755977927d7"],
  [/personal/, "1571019613454-1cb2f99b2d8b"],
  [/advogad/, "1589829545856-d10d557cf95f"],
  [/arquitet/, "1503387762-592deb58ef4e"],
  [/engenheir/, "1581091226825-a6a2a5aee158"],
  [/corretor/, "1486406146926-c627a92ad1ab"],
  [/pedreiro|pintor|marceneiro|encanador/, "1504307651254-35680f356dfd"],
];

function themeOf(t: string): string {
  if (/psicolog|psiquiatr|terapeut|fonoaudiolog|nutricion|fisioterap|medico|veterinari|massoterap|dentista|clinica|saude/.test(t)) return "saude";
  if (/cabeleireir|barbeir|manicure|esteticista|tatuador/.test(t)) return "beleza";
  if (/eletricista|encanador|pedreiro|pintor|marceneiro|mecanico|borracheir|confeiteir|costureira|artesao/.test(t)) return "oficios";
  if (/advogad|arquitet|engenheir|corretor|professor|designer|programador|social-media|fotograf|personal/.test(t)) return "liberal";
  if (/ciot|mdfe|mdf-e|cte|ct-e|contra-cte|transporte|frete|caminhao|transportador/.test(t)) return "transporte";
  if (/certificado|a1|a3|assinatura/.test(t)) return "certificado";
  if (/nfce|nfc-e|pdv|varejo|maquininha|loja|comercio/.test(t)) return "varejo";
  if (/ibs|cbs|reforma/.test(t)) return "reforma";
  if (/contador|contabil|simples|pgdas|dasn|imposto|tribut/.test(t)) return "escritorio";
  if (/mei|das-|teto|faturamento/.test(t)) return "negocio";
  if (/nfse|nfs-e|servico/.test(t)) return "escritorio";
  if (/nfe|nf-e|estoque|industria|xml|cfop/.test(t)) return "estoque";
  return "escritorio";
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** Foto real do artigo, conforme o conteúdo, variando entre artigos do mesmo tema. */
export function portalImage(p: Pick<BlogPost, "slug" | "title">, width = 800): string {
  const t = `${p.slug} ${p.title}`.toLowerCase();
  for (const [re, id] of SPECIFIC) if (re.test(t)) return u(id, width);
  const pool = POOLS[themeOf(t)];
  return u(pool[hash(p.slug) % pool.length], width);
}
