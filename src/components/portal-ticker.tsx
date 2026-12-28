// Faixa de cotações estilo portal de notícias (pedido do Diogo, 19/12/2026):
// ações rolando + dólar/euro fixos ("travados") com valores atuais.
// Fontes gratuitas sem chave, com CORS: AwesomeAPI (câmbio) e brapi.dev
// /quote/list (ações; o /quote/<ticker> exige token, a lista não).
// Cache de 5 min; se a fonte cair, mostra o último valor com horário;
// sem nenhum valor, a faixa some — nunca número inventado.
import { useEffect, useState } from "react";

type Quote = { label: string; value: number; pct: number };
type Data = { stocks: Quote[]; usd?: Quote; eur?: Quote; at: number };

const WANTED = ["PETR4", "VALE3", "ITUB4", "BBDC4", "B3SA3", "WEGE3", "ABEV3"];
const CACHE_KEY = "emitago-cotacoes-v1";
const TTL = 5 * 60 * 1000;
const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const pctFmt = (v: number) => `${v >= 0 ? "▲" : "▼"} ${Math.abs(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;

async function load(): Promise<Data> {
  const [fx, st] = await Promise.allSettled([
    fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL").then(r => r.json()),
    fetch("https://brapi.dev/api/quote/list?sortBy=volume&sortOrder=desc&limit=100").then(r => r.json()),
  ]);
  const data: Data = { stocks: [], at: Date.now() };
  if (fx.status === "fulfilled") {
    const u = fx.value?.USDBRL, e = fx.value?.EURBRL;
    if (u) data.usd = { label: "USD", value: +u.bid, pct: +u.pctChange };
    if (e) data.eur = { label: "EUR", value: +e.bid, pct: +e.pctChange };
  }
  if (st.status === "fulfilled" && Array.isArray(st.value?.stocks)) {
    const by = new Map(st.value.stocks.map((s: any) => [s.stock, s]));
    data.stocks = WANTED.filter(t => by.has(t)).map(t => {
      const s: any = by.get(t);
      return { label: t, value: +s.close, pct: +s.change };
    });
  }
  if (!data.stocks.length && !data.usd) throw new Error("sem cotações");
  return data;
}

function Item({ q, fixed = false }: { q: Quote; fixed?: boolean }) {
  const up = q.pct >= 0;
  return (
    <span className={`inline-flex items-baseline gap-1.5 whitespace-nowrap text-[13px] ${fixed ? "" : "mx-5"}`}>
      <strong className="font-black text-slate-900">{q.label}</strong>
      <span className="font-semibold text-slate-700">{brl(q.value)}</span>
      <span className={`font-bold ${up ? "text-emerald-600" : "text-red-600"}`}>{pctFmt(q.pct)}</span>
    </span>
  );
}

export function PortalTicker() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    const cached = (() => {
      try { const c = JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); return c?.at ? (c as Data) : null; }
      catch { return null; }
    })();
    if (cached) setData(cached);
    const refresh = () => load()
      .then(d => { if (!alive) return; setData(d); setFailed(false); try { localStorage.setItem(CACHE_KEY, JSON.stringify(d)); } catch { /* sem cache */ } })
      .catch(() => { if (alive && !cached) setFailed(true); });
    if (!cached || Date.now() - cached.at > TTL) refresh();
    const id = setInterval(refresh, TTL);
    return () => { alive = false; clearInterval(id); };
  }, []);

  if (failed && !data) return null;
  const time = data ? new Date(data.at).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : null;

  return (
    <div className="border-b border-slate-200 bg-white" aria-label="Cotações do mercado">
      <style>{`@keyframes emitago-ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        .emitago-ticker-track{animation:emitago-ticker 45s linear infinite}
        .emitago-ticker-track:hover{animation-play-state:paused}
        @media (prefers-reduced-motion: reduce){.emitago-ticker-track{animation:none}}`}</style>
      <div className="mx-auto flex h-9 max-w-7xl items-center px-4 sm:px-6">
        <span className="mr-3 shrink-0 text-[11px] font-black uppercase tracking-widest text-emerald-700">Mercado</span>
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)]">
          {data?.stocks.length ? (
            <div className="emitago-ticker-track flex w-max items-center">
              {[0, 1].map(copy => (
                <span key={copy} aria-hidden={copy === 1} className="flex items-center">
                  {data.stocks.map(q => <Item key={`${copy}-${q.label}`} q={q} />)}
                </span>
              ))}
            </div>
          ) : <span className="text-[13px] text-slate-500">Carregando cotações…</span>}
        </div>
        {(data?.usd || data?.eur) && (
          <div className="ml-3 flex shrink-0 items-center gap-4 border-l border-slate-200 bg-white pl-3">
            {data.usd && <span className="hidden sm:inline-flex"><Item q={data.usd} fixed /></span>}
            {data.usd && <span className="sm:hidden"><Item q={{ ...data.usd, label: "US$" }} fixed /></span>}
            {data.eur && <span className="hidden md:inline-flex"><Item q={data.eur} fixed /></span>}
            {time && <span className="hidden text-[11px] text-slate-400 lg:inline" title="Horário da última atualização">{time}</span>}
          </div>
        )}
      </div>
    </div>
  );
}
