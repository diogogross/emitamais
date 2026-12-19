// Guias e serviços oficiais do governo — links públicos diretos para os
// domínios oficiais (Receita Federal, gov.br, Caixa). Nenhum link de
// concorrente/emissor fiscal. Fonte única usada no bloco do portal,
// na faixa do topo e na página /blog/guias-oficiais.
export type OfficialGuide = {
  href: string;
  name: string;
  desc: string;
  long: string;
  group: string;
  related?: { href: string; label: string };
};

export const officialGuides: OfficialGuide[] = [
  {
    href: "https://www8.receita.fazenda.gov.br/SimplesNacional/Aplicacoes/ATSPO/pgmei.app/Identificacao",
    name: "Guia DAS do MEI",
    desc: "Emitir e pagar o DAS mensal (PGMEI)",
    long: "É aqui que o MEI emite a guia DAS do mês, gera a segunda via e paga os meses atrasados pelo PGMEI, o programa oficial da Receita Federal. O vencimento é todo dia 20 — pagando em dia, o MEI mantém o CNPJ ativo e os benefícios do INSS.",
    group: "MEI e Simples Nacional",
    related: { href: "/ferramentas/teto-mei", label: "Confira quanto falta para o teto do MEI" },
  },
  {
    href: "https://www8.receita.fazenda.gov.br/SimplesNacional/",
    name: "DAS do Simples Nacional",
    desc: "Apurar e gerar a guia no PGDAS-D",
    long: "Portal oficial do Simples Nacional: é pelo PGDAS-D que a empresa do Simples apura o mês e gera a guia DAS para pagar. Também é a porta de entrada para opção, exclusão e consulta das regras do regime.",
    group: "MEI e Simples Nacional",
    related: { href: "/ferramentas/aliquota-simples-nacional", label: "Simule a alíquota efetiva do Simples" },
  },
  {
    href: "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor",
    name: "Portal do Empreendedor",
    desc: "Abrir MEI, alterar dados e declaração anual",
    long: "Portal oficial do MEI no gov.br: abrir o MEI de graça, alterar dados cadastrais, emitir o CCMEI e entregar a declaração anual (DASN-SIMEI). Se algum site cobrar para abrir MEI, é golpe — aqui é gratuito.",
    group: "MEI e Simples Nacional",
    related: { href: "/blog/nfse-mei-2027-como-emitir", label: "MEI e NFS-e em 2027: como emitir" },
  },
  {
    href: "https://www8.receita.fazenda.gov.br/simplesnacional/aplicacoes.aspx?id=21",
    name: "Consulta optante do Simples",
    desc: "Ver se a empresa está no Simples/MEI",
    long: "Consulta oficial da Receita para confirmar se uma empresa é optante do Simples Nacional ou MEI na data da consulta. Útil antes de emitir nota para cliente novo e conferir o regime tributário dele.",
    group: "MEI e Simples Nacional",
    related: { href: "/ferramentas/consulta-cnpj", label: "Consulte o CNPJ antes de emitir" },
  },
  {
    href: "https://cav.receita.fazenda.gov.br/",
    name: "e-CAC da Receita",
    desc: "Pendências, caixa postal, parcelamentos e DARF",
    long: "Centro virtual de atendimento da Receita Federal: caixa postal com avisos oficiais, pendências fiscais, parcelamentos, emissão de DARF e situação fiscal da empresa. Acesso com conta gov.br ou certificado digital.",
    group: "Receita Federal",
  },
  {
    href: "https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp",
    name: "Comprovante de CNPJ",
    desc: "Emitir o cartão CNPJ na Receita",
    long: "Emite o comprovante de inscrição e de situação cadastral do CNPJ — o famoso cartão CNPJ — direto na Receita Federal, com situação ativa, endereço e atividades (CNAE) da empresa.",
    group: "Receita Federal",
    related: { href: "/ferramentas/consulta-cnpj", label: "Consulta de CNPJ e inscrição estadual" },
  },
  {
    href: "https://www.nfse.gov.br/EmissorNacional/",
    name: "Emissor Nacional NFS-e",
    desc: "Portal nacional da nota de serviço",
    long: "Portal nacional da NFS-e: cadastro, emissor web e informações do padrão nacional da nota fiscal de serviço, que passou a valer para ME/EPP do Simples e para os municípios conveniados.",
    group: "Notas fiscais",
    related: { href: "/blog/nfse-mei-2027-como-emitir", label: "Como fica a NFS-e do MEI" },
  },
  {
    href: "https://www.nfe.fazenda.gov.br/portal/",
    name: "Portal NF-e (SEFAZ)",
    desc: "Consultar NF-e pela chave de acesso",
    long: "Portal nacional da NF-e: consultar a nota pela chave de acesso de 44 dígitos, verificar a validade do documento e acompanhar os serviços e a disponibilidade das SEFAZ estaduais.",
    group: "Notas fiscais",
    related: { href: "/ferramentas/validador-chave-acesso", label: "Valide a chave de acesso da nota" },
  },
  {
    href: "https://www.gov.br/esocial/pt-br",
    name: "eSocial",
    desc: "Admissão, folha e obrigações do empregado",
    long: "Portal oficial do eSocial: admissões, folha de pagamento, afastamentos e as obrigações trabalhistas e previdenciárias de quem tem empregado, inclusive MEI e empregador doméstico.",
    group: "Trabalhista e FGTS",
  },
  {
    href: "https://fgtsdigital.sistema.gov.br/portal/login",
    name: "FGTS Digital",
    desc: "Guia do FGTS e gestão dos recolhimentos",
    long: "Sistema oficial do FGTS Digital: emitir a guia de recolhimento do FGTS dos empregados, consultar débitos e gerenciar os recolhimentos mensais e rescisórios da empresa.",
    group: "Trabalhista e FGTS",
  },
  {
    href: "https://conectividadesocial.caixa.gov.br/",
    name: "Conectividade Social",
    desc: "Serviços da Caixa para a empresa",
    long: "Canal oficial da Caixa Econômica Federal para a empresa: serviços do FGTS, movimentação da conta vinculada do trabalhador e comunicações com a Caixa.",
    group: "Trabalhista e FGTS",
  },
  {
    href: "https://www.gov.br/empresas-e-negocios/pt-br",
    name: "gov.br Empresas",
    desc: "Abrir empresa e serviços do governo",
    long: "Página oficial do governo federal para empresas e negócios: abrir empresa, licenças, registro e os principais serviços públicos para quem empreende no Brasil.",
    group: "Governo federal",
  },
];

export const officialGuideGroups = [...new Set(officialGuides.map((g) => g.group))];
