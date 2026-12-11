import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  ArrowUpRight,
  Check,
  Copy,
  ListFilter,
  Mail,
  MessageCircle,
  Phone,
  Search,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Consulta de CFOP — ferramenta gratuita
//
// Dataset embutido com os CFOPs mais usados na emissão de NF-e, com as
// descrições da tabela oficial (Convênio SINIEF) resumidas sem mudar o
// sentido. A busca roda 100% no navegador do visitante.
// ---------------------------------------------------------------------------

const WHATSAPP_URL =
  "https://wa.me/5554991193146?text=Ol%C3%A1%2C%20consultei%20um%20CFOP%20no%20site%20e%20quero%20testar%20o%20EmitaGo.";

const PAGE_URL = "https://www.emitago.com.br/ferramentas/consulta-cfop";
const PAGE_TITLE = "Consulta CFOP: tabela completa e significado | EmitaGo";
const PAGE_DESCRIPTION =
  "Consulte o CFOP pelo código ou pela descrição: tabela CFOP com os códigos mais usados na NF-e, como 5102, 6102, 5202 e 5915, com o significado de cada um. Grátis e sem cadastro.";

const FAQ = [
  {
    question: "O que é o CFOP e para que ele serve?",
    answer:
      "CFOP é o Código Fiscal de Operações e Prestações: um código de quatro dígitos que diz qual é a natureza da operação na nota fiscal — venda, devolução, remessa, transferência, compra e assim por diante. É ele que orienta a tributação do ICMS na NF-e. CFOP errado pode gerar rejeição da nota ou imposto cobrado a maior ou a menor.",
  },
  {
    question: "O que significa o primeiro dígito do CFOP?",
    answer:
      "O primeiro dígito indica o sentido e o âmbito da operação: 1 é entrada dentro do estado, 2 é entrada de outro estado, 3 é entrada do exterior, 5 é saída dentro do estado, 6 é saída para outro estado e 7 é saída para o exterior. Por isso a mesma venda muda de código conforme o destino: 5.102 dentro do estado e 6.102 para outro estado.",
  },
  {
    question: "Qual a diferença entre o CFOP 5101 e o 5102?",
    answer:
      "O 5.101 é venda de produção do próprio estabelecimento — quem fabrica ou produz o que vende. O 5.102 é venda de mercadoria adquirida ou recebida de terceiros — quem revende o que comprou, o caso da maioria das lojas. Usar 5.101 revendendo mercadoria comprada é um erro comum e pode travar benefícios fiscais ligados à produção própria.",
  },
  {
    question: "Qual CFOP uso numa devolução de mercadoria?",
    answer:
      "Depende de quem emite e do que está sendo devolvido. Se o cliente devolve uma venda sua e você emite a nota de entrada, é 1.201 (produção própria) ou 1.202 (mercadoria de terceiros) dentro do estado, e 2.201/2.202 vindo de outro estado. Se é você devolvendo uma compra ao fornecedor, a saída é 5.201 (compra para industrialização) ou 5.202 (compra para comercialização), e 6.201/6.202 para outro estado.",
  },
  {
    question: "Remessa é a mesma coisa que venda?",
    answer:
      "Não. Na remessa a mercadoria sai sem ser vendida — para conserto (5.915), demonstração (5.912), industrialização (5.901) ou depósito (5.905) — e em geral volta com o CFOP de retorno correspondente (5.916, 5.913, 5.902, 5.906). Emitir remessa com CFOP de venda faz o Fisco enxergar uma venda que não houve e pode gerar ICMS indevido.",
  },
  {
    question: "Posso usar qualquer CFOP da tabela?",
    answer:
      "Não basta o código existir: ele precisa combinar com a operação real, com o destino da mercadoria e com o regime da sua empresa. A tabela ajuda a encontrar o código certo, mas em operação fora do dia a dia — industrialização, consignação, venda à ordem — confirme com o seu contador antes de emitir.",
  },
];

export const Route = createFileRoute("/ferramentas/consulta-cfop")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1",
      },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "EmitaGo" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:image", content: "https://www.emitago.com.br/images/ferramentas/consulta-cfop.webp" },
      { property: "og:image:alt", content: "EmitaGo — consulta de CFOP, tabela completa com o significado de cada código" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: "https://www.emitago.com.br/images/ferramentas/consulta-cfop.webp" },
      {
        name: "twitter:image:alt",
        content: "EmitaGo — consulta de CFOP, tabela completa com o significado de cada código",
      },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      { rel: "alternate", hrefLang: "pt-BR", href: PAGE_URL },
      { rel: "alternate", hrefLang: "x-default", href: PAGE_URL },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${PAGE_URL}#webpage`,
              url: PAGE_URL,
              name: PAGE_TITLE,
              description: PAGE_DESCRIPTION,
              inLanguage: "pt-BR",
              isPartOf: { "@id": "https://www.emitago.com.br/#website" },
              about: {
                "@type": "Thing",
                name: "Consulta de CFOP: tabela com código, descrição, entrada ou saída e âmbito da operação",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://www.emitago.com.br/" },
                { "@type": "ListItem", position: 2, name: "Consulta de CFOP", item: PAGE_URL },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQ.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ],
        }),
      },
    ],
  }),
  component: ConsultaCfopPage,
});

// [código, descrição oficial resumida]
const CFOPS: [string, string][] = [
  // Vendas dentro do estado
  ["5101", "Venda de produção do estabelecimento"],
  ["5102", "Venda de mercadoria adquirida ou recebida de terceiros"],
  ["5103", "Venda de produção do estabelecimento, efetuada fora do estabelecimento"],
  ["5104", "Venda de mercadoria adquirida ou recebida de terceiros, efetuada fora do estabelecimento"],
  ["5105", "Venda de produção do estabelecimento que não deva por ele transitar"],
  ["5106", "Venda de mercadoria adquirida ou recebida de terceiros, que não deva por ele transitar"],
  ["5109", "Venda de produção do estabelecimento, destinada à Zona Franca de Manaus ou Áreas de Livre Comércio"],
  ["5110", "Venda de mercadoria adquirida ou recebida de terceiros, destinada à Zona Franca de Manaus ou Áreas de Livre Comércio"],
  ["5111", "Venda de produção do estabelecimento remetida anteriormente em consignação industrial"],
  ["5112", "Venda de mercadoria adquirida ou recebida de terceiros remetida anteriormente em consignação mercantil"],
  ["5113", "Venda de produção do estabelecimento remetida anteriormente em consignação mercantil"],
  ["5114", "Venda de mercadoria adquirida ou recebida de terceiros remetida anteriormente em consignação industrial"],
  ["5115", "Venda de mercadoria adquirida ou recebida de terceiros, recebida anteriormente em consignação mercantil"],
  ["5116", "Venda de produção do estabelecimento originada de encomenda para entrega futura"],
  ["5117", "Venda de mercadoria adquirida ou recebida de terceiros, originada de encomenda para entrega futura"],
  ["5118", "Venda de produção do estabelecimento entregue ao destinatário por conta e ordem do adquirente originário, em venda à ordem"],
  ["5119", "Venda de mercadoria adquirida ou recebida de terceiros entregue ao destinatário por conta e ordem do adquirente originário, em venda à ordem"],
  ["5120", "Venda de mercadoria adquirida ou recebida de terceiros entregue ao destinatário pelo vendedor remetente, em venda à ordem"],
  ["5122", "Venda de produção do estabelecimento remetida para industrialização por conta e ordem do adquirente, sem transitar pelo estabelecimento do adquirente"],
  ["5123", "Venda de mercadoria adquirida ou recebida de terceiros remetida para industrialização por conta e ordem do adquirente, sem transitar pelo estabelecimento do adquirente"],
  // Vendas para outro estado
  ["6101", "Venda de produção do estabelecimento"],
  ["6102", "Venda de mercadoria adquirida ou recebida de terceiros"],
  ["6103", "Venda de produção do estabelecimento, efetuada fora do estabelecimento"],
  ["6104", "Venda de mercadoria adquirida ou recebida de terceiros, efetuada fora do estabelecimento"],
  ["6105", "Venda de produção do estabelecimento que não deva por ele transitar"],
  ["6106", "Venda de mercadoria adquirida ou recebida de terceiros, que não deva por ele transitar"],
  ["6107", "Venda de produção do estabelecimento, destinada a não contribuinte"],
  ["6108", "Venda de mercadoria adquirida ou recebida de terceiros, destinada a não contribuinte"],
  ["6116", "Venda de produção do estabelecimento originada de encomenda para entrega futura"],
  ["6117", "Venda de mercadoria adquirida ou recebida de terceiros, originada de encomenda para entrega futura"],
  ["6118", "Venda de produção do estabelecimento entregue ao destinatário por conta e ordem do adquirente originário, em venda à ordem"],
  ["6119", "Venda de mercadoria adquirida ou recebida de terceiros entregue ao destinatário por conta e ordem do adquirente originário, em venda à ordem"],
  ["6120", "Venda de mercadoria adquirida ou recebida de terceiros entregue ao destinatário pelo vendedor remetente, em venda à ordem"],
  ["6122", "Venda de produção do estabelecimento remetida para industrialização por conta e ordem do adquirente, sem transitar pelo estabelecimento do adquirente"],
  ["6123", "Venda de mercadoria adquirida ou recebida de terceiros remetida para industrialização por conta e ordem do adquirente, sem transitar pelo estabelecimento do adquirente"],
  // Devoluções
  ["1201", "Devolução de venda de produção do estabelecimento"],
  ["1202", "Devolução de venda de mercadoria adquirida ou recebida de terceiros"],
  ["2201", "Devolução de venda de produção do estabelecimento"],
  ["2202", "Devolução de venda de mercadoria adquirida ou recebida de terceiros"],
  ["5201", "Devolução de compra para industrialização ou produção rural"],
  ["5202", "Devolução de compra para comercialização"],
  ["6201", "Devolução de compra para industrialização ou produção rural"],
  ["6202", "Devolução de compra para comercialização"],
  // Remessas e retornos
  ["5901", "Remessa para industrialização por encomenda"],
  ["5902", "Retorno de mercadoria utilizada na industrialização por encomenda"],
  ["5905", "Remessa para depósito fechado ou armazém geral"],
  ["5906", "Retorno de mercadoria depositada em depósito fechado ou armazém geral"],
  ["5910", "Remessa em bonificação, doação ou brinde"],
  ["5912", "Remessa de mercadoria ou bem para demonstração"],
  ["5913", "Retorno de mercadoria ou bem recebido para demonstração"],
  ["5915", "Remessa de mercadoria ou bem para conserto ou reparo"],
  ["5916", "Retorno de mercadoria ou bem recebido para conserto ou reparo"],
  ["5920", "Remessa de vasilhame ou sacaria"],
  ["5949", "Outra saída de mercadoria ou prestação de serviço não especificado"],
  ["6901", "Remessa para industrialização por encomenda"],
  ["6902", "Retorno de mercadoria utilizada na industrialização por encomenda"],
  ["6905", "Remessa para depósito fechado ou armazém geral"],
  ["6906", "Retorno de mercadoria depositada em depósito fechado ou armazém geral"],
  ["6910", "Remessa em bonificação, doação ou brinde"],
  ["6912", "Remessa de mercadoria ou bem para demonstração"],
  ["6913", "Retorno de mercadoria ou bem recebido para demonstração"],
  ["6915", "Remessa de mercadoria ou bem para conserto ou reparo"],
  ["6916", "Retorno de mercadoria ou bem recebido para conserto ou reparo"],
  ["6920", "Remessa de vasilhame ou sacaria"],
  ["6949", "Outra saída de mercadoria ou prestação de serviço não especificado"],
  // Compras
  ["1101", "Compra para industrialização ou produção rural"],
  ["1102", "Compra para comercialização"],
  ["1103", "Compra para comercialização, em operação com mercadoria sujeita ao regime de substituição tributária"],
  ["2101", "Compra para industrialização ou produção rural"],
  ["2102", "Compra para comercialização"],
  // Industrialização
  ["1124", "Industrialização efetuada por outra empresa"],
  ["1125", "Industrialização efetuada por outra empresa quando a mercadoria remetida para utilização no processo de industrialização não transitou pelo estabelecimento adquirente"],
  ["5124", "Industrialização efetuada para outra empresa"],
  ["5125", "Industrialização efetuada para outra empresa quando a mercadoria recebida para utilização no processo de industrialização não transitou pelo estabelecimento adquirente"],
  // Ativo imobilizado e uso e consumo
  ["1551", "Compra de bem para o ativo imobilizado"],
  ["2551", "Compra de bem para o ativo imobilizado"],
  ["5551", "Venda de bem do ativo imobilizado"],
  ["6551", "Venda de bem do ativo imobilizado"],
  ["1556", "Compra de material para uso ou consumo"],
  ["2556", "Compra de material para uso ou consumo"],
  // Transferências
  ["5151", "Transferência de produção do estabelecimento"],
  ["5152", "Transferência de mercadoria adquirida ou recebida de terceiros"],
  ["6151", "Transferência de produção do estabelecimento"],
  ["6152", "Transferência de mercadoria adquirida ou recebida de terceiros"],
  ["1151", "Transferência para industrialização ou produção rural"],
  ["1152", "Transferência para comercialização"],
  ["2151", "Transferência para industrialização ou produção rural"],
  ["2152", "Transferência para comercialização"],
  // Serviço de transporte
  ["5351", "Prestação de serviço de transporte para execução de serviço da mesma natureza"],
  ["5352", "Prestação de serviço de transporte a estabelecimento industrial"],
  ["5353", "Prestação de serviço de transporte a estabelecimento comercial"],
  ["6351", "Prestação de serviço de transporte para execução de serviço da mesma natureza"],
  ["6352", "Prestação de serviço de transporte a estabelecimento industrial"],
  ["6353", "Prestação de serviço de transporte a estabelecimento comercial"],
  // Outras entradas
  ["1949", "Outra entrada de mercadoria ou prestação de serviço não especificada"],
  ["2949", "Outra entrada de mercadoria ou prestação de serviço não especificada"],
];

type Ambito = "estado" | "interestadual" | "exterior";

function ambitoDoCfop(codigo: string): { tipo: "entrada" | "saida"; ambito: Ambito; rotulo: string } {
  switch (codigo[0]) {
    case "1":
      return { tipo: "entrada", ambito: "estado", rotulo: "Entrada · dentro do estado" };
    case "2":
      return { tipo: "entrada", ambito: "interestadual", rotulo: "Entrada · outro estado" };
    case "3":
      return { tipo: "entrada", ambito: "exterior", rotulo: "Entrada · exterior" };
    case "6":
      return { tipo: "saida", ambito: "interestadual", rotulo: "Saída · outro estado" };
    case "7":
      return { tipo: "saida", ambito: "exterior", rotulo: "Saída · exterior" };
    default:
      return { tipo: "saida", ambito: "estado", rotulo: "Saída · dentro do estado" };
  }
}

function formatarCodigo(codigo: string) {
  return `${codigo[0]}.${codigo.slice(1)}`;
}

function normalizar(texto: string) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Copiar ${label}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-xs font-medium text-muted-foreground transition hover:text-foreground"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copiado" : "Copiar"}
    </button>
  );
}

type FiltroTipo = "todos" | "entrada" | "saida";
type FiltroAmbito = "todos" | Ambito;

function ConsultaCfopPage() {
  const [busca, setBusca] = useState("");
  const [tipo, setTipo] = useState<FiltroTipo>("todos");
  const [ambito, setAmbito] = useState<FiltroAmbito>("todos");

  const resultados = useMemo(() => {
    const termo = normalizar(busca.trim());
    const digitos = busca.replace(/\D/g, "");
    return CFOPS.filter(([codigo, descricao]) => {
      const info = ambitoDoCfop(codigo);
      if (tipo !== "todos" && info.tipo !== tipo) return false;
      if (ambito !== "todos" && info.ambito !== ambito) return false;
      if (!termo) return true;
      if (digitos && codigo.startsWith(digitos)) return true;
      return normalizar(descricao).includes(termo) || codigo.includes(digitos);
    });
  }, [busca, tipo, ambito]);

  const chip = (ativo: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
      ativo
        ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-300"
        : "border-white/15 text-muted-foreground hover:text-foreground"
    }`;

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-20 pt-28 sm:px-6">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Ferramenta gratuita
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            Consulta CFOP: ache o código certo pra sua nota
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Busque pelo código ou pelo nome da operação — venda, devolução, remessa para conserto,
            transferência — e veja o significado de cada CFOP da tabela. Sem decorar número e sem
            abrir PDF de 40 páginas na hora de emitir.
          </p>
        </div>
        <img
          src="/images/ferramentas/consulta-cfop.webp"
          alt="Lojista conferindo caixas de mercadoria ao lado do notebook antes de emitir a nota fiscal"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
          loading="eager"
        />
      </section>

      <section className="mt-10">
        <label className="sr-only" htmlFor="cfop-busca">
          Buscar CFOP por código ou descrição
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            id="cfop-busca"
            autoComplete="off"
            placeholder="Digite o código ou a operação — ex.: 5102, devolução, conserto, bonificação"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full rounded-2xl border border-white/15 bg-white/5 py-4 pl-12 pr-5 text-base text-foreground placeholder:text-muted-foreground focus:border-emerald-400/60 focus:outline-none"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <ListFilter className="h-4 w-4 text-muted-foreground" />
          <button type="button" className={chip(tipo === "todos")} onClick={() => setTipo("todos")}>
            Entrada e saída
          </button>
          <button type="button" className={chip(tipo === "entrada")} onClick={() => setTipo("entrada")}>
            Só entrada
          </button>
          <button type="button" className={chip(tipo === "saida")} onClick={() => setTipo("saida")}>
            Só saída
          </button>
          <span className="mx-1 hidden h-5 w-px bg-white/10 sm:block" />
          <button type="button" className={chip(ambito === "todos")} onClick={() => setAmbito("todos")}>
            Qualquer âmbito
          </button>
          <button type="button" className={chip(ambito === "estado")} onClick={() => setAmbito("estado")}>
            Dentro do estado
          </button>
          <button
            type="button"
            className={chip(ambito === "interestadual")}
            onClick={() => setAmbito("interestadual")}
          >
            Interestadual
          </button>
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          {resultados.length === 1
            ? "1 CFOP encontrado"
            : `${resultados.length} CFOPs encontrados`}
          {busca.trim() ? (
            <>
              {" "}
              para <strong className="text-foreground">“{busca.trim()}”</strong>
            </>
          ) : (
            " — os mais usados na emissão de NF-e"
          )}
          .
        </p>

        {resultados.length > 0 ? (
          <ul className="mt-3 divide-y divide-white/5 rounded-3xl border border-white/10 bg-white/[0.03] px-5">
            {resultados.map(([codigo, descricao]) => {
              const info = ambitoDoCfop(codigo);
              return (
                <li key={codigo} className="flex items-start gap-4 py-4">
                  <span className="w-16 shrink-0 text-lg font-bold tracking-wide text-foreground">
                    {formatarCodigo(codigo)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium leading-relaxed text-foreground">{descricao}</p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      {info.tipo === "entrada" ? (
                        <ArrowDownToLine className="h-3.5 w-3.5 text-sky-400" />
                      ) : (
                        <ArrowUpFromLine className="h-3.5 w-3.5 text-emerald-400" />
                      )}
                      {info.rotulo}
                    </p>
                  </div>
                  <CopyButton value={codigo} label={`CFOP ${formatarCodigo(codigo)}`} />
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-8 text-center text-sm text-muted-foreground">
            Nenhum CFOP encontrado com esse termo nos códigos mais usados. Tente outra palavra — por
            exemplo “venda”, “retorno” ou “transferência” — ou confira os filtros acima.
          </p>
        )}

        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Descrições resumidas da tabela oficial de CFOPs. A lista traz os códigos mais usados no dia
          a dia; operações específicas (exportação, Zona Franca, consignação) têm códigos próprios —
          em caso de dúvida, confirme com o seu contador antes de emitir.
        </p>
      </section>

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            titulo: "O primeiro dígito manda",
            texto:
              "1 e 2 são entrada, 5 e 6 são saída. Dentro do estado termina em 1 ou 5; para outro estado, 2 ou 6. É só trocar o primeiro dígito quando o destino muda.",
          },
          {
            titulo: "5101 não é 5102",
            texto:
              "Quem produz usa 5.101; quem revende o que comprou usa 5.102. Trocar os dois é o erro de CFOP mais comum em loja — e o Fisco percebe.",
          },
          {
            titulo: "Remessa tem retorno",
            texto:
              "Conserto, demonstração e industrialização saem com CFOP de remessa e voltam com o de retorno. Se a mercadoria não voltar, a operação muda de natureza.",
          },
        ].map((item) => (
          <div key={item.titulo} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-base font-semibold text-foreground">{item.titulo}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.texto}</p>
          </div>
        ))}
      </section>

      <section className="mt-14 flex flex-col gap-4 rounded-3xl bg-[#17152b] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p className="max-w-xl text-sm leading-relaxed text-white">
          <strong>Achou o CFOP?</strong> No EmitaGo a natureza da operação já vem configurada e você
          emite NF-e, NFC-e e NFS-e por <strong>R$ 60 por CNPJ/mês</strong> (R$ 40 acima de 5 CNPJs),
          sem fidelidade e com suporte humano das 7h à meia-noite.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
        >
          <MessageCircle className="h-4 w-4" />
          Testar o EmitaGo
        </a>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">Perguntas frequentes sobre CFOP</h2>
        <div className="mt-5 space-y-3">
          {FAQ.map((item) => (
            <details
              key={item.question}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
            >
              <summary className="cursor-pointer text-sm font-semibold text-foreground">
                {item.question}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h2 className="text-xl font-bold text-foreground">Outras ferramentas gratuitas do EmitaGo</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/ferramentas/consulta-cnpj"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Consulta de CNPJ <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/ferramentas/consulta-codigos"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Consulta de códigos fiscais <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/ferramentas/leitor-xml-nfe"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Leitor de XML da NF-e <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/planos"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white/5"
          >
            Planos do emissor <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Phone className="h-4 w-4" /> Suporte humano das 7h à meia-noite
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Mail className="h-4 w-4" /> contato@emitago.com.br
          </span>
        </p>
      </section>
    </main>
  );
}
