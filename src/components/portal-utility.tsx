import { ArrowRight, CalendarDays, ExternalLink, Wrench } from "lucide-react";

const tools = [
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

const official = [
  { href: "https://www8.receita.fazenda.gov.br/SimplesNacional/Aplicacoes/ATSPO/pgmei.app/Identificacao", name: "Guia DAS do MEI", desc: "Emitir e pagar o DAS mensal (PGMEI)" },
  { href: "https://www8.receita.fazenda.gov.br/SimplesNacional/", name: "DAS do Simples Nacional", desc: "Apurar e gerar a guia no PGDAS-D" },
  { href: "https://cav.receita.fazenda.gov.br/", name: "e-CAC da Receita", desc: "Pendências, caixa postal, parcelamentos e DARF" },
  { href: "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor", name: "Portal do Empreendedor", desc: "Abrir MEI, alterar dados e declaração anual" },
  { href: "https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp", name: "Comprovante de CNPJ", desc: "Emitir o cartão CNPJ na Receita" },
  { href: "https://www8.receita.fazenda.gov.br/simplesnacional/aplicacoes.aspx?id=21", name: "Consulta optante do Simples", desc: "Ver se a empresa está no Simples/MEI" },
  { href: "https://www.nfse.gov.br/EmissorNacional/", name: "Emissor Nacional NFS-e", desc: "Portal nacional da nota de serviço" },
  { href: "https://www.nfe.fazenda.gov.br/portal/", name: "Portal NF-e (SEFAZ)", desc: "Consultar NF-e pela chave de acesso" },
  { href: "https://www.gov.br/esocial/pt-br", name: "eSocial", desc: "Admissão, folha e obrigações do empregado" },
  { href: "https://fgtsdigital.sistema.gov.br/portal/login", name: "FGTS Digital", desc: "Guia do FGTS e gestão dos recolhimentos" },
  { href: "https://conectividadesocial.caixa.gov.br/", name: "Conectividade Social", desc: "Serviços da Caixa para a empresa" },
  { href: "https://www.gov.br/empresas-e-negocios/pt-br", name: "gov.br Empresas", desc: "Abrir empresa e serviços do governo" },
];

const deadlines = [
  { day: 15, name: "DCTFWeb e eSocial (folha)", desc: "Entrega da folha e confissão dos débitos do mês anterior" },
  { day: 20, name: "DAS do MEI e do Simples", desc: "Vencimento da guia mensal do MEI e das empresas do Simples" },
  { day: 20, name: "FGTS Digital", desc: "Recolhimento mensal do FGTS dos empregados" },
  { day: 25, name: "PIS/Cofins (regime geral)", desc: "Apuração mensal fora do Simples — confira o seu regime" },
];

function nextDate(day: number) {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth(), day);
  if (d < new Date(now.getFullYear(), now.getMonth(), now.getDate())) d.setMonth(d.getMonth() + 1);
  return d;
}

export function PortalUtility() {
  const items = deadlines
    .map((d) => ({ ...d, date: nextDate(d.day) }))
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
          <a href="/ferramentas" className="mt-3 inline-block font-bold text-[#0b3d91]">Ver as 12 ferramentas <ArrowRight className="inline h-4 w-4" /></a>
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
