// Gráficos dos indicadores oficiais com Apache ECharts (licença Apache-2.0),
// carregado via dynamic import SOMENTE nesta página (/blog/indicadores):
// o ECharts vira um chunk separado e não pesa na home nem no resto do
// portal. Import modular (core + Line/Bar + Grid/Tooltip + Canvas) para o
// chunk ficar o menor possível.
import { useEffect, useRef } from "react";
import type { IndicatorsData, IndicatorPoint } from "@/lib/portal-indicadores";

const NAVY = "#071b3a";
const BLUE = "#0b3d91";
const GREEN = "#059669";

const fmtNum = (v: number, digits = 2) =>
  v.toLocaleString("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits });

function axisStyle() {
  return {
    axisLine: { lineStyle: { color: "#cbd5e1" } },
    axisLabel: { color: "#64748b", fontSize: 11 },
    splitLine: { lineStyle: { color: "#e2e8f0" } },
  };
}

function timeAxis() {
  return {
    type: "time" as const,
    ...axisStyle(),
    splitLine: { show: false },
    axisLabel: {
      color: "#64748b",
      fontSize: 11,
      formatter: (v: number) =>
        new Date(v).toLocaleDateString("pt-BR", { month: "short", year: "2-digit" }),
    },
  };
}

function tooltip(formatter: (params: unknown) => string) {
  return {
    trigger: "axis" as const,
    backgroundColor: NAVY,
    borderWidth: 0,
    textStyle: { color: "#fff", fontSize: 12 },
    formatter,
  };
}

const toSeries = (points: IndicatorPoint[]) => points.map((p) => [p.date, p.value]);

function selicOption(data: IndicatorsData) {
  return {
    grid: { left: 8, right: 16, top: 24, bottom: 8, containLabel: true },
    xAxis: timeAxis(),
    yAxis: {
      type: "value" as const,
      scale: true,
      ...axisStyle(),
      axisLabel: { color: "#64748b", fontSize: 11, formatter: (v: number) => `${fmtNum(v)}%` },
    },
    tooltip: tooltip((params) => {
      const p = (params as { value: [string, number] }[])[0];
      const date = new Date(`${p.value[0]}T12:00:00`).toLocaleDateString("pt-BR");
      return `Selic meta<br/><strong>${fmtNum(p.value[1])}% ao ano</strong> · ${date}`;
    }),
    series: [
      {
        name: "Selic meta",
        type: "line" as const,
        step: "end" as const,
        symbol: "none",
        lineStyle: { width: 3, color: BLUE },
        areaStyle: { color: "rgba(11,61,145,0.10)" },
        data: toSeries(data.selicSeries),
      },
    ],
  };
}

function ipcaOption(data: IndicatorsData) {
  return {
    grid: { left: 8, right: 8, top: 36, bottom: 8, containLabel: true },
    legend: {
      top: 0,
      right: 0,
      textStyle: { color: "#475569", fontSize: 11, fontWeight: 700 },
      icon: "roundRect",
    },
    xAxis: timeAxis(),
    yAxis: [
      {
        type: "value" as const,
        scale: true,
        ...axisStyle(),
        axisLabel: { color: "#64748b", fontSize: 11, formatter: (v: number) => `${fmtNum(v)}%` },
      },
      {
        type: "value" as const,
        ...axisStyle(),
        splitLine: { show: false },
        axisLabel: { color: "#94a3b8", fontSize: 11, formatter: (v: number) => `${fmtNum(v)}%` },
      },
    ],
    tooltip: tooltip((params) => {
      const list = params as { seriesName: string; value: [string, number] }[];
      const date = new Date(`${list[0].value[0]}T12:00:00`).toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric",
      });
      const lines = list.map(
        (p) => `${p.seriesName}: <strong>${fmtNum(p.value[1])}%</strong>`,
      );
      return `${date}<br/>${lines.join("<br/>")}`;
    }),
    series: [
      {
        name: "IPCA acumulado 12 meses",
        type: "line" as const,
        smooth: true,
        symbol: "circle",
        symbolSize: 6,
        lineStyle: { width: 3, color: GREEN },
        itemStyle: { color: GREEN },
        areaStyle: { color: "rgba(5,150,105,0.12)" },
        data: toSeries(data.ipca12Series),
      },
      {
        name: "IPCA do mês",
        type: "bar" as const,
        yAxisIndex: 1,
        barMaxWidth: 18,
        itemStyle: { color: "rgba(11,61,145,0.45)", borderRadius: [3, 3, 0, 0] },
        data: toSeries(data.ipcaMonthSeries),
      },
    ],
  };
}

function usdOption(data: IndicatorsData) {
  return {
    grid: { left: 8, right: 16, top: 24, bottom: 8, containLabel: true },
    xAxis: timeAxis(),
    yAxis: {
      type: "value" as const,
      scale: true,
      ...axisStyle(),
      axisLabel: {
        color: "#64748b",
        fontSize: 11,
        formatter: (v: number) => `R$ ${fmtNum(v)}`,
      },
    },
    tooltip: tooltip((params) => {
      const p = (params as { value: [string, number] }[])[0];
      const date = new Date(`${p.value[0]}T12:00:00`).toLocaleDateString("pt-BR");
      return `Dólar PTAX (venda)<br/><strong>R$ ${fmtNum(p.value[1], 4)}</strong> · ${date}`;
    }),
    series: [
      {
        name: "Dólar PTAX",
        type: "line" as const,
        symbol: "none",
        lineStyle: { width: 2.5, color: NAVY },
        areaStyle: { color: "rgba(7,27,58,0.08)" },
        data: toSeries(data.usdSeries),
      },
    ],
  };
}

function Chart({ title, subtitle, option }: { title: string; subtitle: string; option: object }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let chart: { dispose: () => void; resize: () => void } | undefined;
    let observer: ResizeObserver | undefined;

    (async () => {
      const [core, charts, components, renderers] = await Promise.all([
        import("echarts/core"),
        import("echarts/charts"),
        import("echarts/components"),
        import("echarts/renderers"),
      ]);
      if (disposed || !ref.current) return;
      core.use([
        charts.LineChart,
        charts.BarChart,
        components.GridComponent,
        components.TooltipComponent,
        components.LegendComponent,
        renderers.CanvasRenderer,
      ]);
      const instance = core.init(ref.current);
      chart = instance;
      instance.setOption(option as Parameters<typeof instance.setOption>[0]);
      observer = new ResizeObserver(() => instance.resize());
      observer.observe(ref.current);
    })().catch(() => {
      /* gráfico é enfeite: os valores em texto continuam na página */
    });

    return () => {
      disposed = true;
      observer?.disconnect();
      chart?.dispose();
    };
  }, [option]);

  return (
    <figure className="border p-5">
      <figcaption>
        <h3 className="text-xl font-black">{title}</h3>
        <p className="mt-0.5 text-sm font-semibold text-slate-500">{subtitle}</p>
      </figcaption>
      <div ref={ref} className="mt-3 h-72 w-full" role="img" aria-label={title} />
    </figure>
  );
}

export function PortalIndicadoresCharts({ data }: { data: IndicatorsData }) {
  return (
    <div className="grid gap-6">
      <Chart
        title="Taxa Selic meta — últimos 12 meses"
        subtitle="Meta definida pelo Copom, em % ao ano (SGS 432, Banco Central)"
        option={selicOption(data)}
      />
      <Chart
        title="IPCA acumulado em 12 meses e variação do mês"
        subtitle="Inflação oficial medida pelo IBGE, divulgada no SGS 13522 e 433 (Banco Central)"
        option={ipcaOption(data)}
      />
      <Chart
        title="Dólar PTAX (venda) — últimos 12 meses"
        subtitle="Cotação oficial de fechamento do Banco Central, última de cada dia"
        option={usdOption(data)}
      />
    </div>
  );
}
