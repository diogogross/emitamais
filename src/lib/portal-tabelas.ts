// Tabelas oficiais vigentes em 2026 e cálculos trabalhistas do portal.
// 100% estático, sem banco e sem chamada de rede: os valores abaixo foram
// conferidos nas fontes oficiais citadas e a vigência é exibida na página.
//
// Fontes (conferidas em 19/12/2026):
// - INSS empregado: Portaria Interministerial MPS/MF nº 13, de 09/01/2026
//   (gov.br/inss — tabela de contribuição mensal, competência jan/2026).
//   Salário mínimo de 2026: Decreto nº 12.797/2025 (R$ 1.621,00).
// - IRRF mensal: Receita Federal, "Tributação de 2026" (gov.br/receitafederal):
//   tabela progressiva da Lei nº 15.191/2025, dedução por dependente de
//   R$ 189,59 e desconto simplificado mensal de até R$ 607,20.
// - Redução do IR até R$ 5.000 / parcial até R$ 7.350: Lei nº 15.270/2025
//   (art. 3º-A da Lei nº 9.250/1995), a partir de janeiro de 2026.
// - Simples Nacional: Anexos I a V da LC nº 123/2006, redação da
//   LC nº 155/2016 (vigência desde 01/01/2018).

export const VIGENCIA = {
  inss: "competência de janeiro de 2026 em diante (Portaria Interministerial MPS/MF nº 13/2026)",
  irrf: "a partir de janeiro de 2026 (Receita Federal — Tributação de 2026; Leis nº 15.191/2025 e nº 15.270/2025)",
  simples: "Anexos I a V da LC nº 123/2006, redação da LC nº 155/2016 (desde 01/01/2018)",
  salarioMinimo: "R$ 1.621,00 desde 01/01/2026 (Decreto nº 12.797/2025)",
};

export const FONTES = {
  inss: "https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal",
  irrf: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026",
  reducao:
    "https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2025/dezembro/receita-federal-orienta-fontes-pagadoras-e-contribuintes-a-calcular-a-reducao-do-imposto-de-renda-a-partir-de-1o-de-janeiro-de-2026",
  simples: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm",
  salarioMinimo: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12797.htm",
};

export const SALARIO_MINIMO_2026 = 1621.0;
export const DEPENDENTE_IRRF = 189.59;
export const DESCONTO_SIMPLIFICADO_IRRF = 607.2;

// INSS empregado/doméstico/avulso 2026 — alíquota progressiva por faixa.
export const INSS_FAIXAS = [
  { ate: 1621.0, aliquota: 0.075 },
  { ate: 2902.84, aliquota: 0.09 },
  { ate: 4354.27, aliquota: 0.12 },
  { ate: 8475.55, aliquota: 0.14 },
] as const;
export const INSS_TETO = 8475.55;

// IRRF mensal 2026 — tabela progressiva (base = rendimento − deduções).
export const IRRF_FAIXAS = [
  { ate: 2428.8, aliquota: 0, deducao: 0 },
  { ate: 2826.65, aliquota: 0.075, deducao: 182.16 },
  { ate: 3751.05, aliquota: 0.15, deducao: 394.16 },
  { ate: 4664.68, aliquota: 0.225, deducao: 675.49 },
  { ate: Infinity, aliquota: 0.275, deducao: 908.73 },
] as const;

// Simples Nacional — alíquota nominal inicial (1ª faixa, RBT12 até
// R$ 180 mil) e da 6ª faixa (RBT12 de R$ 3,6 mi a R$ 4,8 mi), por anexo.
export const SIMPLES_ANEXOS = [
  { anexo: "I", atividade: "Comércio (revenda de mercadorias)", inicial: 4.0, maxima: 19.0, obs: "Receitas com substituição tributária e monofásicas são segregadas no DAS." },
  { anexo: "II", atividade: "Indústria (mercadoria industrializada pela própria empresa)", inicial: 4.5, maxima: 30.0, obs: "A 6ª faixa sobe forte: acima de R$ 3,6 mi de RBT12 o ICMS sai do DAS." },
  { anexo: "III", atividade: "Serviços em geral e locação de bens móveis", inicial: 6.0, maxima: 33.0, obs: "Inclui serviços do Anexo V com Fator R igual ou maior que 28%." },
  { anexo: "IV", atividade: "Serviços específicos: construção, vigilância, limpeza, advocacia", inicial: 4.5, maxima: 33.0, obs: "A contribuição previdenciária patronal (CPP) é paga fora do DAS." },
  { anexo: "V", atividade: "Serviços intelectuais e técnicos (engenharia, TI, publicidade…)", inicial: 15.5, maxima: 30.5, obs: "Com Fator R igual ou maior que 28%, a receita migra para o Anexo III." },
] as const;
export const SIMPLES_TETO_RBT12 = 4800000;

export function brl(v: number): string {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
export function pct(v: number, casas = 2): string {
  return `${v.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas })}%`;
}
export function parseValor(texto: string): number {
  const limpo = texto.replace(/[^\d.,]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
  const n = Number(limpo);
  return Number.isFinite(n) && n > 0 ? n : 0;
}
const round2 = (v: number) => Math.round(v * 100 + 1e-9) / 100;

export type LinhaMemoria = { rotulo: string; valor: number; detalhe?: string };

/** INSS do empregado pela tabela progressiva de 2026, faixa a faixa. */
export function calcularInss(salarioContribuicao: number): { total: number; linhas: LinhaMemoria[] } {
  const base = Math.min(Math.max(salarioContribuicao, 0), INSS_TETO);
  const linhas: LinhaMemoria[] = [];
  let anterior = 0;
  let total = 0;
  for (const faixa of INSS_FAIXAS) {
    if (base <= anterior) break;
    const tributado = Math.min(base, faixa.ate) - anterior;
    const valor = round2(tributado * faixa.aliquota);
    // Total arredondado uma vez no fim (teto 2026 = R$ 988,09); as linhas
    // da memória são arredondadas por faixa e podem diferir 1 centavo.
    total += tributado * faixa.aliquota;
    linhas.push({
      rotulo: `INSS ${pct(faixa.aliquota * 100, 1)} sobre ${brl(tributado)}`,
      valor: -valor,
      detalhe: faixa.ate === INSS_TETO ? `faixa até o teto de ${brl(INSS_TETO)}` : `faixa até ${brl(faixa.ate)}`,
    });
    anterior = faixa.ate;
  }
  return { total: round2(total), linhas };
}

/**
 * IRRF mensal 2026: compara deduções legais (INSS + dependentes) com o
 * desconto simplificado de R$ 607,20 e usa o maior; aplica a tabela
 * progressiva e depois a redução da Lei nº 15.270/2025, medida pelo
 * rendimento tributável bruto do mês (até R$ 5.000 zera; de R$ 5.000,01 a
 * R$ 7.350, redução = R$ 978,62 − 0,133145 × rendimento, limitada ao imposto).
 */
export function calcularIrrf(params: {
  rendimentoBruto: number;
  inss: number;
  dependentes?: number;
}): { total: number; base: number; deducaoUsada: number; tipoDeducao: string; impostoTabela: number; reducao: number; linhas: LinhaMemoria[] } {
  const { rendimentoBruto, inss } = params;
  const dependentes = Math.max(0, Math.floor(params.dependentes ?? 0));
  const deducoesLegais = round2(inss + dependentes * DEPENDENTE_IRRF);
  const usaSimplificado = DESCONTO_SIMPLIFICADO_IRRF > deducoesLegais;
  const deducaoUsada = usaSimplificado ? DESCONTO_SIMPLIFICADO_IRRF : deducoesLegais;
  const tipoDeducao = usaSimplificado
    ? `desconto simplificado de ${brl(DESCONTO_SIMPLIFICADO_IRRF)} (maior que as deduções legais de ${brl(deducoesLegais)})`
    : `deduções legais de ${brl(deducoesLegais)} (INSS${dependentes ? ` + ${dependentes} dependente(s)` : ""})`;
  const base = Math.max(0, round2(rendimentoBruto - deducaoUsada));
  const faixa = IRRF_FAIXAS.find((f) => base <= f.ate) ?? IRRF_FAIXAS[IRRF_FAIXAS.length - 1];
  const impostoTabela = Math.max(0, round2(base * faixa.aliquota - faixa.deducao));
  let reducao = 0;
  if (rendimentoBruto <= 5000) reducao = Math.min(impostoTabela, 312.89);
  else if (rendimentoBruto <= 7350) reducao = Math.min(impostoTabela, Math.max(0, round2(978.62 - 0.133145 * rendimentoBruto)));
  const total = round2(impostoTabela - reducao);
  const linhas: LinhaMemoria[] = [
    { rotulo: `Base do IRRF (${brl(rendimentoBruto)} − ${tipoDeducao})`, valor: base },
    {
      rotulo: faixa.aliquota === 0 ? "IRRF pela tabela: base na faixa de isenção" : `IRRF pela tabela: ${pct(faixa.aliquota * 100, 1)} × ${brl(base)} − ${brl(faixa.deducao)}`,
      valor: -impostoTabela,
    },
  ];
  if (reducao > 0) {
    linhas.push({
      rotulo: rendimentoBruto <= 5000
        ? "Redução da Lei nº 15.270/2025 (rendimento até R$ 5.000: imposto zerado)"
        : `Redução da Lei nº 15.270/2025 (R$ 978,62 − 0,133145 × ${brl(rendimentoBruto)})`,
      valor: reducao,
    });
  }
  return { total, base, deducaoUsada, tipoDeducao, impostoTabela, reducao, linhas };
}

export function calcularSalarioLiquido(params: { bruto: number; dependentes?: number; outrosDescontos?: number }) {
  const inss = calcularInss(params.bruto);
  const irrf = calcularIrrf({ rendimentoBruto: params.bruto, inss: inss.total, dependentes: params.dependentes });
  const outros = Math.max(0, params.outrosDescontos ?? 0);
  const liquido = round2(params.bruto - inss.total - irrf.total - outros);
  return { inss, irrf, outros, liquido };
}

/**
 * Férias: salário proporcional aos dias + 1/3 constitucional. O abono
 * pecuniário (venda de até 10 dias) e o 1/3 sobre ele não sofrem INSS nem
 * IRRF. INSS/IRRF incidem sobre férias gozadas + 1/3, em base separada.
 */
export function calcularFerias(params: { salario: number; diasFerias: number; diasAbono?: number; dependentes?: number }) {
  const diasAbono = Math.min(Math.max(0, params.diasAbono ?? 0), 10);
  const diasGozados = Math.max(0, params.diasFerias - diasAbono);
  const valorDia = params.salario / 30;
  const feriasGozadas = round2(valorDia * diasGozados);
  const tercoGozadas = round2(feriasGozadas / 3);
  const abono = round2(valorDia * diasAbono);
  const tercoAbono = round2(abono / 3);
  const tributavel = round2(feriasGozadas + tercoGozadas);
  const inss = calcularInss(tributavel);
  const irrf = calcularIrrf({ rendimentoBruto: tributavel, inss: inss.total, dependentes: params.dependentes });
  const bruto = round2(tributavel + abono + tercoAbono);
  const liquido = round2(bruto - inss.total - irrf.total);
  return { diasGozados, diasAbono, feriasGozadas, tercoGozadas, abono, tercoAbono, tributavel, inss, irrf, bruto, liquido };
}

/**
 * 13º salário: proporcional aos meses trabalhados (mês com 15 dias ou mais
 * conta inteiro). 1ª parcela = metade, sem desconto. INSS e IRRF incidem
 * sobre o total e são descontados na 2ª parcela; a redução da Lei
 * nº 15.270/2025 também vale para o 13º.
 */
export function calcularDecimoTerceiro(params: { salario: number; meses: number; dependentes?: number }) {
  const meses = Math.min(12, Math.max(0, Math.floor(params.meses)));
  const totalBruto = round2((params.salario / 12) * meses);
  const primeiraParcela = round2(totalBruto / 2);
  const inss = calcularInss(totalBruto);
  const irrf = calcularIrrf({ rendimentoBruto: totalBruto, inss: inss.total, dependentes: params.dependentes });
  const segundaParcela = round2(totalBruto - primeiraParcela - inss.total - irrf.total);
  return { meses, totalBruto, primeiraParcela, inss, irrf, segundaParcela, liquidoTotal: round2(primeiraParcela + segundaParcela) };
}

/** Preço de venda por dentro: preço = custo ÷ (1 − impostos% − taxas% − margem%). */
export function calcularPrecoVenda(params: { custo: number; impostoPct: number; taxasPct?: number; margemPct: number }) {
  const imposto = Math.max(0, params.impostoPct) / 100;
  const taxas = Math.max(0, params.taxasPct ?? 0) / 100;
  const margem = Math.max(0, params.margemPct) / 100;
  const divisor = 1 - imposto - taxas - margem;
  if (divisor <= 0) return null;
  const preco = round2(params.custo / divisor);
  return {
    preco,
    divisor,
    markup: round2((1 / divisor) * 100) / 100,
    valorImposto: round2(preco * imposto),
    valorTaxas: round2(preco * taxas),
    lucro: round2(preco * margem),
  };
}
