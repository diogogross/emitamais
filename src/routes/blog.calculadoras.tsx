import { createFileRoute, Link } from "@tanstack/react-router";
import { Calculator, ExternalLink } from "lucide-react";
import { PortalToolShell, toolHead, type FaqItem } from "@/components/portal-tool-shell";
import { CalcDecimoTerceiro, CalcFerias, CalcPrecoVenda, CalcSalarioLiquido } from "@/components/portal-calculadoras";
import { FONTES, VIGENCIA } from "@/lib/portal-tabelas";

const PAGE_URL = "https://www.emitago.com.br/blog/calculadoras";
const PAGE_TITLE = "Calculadoras 2026: salário líquido, férias, 13º e preço de venda | EmitaGo";
const PAGE_DESCRIPTION =
  "Calcule grátis e sem cadastro o salário líquido CLT com INSS e IRRF de 2026 (isenção até R$ 5.000), férias + 1/3 com abono, 13º salário em duas parcelas e preço de venda com impostos por dentro.";

const FAQ: FaqItem[] = [
  {
    question: "Quem ganha até R$ 5.000 paga Imposto de Renda no salário em 2026?",
    answer:
      "Não. Desde janeiro de 2026, a Lei nº 15.270/2025 concede uma redução de até R$ 312,89 que zera o IRRF de quem tem rendimento tributável mensal de até R$ 5.000. Entre R$ 5.000,01 e R$ 7.350 a redução é parcial (R$ 978,62 − 0,133145 × rendimento) e acima de R$ 7.350 vale a tabela progressiva cheia. A calculadora de salário líquido já aplica a regra.",
  },
  {
    question: "Como é calculado o desconto de INSS no salário em 2026?",
    answer:
      "Pela tabela progressiva da Portaria Interministerial MPS/MF nº 13/2026: 7,5% até R$ 1.621,00, 9% de R$ 1.621,01 a R$ 2.902,84, 12% de R$ 2.902,85 a R$ 4.354,27 e 14% de R$ 4.354,28 até o teto de R$ 8.475,55 — cada alíquota só sobre a parte do salário na faixa. O desconto máximo é R$ 988,09.",
  },
  {
    question: "Vender 10 dias de férias (abono) tem desconto de INSS e IR?",
    answer:
      "Não. O abono pecuniário e o terço sobre ele não sofrem INSS nem IRRF. O desconto incide só sobre as férias gozadas + 1/3, calculado em base separada. Por isso, na calculadora, vender dias costuma aumentar o líquido recebido no mês das férias.",
  },
  {
    question: "Na primeira parcela do 13º tem desconto?",
    answer:
      "Não. A primeira parcela é metade do 13º bruto, sem INSS nem IRRF, paga até 30 de novembro. Os descontos sobre o total saem na segunda parcela, até 20 de dezembro. A redução do IR da Lei nº 15.270/2025 também vale para o 13º: bruto de até R$ 5.000 não tem IRRF.",
  },
  {
    question: "Como formar preço de venda já com o imposto do Simples?",
    answer:
      "Use o markup por dentro: preço = custo ÷ (1 − alíquota do imposto − taxas − margem desejada). Se o custo é R$ 100, o imposto efetivo é 6%, as taxas são 3% e a margem desejada é 20% do preço, o preço certo é R$ 140,85. Somar os percentuais sobre o custo (markup por fora) deixa a margem menor do que a planejada.",
  },
];

export const Route = createFileRoute("/blog/calculadoras")({
  head: () =>
    toolHead({
      url: PAGE_URL,
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      breadcrumb: "Calculadoras",
      faq: FAQ,
      about: ["Salário líquido CLT", "Férias e terço constitucional", "Décimo terceiro salário", "Preço de venda com impostos", "INSS 2026", "IRRF 2026"],
    }),
  component: CalculadorasPage,
});

function CalculadorasPage() {
  return (
    <PortalToolShell
      active="/blog/calculadoras"
      eyebrow={<><Calculator className="h-4 w-4" /> Calculadoras gratuitas</>}
      title="Salário líquido, férias, 13º e preço de venda"
      intro="Quatro calculadoras com as tabelas oficiais de 2026, memória de cálculo linha a linha e sem cadastro: o resultado sai na hora, no seu navegador."
      faq={FAQ}
    >
      <nav aria-label="Calculadoras desta página" className="flex flex-wrap gap-2 border-b py-6">
        {[
          ["#salario-liquido", "Salário líquido CLT"],
          ["#ferias", "Férias + 1/3"],
          ["#decimo-terceiro", "13º salário"],
          ["#preco-venda", "Preço de venda"],
        ].map(([href, label]) => (
          <a key={href} href={href} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-black hover:border-emerald-500 hover:text-[#0b3d91]">
            {label}
          </a>
        ))}
      </nav>

      <CalcSalarioLiquido />
      <CalcFerias />
      <CalcDecimoTerceiro />
      <CalcPrecoVenda />

      <section className="border-b py-10">
        <h2 className="text-3xl font-black">Fontes oficiais e vigência</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
          <li>
            INSS do empregado: {VIGENCIA.inss}.{" "}
            <a href={FONTES.inss} target="_blank" rel="noopener noreferrer" className="font-bold text-[#0b3d91]">
              Tabela de contribuição mensal no gov.br/INSS <ExternalLink className="inline h-3.5 w-3.5" />
            </a>
          </li>
          <li>
            IRRF mensal, dependente de R$ 189,59 e desconto simplificado de até R$ 607,20: {VIGENCIA.irrf}.{" "}
            <a href={FONTES.irrf} target="_blank" rel="noopener noreferrer" className="font-bold text-[#0b3d91]">
              Receita Federal — Tributação de 2026 <ExternalLink className="inline h-3.5 w-3.5" />
            </a>
          </li>
          <li>
            Salário mínimo de {VIGENCIA.salarioMinimo}.{" "}
            <a href={FONTES.salarioMinimo} target="_blank" rel="noopener noreferrer" className="font-bold text-[#0b3d91]">
              Decreto no Planalto <ExternalLink className="inline h-3.5 w-3.5" />
            </a>
          </li>
        </ul>
        <p className="mt-4 text-sm font-semibold text-slate-600">
          Confira sempre a tabela vigente antes de fechar a folha: horas extras, adicionais, pensão, empréstimo
          consignado e convenção coletiva mudam o líquido. Veja as{" "}
          <Link to="/blog/tabelas-inss-irrf-simples" className="font-bold text-[#0b3d91]">tabelas completas de INSS, IRRF e Simples</Link>{" "}
          e a{" "}
          <Link to="/ferramentas/aliquota-simples-nacional" className="font-bold text-[#0b3d91]">alíquota efetiva do Simples</Link>{" "}
          para usar no preço de venda.
        </p>
      </section>
    </PortalToolShell>
  );
}
