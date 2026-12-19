import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Table2 } from "lucide-react";
import { PortalToolShell, toolHead, type FaqItem } from "@/components/portal-tool-shell";
import {
  brl,
  DEPENDENTE_IRRF,
  DESCONTO_SIMPLIFICADO_IRRF,
  FONTES,
  INSS_FAIXAS,
  INSS_TETO,
  IRRF_FAIXAS,
  pct,
  SALARIO_MINIMO_2026,
  SIMPLES_ANEXOS,
  SIMPLES_TETO_RBT12,
  VIGENCIA,
} from "@/lib/portal-tabelas";

const PAGE_URL = "https://www.emitago.com.br/blog/tabelas-inss-irrf-simples";
const PAGE_TITLE = "Tabelas INSS, IRRF e Simples Nacional 2026 com fonte oficial | EmitaGo";
const PAGE_DESCRIPTION =
  "Faixas do INSS do empregado em 2026 (teto de R$ 8.475,55), tabela mensal do IRRF com isenção até R$ 5.000 e redução até R$ 7.350, e anexos do Simples Nacional — com fonte oficial e vigência de cada tabela.";

const FAQ: FaqItem[] = [
  {
    question: "Qual é o teto do INSS em 2026 e o desconto máximo?",
    answer:
      "O teto do salário de contribuição em 2026 é R$ 8.475,55 e o desconto máximo do empregado é R$ 988,09 por mês, pela Portaria Interministerial MPS/MF nº 13/2026. Quem ganha acima do teto contribui sobre o teto, não sobre o salário inteiro.",
  },
  {
    question: "Como funciona a isenção do IR até R$ 5.000 em 2026?",
    answer:
      "A tabela progressiva continua a mesma; a Lei nº 15.270/2025 criou uma redução depois do cálculo: rendimento tributável mensal de até R$ 5.000 tem redução de até R$ 312,89 que zera o imposto; de R$ 5.000,01 a R$ 7.350 a redução é R$ 978,62 − 0,133145 × rendimento; acima de R$ 7.350 não há redução. A faixa é medida pelo rendimento bruto, antes do INSS.",
  },
  {
    question: "Vale mais o desconto simplificado ou as deduções legais no IRRF?",
    answer:
      "O desconto simplificado mensal é de até R$ 607,20 e substitui as deduções legais (INSS + R$ 189,59 por dependente + pensão etc.). Vale o maior dos dois: quem tem INSS alto ou vários dependentes costuma ganhar com as deduções legais; quem ganha até cerca de R$ 5.000 costuma ganhar com o simplificado. A calculadora de salário líquido compara os dois automaticamente.",
  },
  {
    question: "Qual anexo do Simples começa com a menor alíquota?",
    answer:
      "Na primeira faixa (RBT12 até R$ 180 mil): Anexo I (comércio) 4%, Anexo II (indústria) 4,5%, Anexo IV (serviços específicos) 4,5% — mas com CPP fora do DAS —, Anexo III (serviços) 6% e Anexo V (serviços intelectuais) 15,5%. Serviço do Anexo V com Fator R de 28% ou mais migra para o Anexo III.",
  },
  {
    question: "As tabelas do Simples mudaram em 2026?",
    answer:
      "Não. Os Anexos I a V são os da LC nº 123/2006 com a redação da LC nº 155/2016, vigentes desde 01/01/2018, com teto de R$ 4.800.000,00 de receita bruta em 12 meses. O que muda ano a ano é a sua faixa, conforme o RBT12 — confira a alíquota efetiva na ferramenta do Simples do portal.",
  },
];

export const Route = createFileRoute("/blog/tabelas-inss-irrf-simples")({
  head: () =>
    toolHead({
      url: PAGE_URL,
      title: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      breadcrumb: "Tabelas INSS, IRRF e Simples 2026",
      faq: FAQ,
      about: ["Tabela INSS 2026", "Tabela IRRF 2026", "Simples Nacional anexos", "Isenção IR 5000", "Salário mínimo 2026"],
    }),
  component: TabelasPage,
});

function FonteLinha({ vigencia, href, rotulo }: { vigencia: string; href: string; rotulo: string }) {
  return (
    <p className="mt-3 text-sm font-semibold text-slate-600">
      Vigência: {vigencia}. Fonte oficial:{" "}
      <a href={href} target="_blank" rel="noopener noreferrer" className="font-bold text-[#0b3d91]">
        {rotulo} <ExternalLink className="inline h-3.5 w-3.5" />
      </a>
      . Confira a tabela vigente antes de fechar a folha ou o DAS.
    </p>
  );
}

function TabelasPage() {
  let anterior = 0;
  const inssLinhas = INSS_FAIXAS.map((f) => {
    const de = anterior === 0 ? "Até" : `De ${brl(anterior + 0.01)} até`;
    anterior = f.ate;
    return { faixa: `${de} ${brl(f.ate)}`, aliquota: pct(f.aliquota * 100, 1) };
  });

  return (
    <PortalToolShell
      active="/blog/tabelas-inss-irrf-simples"
      eyebrow={<><Table2 className="h-4 w-4" /> Tabelas oficiais 2026</>}
      title="INSS, IRRF e Simples Nacional: as tabelas vigentes"
      intro="As faixas que decidem o desconto no salário e o DAS da empresa, conferidas na fonte oficial, com vigência exibida em cada tabela. Sem número inventado."
      faq={FAQ}
    >
      <section className="border-b py-10">
        <h2 className="text-3xl font-black">INSS do empregado em 2026</h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Alíquota progressiva: cada percentual incide só sobre a parte do salário dentro da faixa. Salário mínimo de{" "}
          {brl(SALARIO_MINIMO_2026)} e teto de {brl(INSS_TETO)} (desconto máximo de R$ 988,09).
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[520px] border text-left">
            <thead>
              <tr className="bg-[#071b3a] text-white">
                <th className="px-4 py-3 font-black">Salário de contribuição mensal</th>
                <th className="px-4 py-3 font-black">Alíquota sobre a parte na faixa</th>
              </tr>
            </thead>
            <tbody>
              {inssLinhas.map((l) => (
                <tr key={l.faixa} className="border-t">
                  <td className="px-4 py-3 font-semibold">{l.faixa}</td>
                  <td className="px-4 py-3 font-black">{l.aliquota}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <FonteLinha vigencia={VIGENCIA.inss} href={FONTES.inss} rotulo="gov.br/INSS — tabela de contribuição mensal" />
        <p className="mt-2 text-sm text-slate-600">
          MEI contribui com 5% do salário mínimo no DAS ({brl(SALARIO_MINIMO_2026 * 0.05)} em 2026); contribuinte
          individual/facultativo, 11% no plano simplificado ou 20% no plano normal, entre o mínimo e o teto.
        </p>
      </section>

      <section className="border-b py-10">
        <h2 className="text-3xl font-black">IRRF mensal em 2026</h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Base = rendimento bruto − deduções (INSS + {brl(DEPENDENTE_IRRF)} por dependente) ou − desconto simplificado
          de até {brl(DESCONTO_SIMPLIFICADO_IRRF)}, o que for maior. Depois da tabela, aplica-se a redução da Lei
          nº 15.270/2025.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] border text-left">
            <thead>
              <tr className="bg-[#071b3a] text-white">
                <th className="px-4 py-3 font-black">Base de cálculo mensal</th>
                <th className="px-4 py-3 font-black">Alíquota</th>
                <th className="px-4 py-3 font-black">Parcela a deduzir</th>
              </tr>
            </thead>
            <tbody>
              {IRRF_FAIXAS.map((f, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-3 font-semibold">
                    {i === 0
                      ? `Até ${brl(f.ate)}`
                      : f.ate === Infinity
                        ? `Acima de ${brl(IRRF_FAIXAS[i - 1].ate)}`
                        : `De ${brl(IRRF_FAIXAS[i - 1].ate + 0.01)} até ${brl(f.ate)}`}
                  </td>
                  <td className="px-4 py-3 font-black">{f.aliquota === 0 ? "Isento" : pct(f.aliquota * 100, 1)}</td>
                  <td className="px-4 py-3 font-semibold">{f.deducao ? brl(f.deducao) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 border-l-4 border-emerald-500 bg-emerald-50 p-5">
          <h3 className="font-black">Redução do IR — Lei nº 15.270/2025 (desde janeiro de 2026)</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
            <li>Rendimento tributável mensal de até <strong>R$ 5.000,00</strong>: redução de até R$ 312,89 — imposto zerado.</li>
            <li>De <strong>R$ 5.000,01 a R$ 7.350,00</strong>: redução = R$ 978,62 − 0,133145 × rendimento bruto, limitada ao imposto da tabela.</li>
            <li>Acima de <strong>R$ 7.350,00</strong>: sem redução, tabela cheia.</li>
          </ul>
          <p className="mt-2 text-sm text-slate-600">
            A faixa é medida pelo rendimento bruto do mês (antes do INSS) e a regra também vale para o 13º salário.{" "}
            <a href={FONTES.reducao} target="_blank" rel="noopener noreferrer" className="font-bold text-[#0b3d91]">
              Orientação oficial da Receita Federal <ExternalLink className="inline h-3.5 w-3.5" />
            </a>
          </p>
        </div>
        <FonteLinha vigencia={VIGENCIA.irrf} href={FONTES.irrf} rotulo="Receita Federal — Tributação de 2026" />
      </section>

      <section className="border-b py-10">
        <h2 className="text-3xl font-black">Simples Nacional: anexos e alíquotas</h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Resumo dos Anexos I a V: alíquota nominal da 1ª faixa (RBT12 até R$ 180 mil) e da 6ª faixa (RBT12 de
          R$ 3,6 mi até o teto de {brl(SIMPLES_TETO_RBT12)}). A alíquota que incide de verdade é a efetiva:
          (RBT12 × alíquota nominal − parcela a deduzir) ÷ RBT12.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border text-left">
            <thead>
              <tr className="bg-[#071b3a] text-white">
                <th className="px-4 py-3 font-black">Anexo</th>
                <th className="px-4 py-3 font-black">Atividade</th>
                <th className="px-4 py-3 font-black">1ª faixa</th>
                <th className="px-4 py-3 font-black">6ª faixa</th>
                <th className="px-4 py-3 font-black">Atenção</th>
              </tr>
            </thead>
            <tbody>
              {SIMPLES_ANEXOS.map((a) => (
                <tr key={a.anexo} className="border-t align-top">
                  <td className="px-4 py-3 font-black">Anexo {a.anexo}</td>
                  <td className="px-4 py-3 font-semibold">{a.atividade}</td>
                  <td className="px-4 py-3 font-black">{pct(a.inicial, 1)}</td>
                  <td className="px-4 py-3 font-black">{pct(a.maxima, 1)}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{a.obs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <FonteLinha vigencia={VIGENCIA.simples} href={FONTES.simples} rotulo="LC nº 123/2006 no Planalto" />
        <p className="mt-4 text-sm font-semibold text-slate-600">
          Calcule a sua alíquota efetiva e o DAS estimado na{" "}
          <Link to="/ferramentas/aliquota-simples-nacional" className="font-bold text-[#0b3d91]">ferramenta do Simples Nacional</Link>{" "}
          e o líquido do salário nas{" "}
          <Link to="/blog/calculadoras" className="font-bold text-[#0b3d91]">calculadoras do portal</Link>.
        </p>
      </section>
    </PortalToolShell>
  );
}
