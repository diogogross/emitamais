import { ArrowRight, CalendarDays, CalendarPlus, ExternalLink, ShieldCheck, Wrench } from "lucide-react";
import { officialGuides } from "@/lib/official-guides";
import { VENCIMENTOS_FISCAIS, baixarIcsCalendarioFiscal, proximaData } from "@/lib/portal-calendario";

const tools = [
  { href: "/blog/rejeicoes-sefaz", name: "Rejeições SEFAZ", desc: "Busque o código do erro e veja como corrigir" },
  { href: "/blog/calculadoras", name: "Calculadoras 2026", desc: "Salário líquido, férias, 13º e preço de venda" },
  { href: "/blog/tabelas-inss-irrf-simples", name: "Tabelas INSS/IRRF/Simples", desc: "Faixas oficiais vigentes com fonte" },
  { href: "/ferramentas/teto-mei", name: "Teto do MEI", desc: "Quanto ainda pode faturar sem desenquadrar" },
  { href: "/ferramentas/consulta-cnpj", name: "Consulta CNPJ", desc: "Confira os dados do cliente antes de emitir" },
  { href: "/ferramentas/consulta-cfop", name: "Consulta CFOP", desc: "O código certo da operação, sem chute" },
  { href: "/ferramentas/validador-chave-acesso", name: "Validador de chave", desc: "Confira os 44 dígitos da NF-e, NFC-e e CT-e" },
  { href: "/ferramentas/leitor-xml-nfe", name: "Leitor de XML", desc: "Abra o XML da nota organizado" },
  { href: "/ferramentas/calculadora-ibs-cbs", name: "Calculadora IBS/CBS", desc: "Simule o imposto da reforma na sua venda" },
  { href: "/ferramentas/aliquota-simples-nacional", name: "Alíquota do Simples", desc: "Alíquota efetiva e DAS estimado por anexo" },
  { href: "/ferramentas/gerador-qr-code-pix", name: "Gerador de Pix", desc: "QR Code Pix pronto para cobrar" },
  { href: "/ferramentas/recibo-ordem-servico", name: "Recibo e ordem de serviço", desc: "Documento em PDF para enviar ao cliente" },
  { href: "/ferramentas/multa-cancelamento-nota", name: "Multa por cancelar nota", desc: "Percentuais e prazos de 2027 simulados" },
  { href: "/ferramentas/validador-cpf-cnpj", name: "Validador CPF/CNPJ", desc: "Confira o documento antes do cadastro" },
  { href: "/ferramentas/consulta-codigos", name: "Códigos fiscais", desc: "NCM, NBS e LC 116 pelo nome do dia a dia" },
];

const official = officialGuides;

const deadlines = VENCIMENTOS_FISCAIS;


export function PortalUtility() {
  const items = deadlines
    .map((d) => ({ ...d, date: proximaData(d.day) }))
    .sort((a, b) => a.date.getTime() - b.date.getTime());
  const fmt = (d: Date) => d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }).replace(".", "");

  return (
    <section className="border-b py-10">
      <div className="grid gap-10 lg:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-emerald-700"><Wrench className="h-4 w-4" /> Ferramentas grátis</p>
          <h2 className="mt-1 text-2xl font-black">Resolva sem cadastro</h2>
          <ul className="mt-4 divide-y">
            {tools.slice(0, 8).map((t) => (
              <li key={t.href} className="py-2.5">
                <a href={t.href} className="font-bold hover:text-[#0b3d91]">{t.name}</a>
                <span className="block text-sm text-slate-600">{t.desc}</span>
              </li>
            ))}
          </ul>
          <a href="/ferramentas" className="mt-3 inline-block font-bold text-[#0b3d91]">Ver todas as ferramentas <ArrowRight className="inline h-4 w-4" /></a>
        </div>

        <div>
          <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-emerald-700"><ExternalLink className="h-4 w-4" /> Serviços e guias oficiais</p>
          <h2 className="mt-1 text-2xl font-black">Links do governo, sem golpe</h2>
          <ul className="mt-4 divide-y">
            {official.map((o) => (
              <li key={o.href} className="py-2.5">
                <a href={o.href} target="_blank" rel="noopener noreferrer" className="font-bold hover:text-[#0b3d91]">{o.name} <ExternalLink className="inline h-3.5 w-3.5 text-slate-400" /></a>
                <span className="block text-sm text-slate-600">{o.desc}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">Links diretos para os domínios oficiais (Receita, gov.br, Caixa). Confira sempre o endereço antes de informar senha.</p>
          <a href="/blog/guias-oficiais" className="mt-3 inline-block font-bold text-[#0b3d91]">Ver todos os guias oficiais explicados <ArrowRight className="inline h-4 w-4" /></a>
        </div>

        <div>
          <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-emerald-700"><CalendarDays className="h-4 w-4" /> Calendário fiscal</p>
          <h2 className="mt-1 text-2xl font-black">Próximos vencimentos</h2>
          <ul className="mt-4 divide-y">
            {items.map((d) => (
              <li key={d.name} className="flex gap-4 py-3">
                <span className="shrink-0 rounded-lg bg-[#071b3a] px-2.5 py-1.5 text-center text-sm font-black capitalize text-white">{fmt(d.date)}</span>
                <span><span className="font-bold">{d.name}</span><span className="block text-sm text-slate-600">{d.desc}</span></span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">Se o vencimento cair em fim de semana ou feriado, antecipe para o dia útil anterior e confira a agenda oficial da Receita.</p>
          <button type="button" onClick={baixarIcsCalendarioFiscal} className="mt-4 flex w-full items-center justify-center gap-2 bg-emerald-500 px-4 py-3 font-black text-[#071b3a] hover:bg-emerald-400">
            <CalendarPlus className="h-5 w-5" /> Baixar lembrete .ics (12 meses)
          </button>
          <p className="mt-2 text-xs text-slate-500">Arquivo gerado no seu navegador com DAS/FGTS dia 20, DCTFWeb/eSocial dia 15 e PIS/Cofins dia 25, com aviso 1 dia antes. Importe no Google Agenda, Outlook ou Apple Calendar.</p>
          <div className="mt-5 bg-slate-100 p-4">
            <p className="font-black">Emite nota todo dia?</p>
            <p className="mt-1 text-sm text-slate-600">NF-e, NFC-e, NFS-e, CT-e, MDF-e e CIOT por R$ 60/CNPJ/mês, sem fidelidade.</p>
            <a href="/planos" className="mt-3 inline-block bg-emerald-500 px-4 py-2 font-black text-[#071b3a]">Conhecer o EmitaGo</a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Faixa compacta logo após as cotações: guias oficiais visíveis sem rolar.
export function OfficialGuidesStrip() {
  return (
    <section aria-label="Guias e serviços oficiais do governo" className="border-b py-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-emerald-700">
          <ShieldCheck className="h-4 w-4" /> Guias oficiais
        </p>
        <a href="/blog/guias-oficiais" className="text-sm font-bold text-[#0b3d91]">Links do governo, sem golpe <ArrowRight className="inline h-4 w-4" /></a>
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {officialGuides.slice(0, 6).map((g) => (
          <li key={g.href}>
            <a href={g.href} target="_blank" rel="noopener noreferrer" className="block h-full border px-3 py-2.5 font-bold leading-snug hover:border-emerald-500 hover:text-[#0b3d91]">
              {g.name} <ExternalLink className="inline h-3.5 w-3.5 text-slate-400" />
              <span className="block text-xs font-normal text-slate-600">{g.desc}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
