// Painel "Indicadores oficiais" (Leva 2): cards de Selic, IPCA, CDI e
// câmbio PTAX com dados do Banco Central buscados no navegador
// (src/lib/portal-indicadores.ts). Sem dado e sem cache, o bloco some —
// nunca número inventado. Este componente NÃO importa ECharts: os gráficos
// moram em portal-indicadores-charts.tsx, só na página /blog/indicadores.
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Landmark } from "lucide-react";
import {
  fmtBrl,
  fmtDateBr,
  fmtFetchedAt,
  fmtMonthRef,
  fmtPct,
  loadIndicators,
  type IndicatorsResult,
} from "@/lib/portal-indicadores";

export function useIndicators(): { result: IndicatorsResult | null; loading: boolean } {
  const [result, setResult] = useState<IndicatorsResult | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let alive = true;
    loadIndicators()
      .then((r) => {
        if (alive) setResult(r);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);
  return { result, loading };
}

type Card = { label: string; value: string; detail: string };

export function indicatorCards(r: IndicatorsResult): Card[] {
  const d = r.data;
  return [
    { label: "Selic (meta)", value: fmtPct(d.selic.value), detail: `ao ano · ${fmtDateBr(d.selic.date)}` },
    { label: "IPCA 12 meses", value: fmtPct(d.ipca12.value), detail: `acumulado até ${fmtMonthRef(d.ipca12.date)}` },
    { label: "IPCA do mês", value: fmtPct(d.ipcaMonth.value), detail: fmtMonthRef(d.ipcaMonth.date) },
    { label: "CDI", value: fmtPct(d.cdi.value), detail: `ao ano · ${fmtDateBr(d.cdi.date)}` },
    {
      label: "Dólar PTAX (venda)",
      value: fmtBrl(d.usd.value),
      detail: `${fmtDateBr(d.usd.date)}${d.usd.time ? ` · ${d.usd.time}` : ""}`,
    },
    {
      label: "Euro PTAX (venda)",
      value: fmtBrl(d.eur.value),
      detail: `${fmtDateBr(d.eur.date)}${d.eur.time ? ` · ${d.eur.time}` : ""}`,
    },
  ];
}

export function IndicatorsSourceLine({ result }: { result: IndicatorsResult }) {
  return (
    <p className="text-xs font-semibold text-slate-500">
      Fonte: Banco Central do Brasil (SGS e PTAX), consultado em {fmtFetchedAt(result.data.fetchedAt)}.
      {result.stale ? " A API não respondeu agora; mostrando a última consulta salva neste navegador." : ""}
    </p>
  );
}

// Bloco resumido da página principal do portal (/blog).
export function PortalIndicadoresResumo() {
  const { result, loading } = useIndicators();
  if (!loading && !result) return null;
  return (
    <section className="border-b py-10" aria-label="Indicadores oficiais">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-emerald-700">
            <Landmark className="h-4 w-4" /> Indicadores oficiais
          </p>
          <h2 className="mt-1 text-3xl font-black">Selic, IPCA, CDI e câmbio PTAX</h2>
        </div>
        <Link to="/blog/indicadores" className="font-bold text-[#0b3d91]">
          Ver gráficos de 12 meses <ArrowRight className="inline h-4 w-4" />
        </Link>
      </div>
      {result ? (
        <>
          <div className="mt-6 grid grid-cols-2 gap-px border bg-slate-200 lg:grid-cols-6">
            {indicatorCards(result).map((c) => (
              <div key={c.label} className="bg-white p-4">
                <p className="text-xs font-black uppercase tracking-wide text-slate-500">{c.label}</p>
                <p className="mt-1 text-2xl font-black tracking-tight text-[#071b3a]">{c.value}</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-500">{c.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <IndicatorsSourceLine result={result} />
          </div>
        </>
      ) : (
        <p className="mt-6 text-sm font-semibold text-slate-500">Consultando o Banco Central…</p>
      )}
    </section>
  );
}
