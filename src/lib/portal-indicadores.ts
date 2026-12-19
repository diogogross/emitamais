// Indicadores oficiais do portal (Leva 2, 19/12/2026): Selic, IPCA, CDI e
// câmbio PTAX direto das APIs públicas do Banco Central, sem chave, buscados
// no navegador do visitante. Zero carga no Supabase: nada aqui toca o banco
// do portal — é fetch público + cache local (localStorage, TTL de 6h).
// Regra de ouro: nunca número inventado. Sem dado da API e sem cache, o
// bloco some da página; com cache vencido e API fora do ar, mostra o último
// valor real com a data/hora da consulta.
//
// Endpoints conferidos com curl em 19/12/2026 (todos HTTP 200, CORS *):
// - SGS 432 (Selic meta, % a.a.) por período: o "ultimos" dessa série traz
//   datas futuras, então usamos dataInicial/dataFinal com fim = hoje.
// - SGS 433 (IPCA variação mensal) e 13522 (IPCA acumulado 12 meses).
// - SGS 4389 (CDI, % a.a.) — vem em ordem decrescente; pegamos a maior data.
// - PTAX OData CotacaoMoedaPeriodo (USD/EUR): cotação de venda oficial.

export type IndicatorPoint = { date: string; value: number }; // date ISO yyyy-mm-dd
export type IndicatorValue = { value: number; date: string; time?: string };

export type IndicatorsData = {
  fetchedAt: number;
  selic: IndicatorValue;
  selicSeries: IndicatorPoint[];
  ipcaMonth: IndicatorValue;
  ipca12: IndicatorValue;
  ipcaMonthSeries: IndicatorPoint[];
  ipca12Series: IndicatorPoint[];
  cdi: IndicatorValue;
  usd: IndicatorValue;
  eur: IndicatorValue;
  usdSeries: IndicatorPoint[];
};

const CACHE_KEY = "emitago-indicadores-v1";
const TTL_MS = 6 * 60 * 60 * 1000;

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const brDate = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
const usDate = (d: Date) => `${pad(d.getMonth() + 1)}-${pad(d.getDate())}-${d.getFullYear()}`;

// "19/12/2026" (SGS) -> "2026-12-19"
function sgsDateToIso(data: string): string {
  const [dd, mm, yyyy] = data.split("/");
  return `${yyyy}-${mm}-${dd}`;
}

type SgsRow = { data: string; valor: string };

async function fetchSgs(url: string): Promise<IndicatorPoint[]> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`SGS ${res.status}`);
  const rows = (await res.json()) as SgsRow[];
  if (!Array.isArray(rows) || !rows.length) throw new Error("SGS vazio");
  return rows
    .map((r) => ({ date: sgsDateToIso(r.data), value: Number(r.valor) }))
    .filter((p) => Number.isFinite(p.value))
    .sort((a, b) => a.date.localeCompare(b.date));
}

const sgsUltimos = (serie: number, n: number) =>
  fetchSgs(`https://api.bcb.gov.br/dados/serie/bcdata.sgs.${serie}/dados/ultimos/${n}?formato=json`);

const sgsPeriodo = (serie: number, from: Date, to: Date) =>
  fetchSgs(
    `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${serie}/dados?formato=json&dataInicial=${brDate(from)}&dataFinal=${brDate(to)}`,
  );

type PtaxRow = { cotacaoVenda: number; dataHoraCotacao: string };

async function fetchPtax(moeda: "USD" | "EUR", from: Date, to: Date): Promise<PtaxRow[]> {
  const url =
    `https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoMoedaPeriodo` +
    `(moeda=@moeda,dataInicial=@dataInicial,dataFinalCotacao=@dataFinalCotacao)` +
    `?@moeda='${moeda}'&@dataInicial='${usDate(from)}'&@dataFinalCotacao='${usDate(to)}'` +
    `&$format=json&$select=cotacaoVenda,dataHoraCotacao`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`PTAX ${res.status}`);
  const json = (await res.json()) as { value?: PtaxRow[] };
  if (!json.value?.length) throw new Error("PTAX vazio");
  return json.value;
}

// PTAX publica várias cotações por dia; para a série vale a última do dia.
function ptaxDailySeries(rows: PtaxRow[]): IndicatorPoint[] {
  const byDay = new Map<string, IndicatorPoint>();
  for (const r of rows) {
    const date = r.dataHoraCotacao.slice(0, 10);
    byDay.set(date, { date, value: r.cotacaoVenda });
  }
  return [...byDay.values()].sort((a, b) => a.date.localeCompare(b.date));
}

function ptaxLatest(rows: PtaxRow[]): IndicatorValue {
  const last = rows.reduce((a, b) => (a.dataHoraCotacao >= b.dataHoraCotacao ? a : b));
  return {
    value: last.cotacaoVenda,
    date: last.dataHoraCotacao.slice(0, 10),
    time: last.dataHoraCotacao.slice(11, 16),
  };
}

// Selic diária por 12 meses são ~366 pontos; para o gráfico em degrau basta
// guardar os dias de mudança + um ponto por semana (cache bem mais leve).
function slimStepSeries(points: IndicatorPoint[]): IndicatorPoint[] {
  const out: IndicatorPoint[] = [];
  for (const p of points) {
    const prev = out[out.length - 1];
    if (!prev || prev.value !== p.value || Date.parse(p.date) - Date.parse(prev.date) >= 7 * 864e5) {
      out.push(p);
    }
  }
  const last = points[points.length - 1];
  if (out[out.length - 1]?.date !== last.date) out.push(last);
  return out;
}

async function loadFromBcb(): Promise<IndicatorsData> {
  const today = new Date();
  const yearAgo = new Date(today.getTime() - 365 * 864e5);
  const twoWeeksAgo = new Date(today.getTime() - 14 * 864e5);

  const [selicDaily, ipcaMonthSeries, ipca12Series, cdiSeries, usdRows, eurRows] =
    await Promise.all([
      sgsPeriodo(432, yearAgo, today),
      sgsUltimos(433, 13),
      sgsUltimos(13522, 13),
      sgsUltimos(4389, 5),
      fetchPtax("USD", yearAgo, today),
      fetchPtax("EUR", twoWeeksAgo, today),
    ]);

  const lastOf = (s: IndicatorPoint[]): IndicatorValue => {
    const p = s[s.length - 1];
    return { value: p.value, date: p.date };
  };

  return {
    fetchedAt: Date.now(),
    selic: lastOf(selicDaily),
    selicSeries: slimStepSeries(selicDaily),
    ipcaMonth: lastOf(ipcaMonthSeries),
    ipca12: lastOf(ipca12Series),
    ipcaMonthSeries,
    ipca12Series,
    cdi: lastOf(cdiSeries),
    usd: ptaxLatest(usdRows),
    eur: ptaxLatest(eurRows),
    usdSeries: ptaxDailySeries(usdRows),
  };
}

function readCache(): IndicatorsData | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as IndicatorsData;
    return parsed?.fetchedAt && parsed.selic ? parsed : null;
  } catch {
    return null;
  }
}

export type IndicatorsResult = { data: IndicatorsData; stale: boolean };

// Cache fresco (<6h) nem chama a API. Cache vencido: tenta atualizar e, se a
// API cair, devolve o último valor real marcado como desatualizado. Sem
// cache e sem API: null (a UI oculta o bloco — nunca inventa número).
export async function loadIndicators(): Promise<IndicatorsResult | null> {
  const cached = readCache();
  if (cached && Date.now() - cached.fetchedAt < TTL_MS) {
    return { data: cached, stale: false };
  }
  try {
    const data = await loadFromBcb();
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch {
      /* sem espaço no cache: segue com o dado em memória */
    }
    return { data, stale: false };
  } catch {
    return cached ? { data: cached, stale: true } : null;
  }
}

export const fmtPct = (v: number, digits = 2) =>
  `${v.toLocaleString("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits })}%`;

export const fmtBrl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// "2026-11-01" -> "nov/2026" (mês de referência do IPCA)
export const fmtMonthRef = (dateIso: string) =>
  new Date(`${dateIso}T12:00:00`).toLocaleDateString("pt-BR", { month: "short", year: "numeric" });

// "2026-12-18" -> "18/12/2026"
export const fmtDateBr = (dateIso: string) => {
  const [yyyy, mm, dd] = dateIso.split("-");
  return `${dd}/${mm}/${yyyy}`;
};

export const fmtFetchedAt = (ts: number) =>
  new Date(ts).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
