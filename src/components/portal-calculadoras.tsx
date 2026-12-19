import { useMemo, useState } from "react";
import {
  brl,
  calcularDecimoTerceiro,
  calcularFerias,
  calcularPrecoVenda,
  calcularSalarioLiquido,
  parseValor,
  pct,
  type LinhaMemoria,
} from "@/lib/portal-tabelas";

// Calculadoras do portal: 100% no navegador, sem cadastro e sem banco.
// Tabelas 2026 conferidas nas fontes oficiais (ver portal-tabelas.ts).

function Campo({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-black text-slate-700">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        inputMode="decimal"
        className="mt-1 w-full border border-slate-300 px-3 py-2.5 text-lg font-bold outline-none focus:border-emerald-500"
      />
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

function Memoria({ linhas }: { linhas: LinhaMemoria[] }) {
  return (
    <ul className="mt-3 space-y-1.5 text-sm">
      {linhas.map((l, i) => (
        <li key={i} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-slate-200 pb-1.5">
          <span className="text-slate-600">
            {l.rotulo}
            {l.detalhe && <span className="block text-xs text-slate-400">{l.detalhe}</span>}
          </span>
          <span className={`font-black ${l.valor < 0 ? "text-red-700" : "text-slate-900"}`}>
            {l.valor < 0 ? `− ${brl(-l.valor)}` : brl(l.valor)}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Resultado({ label, valor, detalhe }: { label: string; valor: string; detalhe?: string }) {
  return (
    <div className="mt-5 bg-[#071b3a] p-5 text-white">
      <p className="text-xs font-black uppercase tracking-widest text-emerald-400">{label}</p>
      <p className="mt-1 text-4xl font-black tracking-tight">{valor}</p>
      {detalhe && <p className="mt-1 text-sm text-slate-300">{detalhe}</p>}
    </div>
  );
}

function Secao({
  id,
  titulo,
  descricao,
  children,
}: {
  id: string;
  titulo: string;
  descricao: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-6 border-b py-10">
      <h2 className="text-3xl font-black">{titulo}</h2>
      <p className="mt-2 max-w-3xl text-slate-600">{descricao}</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {children}
      </div>
    </section>
  );
}

export function CalcSalarioLiquido() {
  const [bruto, setBruto] = useState("6.000,00");
  const [dependentes, setDependentes] = useState("0");
  const [outros, setOutros] = useState("0,00");
  const r = useMemo(
    () => calcularSalarioLiquido({ bruto: parseValor(bruto), dependentes: parseValor(dependentes), outrosDescontos: parseValor(outros) }),
    [bruto, dependentes, outros],
  );
  const brutoN = parseValor(bruto);
  return (
    <Secao
      id="salario-liquido"
      titulo="Calculadora de salário líquido CLT 2026"
      descricao="Informe o salário bruto e veja o desconto de INSS pela tabela progressiva de 2026, o IRRF com a isenção até R$ 5.000 e a redução até R$ 7.350 (Lei nº 15.270/2025) e quanto cai na conta. Sem cadastro."
    >
      <div className="space-y-4">
        <Campo label="Salário bruto mensal (R$)" value={bruto} onChange={setBruto} hint="Salário mínimo de 2026: R$ 1.621,00." />
        <Campo label="Dependentes para o IRRF" value={dependentes} onChange={setDependentes} hint="Cada dependente deduz R$ 189,59 da base do IRRF." />
        <Campo label="Outros descontos (R$)" value={outros} onChange={setOutros} hint="Vale-transporte, plano de saúde, adiantamento etc." />
        <Resultado label="Salário líquido" valor={brl(r.liquido)} detalhe={brutoN > 0 ? `Descontos totais de ${brl(brutoN - r.liquido)} (${pct(((brutoN - r.liquido) / brutoN) * 100)} do bruto). FGTS não é desconto do empregado.` : undefined} />
      </div>
      <div>
        <h3 className="font-black">Memória de cálculo</h3>
        <Memoria
          linhas={[
            { rotulo: "Salário bruto", valor: brutoN },
            ...r.inss.linhas,
            ...r.irrf.linhas.filter((l) => !l.rotulo.startsWith("Base do IRRF")),
            ...(r.outros > 0 ? [{ rotulo: "Outros descontos", valor: -r.outros }] : []),
            { rotulo: "Salário líquido", valor: r.liquido },
          ]}
        />
        <p className="mt-3 text-xs text-slate-500">
          Base do IRRF: {brl(r.irrf.base)} usando {r.irrf.tipoDeducao}. A redução da Lei nº 15.270/2025 é medida pelo
          rendimento bruto do mês.
        </p>
      </div>
    </Secao>
  );
}

export function CalcFerias() {
  const [salario, setSalario] = useState("3.000,00");
  const [dias, setDias] = useState("30");
  const [abono, setAbono] = useState("0");
  const [dependentes, setDependentes] = useState("0");
  const r = useMemo(
    () => calcularFerias({ salario: parseValor(salario), diasFerias: Math.min(30, parseValor(dias) || 30), diasAbono: parseValor(abono), dependentes: parseValor(dependentes) }),
    [salario, dias, abono, dependentes],
  );
  return (
    <Secao
      id="ferias"
      titulo="Calculadora de férias + 1/3 (com ou sem abono)"
      descricao="Férias proporcionais aos dias, terço constitucional e, se vender dias, o abono pecuniário — que não sofre INSS nem IRRF. O desconto incide sobre férias gozadas + 1/3, em base separada do salário do mês."
    >
      <div className="space-y-4">
        <Campo label="Salário mensal (R$)" value={salario} onChange={setSalario} />
        <Campo label="Dias de férias (direito total)" value={dias} onChange={setDias} hint="Em regra 30 dias por período aquisitivo completo." />
        <Campo label="Dias vendidos (abono pecuniário)" value={abono} onChange={setAbono} hint="Até 10 dias (1/3 do período). 0 = não vender." />
        <Campo label="Dependentes para o IRRF" value={dependentes} onChange={setDependentes} />
        <Resultado label="Férias líquidas a receber" valor={brl(r.liquido)} detalhe={`Bruto de ${brl(r.bruto)} (${r.diasGozados} dias gozados${r.diasAbono ? ` + ${r.diasAbono} dias de abono` : ""}). Pagamento até 2 dias antes do início das férias.`} />
      </div>
      <div>
        <h3 className="font-black">Memória de cálculo</h3>
        <Memoria
          linhas={[
            { rotulo: `Férias gozadas (${r.diasGozados} dias)`, valor: r.feriasGozadas },
            { rotulo: "1/3 constitucional sobre as férias gozadas", valor: r.tercoGozadas },
            ...(r.diasAbono > 0
              ? [
                  { rotulo: `Abono pecuniário (${r.diasAbono} dias vendidos) — sem INSS/IRRF`, valor: r.abono },
                  { rotulo: "1/3 sobre o abono — sem INSS/IRRF", valor: r.tercoAbono },
                ]
              : []),
            ...r.inss.linhas,
            ...r.irrf.linhas.filter((l) => !l.rotulo.startsWith("Base do IRRF")),
            { rotulo: "Férias líquidas", valor: r.liquido },
          ]}
        />
      </div>
    </Secao>
  );
}

export function CalcDecimoTerceiro() {
  const [salario, setSalario] = useState("4.500,00");
  const [meses, setMeses] = useState("12");
  const [dependentes, setDependentes] = useState("0");
  const r = useMemo(
    () => calcularDecimoTerceiro({ salario: parseValor(salario), meses: parseValor(meses) || 12, dependentes: parseValor(dependentes) }),
    [salario, meses, dependentes],
  );
  return (
    <Secao
      id="decimo-terceiro"
      titulo="Calculadora de 13º salário (1ª e 2ª parcela)"
      descricao="1ª parcela é metade do 13º, sem desconto (até 30 de novembro). INSS e IRRF incidem sobre o total e saem na 2ª parcela (até 20 de dezembro). A isenção/redução do IR de 2026 também vale para o 13º."
    >
      <div className="space-y-4">
        <Campo label="Salário mensal (R$)" value={salario} onChange={setSalario} />
        <Campo label="Meses trabalhados no ano" value={meses} onChange={setMeses} hint="Mês com 15 dias ou mais conta como mês inteiro." />
        <Campo label="Dependentes para o IRRF" value={dependentes} onChange={setDependentes} />
        <Resultado label="13º líquido total" valor={brl(r.liquidoTotal)} detalhe={`1ª parcela de ${brl(r.primeiraParcela)} + 2ª parcela de ${brl(r.segundaParcela)} (bruto de ${brl(r.totalBruto)} por ${r.meses} mês(es)).`} />
      </div>
      <div>
        <h3 className="font-black">Memória de cálculo</h3>
        <Memoria
          linhas={[
            { rotulo: `13º bruto (${r.meses}/12 do salário)`, valor: r.totalBruto },
            { rotulo: "1ª parcela (metade, sem desconto)", valor: r.primeiraParcela },
            ...r.inss.linhas,
            ...r.irrf.linhas.filter((l) => !l.rotulo.startsWith("Base do IRRF")),
            { rotulo: "2ª parcela líquida", valor: r.segundaParcela },
          ]}
        />
      </div>
    </Secao>
  );
}

const PRESETS_PRECO = [
  { label: "Simples Anexo I (comércio) — 1ª faixa: 4%", imposto: "4" },
  { label: "Simples Anexo II (indústria) — 1ª faixa: 4,5%", imposto: "4,5" },
  { label: "Simples Anexo III (serviços) — 1ª faixa: 6%", imposto: "6" },
  { label: "Simples Anexo V (serviços) — 1ª faixa: 15,5%", imposto: "15,5" },
  { label: "Manual (digite a alíquota efetiva)", imposto: "" },
];

export function CalcPrecoVenda() {
  const [custo, setCusto] = useState("100,00");
  const [preset, setPreset] = useState(2);
  const [imposto, setImposto] = useState("6");
  const [taxas, setTaxas] = useState("3");
  const [margem, setMargem] = useState("20");
  const r = useMemo(
    () => calcularPrecoVenda({ custo: parseValor(custo), impostoPct: parseValor(imposto), taxasPct: parseValor(taxas), margemPct: parseValor(margem) }),
    [custo, imposto, taxas, margem],
  );
  return (
    <Secao
      id="preco-venda"
      titulo="Calculadora de preço de venda com impostos (markup por dentro)"
      descricao="Preço certo para sobrar a margem depois do imposto e da taxa da maquininha: preço = custo ÷ (1 − imposto% − taxas% − margem%). Use a alíquota efetiva do seu Simples (não a nominal da faixa alta) ou digite a sua."
    >
      <div className="space-y-4">
        <Campo label="Custo do produto/serviço (R$)" value={custo} onChange={setCusto} />
        <label className="block">
          <span className="text-sm font-black text-slate-700">Imposto sobre a venda</span>
          <select
            value={preset}
            onChange={(e) => {
              const i = Number(e.target.value);
              setPreset(i);
              if (PRESETS_PRECO[i].imposto) setImposto(PRESETS_PRECO[i].imposto);
            }}
            className="mt-1 w-full border border-slate-300 bg-white px-3 py-2.5 font-bold outline-none focus:border-emerald-500"
          >
            {PRESETS_PRECO.map((p, i) => (
              <option key={p.label} value={i}>{p.label}</option>
            ))}
          </select>
        </label>
        <Campo label="Alíquota do imposto (%)" value={imposto} onChange={setImposto} hint="Confira a alíquota efetiva na ferramenta do Simples do portal." />
        <Campo label="Taxas e custos de venda (%)" value={taxas} onChange={setTaxas} hint="Maquininha, marketplace, comissão." />
        <Campo label="Margem de lucro desejada (%)" value={margem} onChange={setMargem} hint="Margem sobre o preço final, não sobre o custo." />
        {r ? (
          <Resultado label="Preço de venda" valor={brl(r.preco)} detalhe={`Markup de ${r.markup.toLocaleString("pt-BR", { minimumFractionDigits: 4 })}× sobre o custo.`} />
        ) : (
          <p className="mt-5 bg-red-50 p-4 font-bold text-red-800">Imposto + taxas + margem somam 100% ou mais: não existe preço que feche essa conta. Reduza a margem ou o custo.</p>
        )}
      </div>
      <div>
        <h3 className="font-black">Para onde vai cada real do preço</h3>
        {r && (
          <Memoria
            linhas={[
              { rotulo: "Preço de venda", valor: r.preco },
              { rotulo: `Imposto (${imposto}%)`, valor: -r.valorImposto },
              { rotulo: `Taxas de venda (${taxas}%)`, valor: -r.valorTaxas },
              { rotulo: "Custo", valor: -parseValor(custo) },
              { rotulo: `Lucro (${margem}% do preço)`, valor: r.lucro },
            ]}
          />
        )}
        <p className="mt-3 text-xs text-slate-500">
          Exemplo conferido: custo de R$ 100, imposto de 6%, taxas de 3% e margem de 20% → preço de R$ 140,85
          (imposto de R$ 8,45, taxas de R$ 4,23 e lucro de R$ 28,17).
        </p>
      </div>
    </Secao>
  );
}
