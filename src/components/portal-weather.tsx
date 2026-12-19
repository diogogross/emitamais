// Previsão do tempo abaixo de "Mais lidas" (pedido do Diogo, 19/12/2026).
// Localização da pessoa: primeiro fallback silencioso por IP (ipwho.is),
// botão "usar minha localização" pede a permissão do navegador só ao clicar.
// Clima: Open-Meteo (grátis, sem chave). Cidade por GPS: BigDataCloud free.
import { useEffect, useState } from "react";
import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, MapPin, Sun } from "lucide-react";

type Weather = {
  city: string; temp: number; code: number;
  days: { date: string; min: number; max: number; code: number }[];
};

const LABEL: Record<number, string> = {
  0: "Céu limpo", 1: "Quase limpo", 2: "Parcialmente nublado", 3: "Nublado",
  45: "Nevoeiro", 48: "Nevoeiro", 51: "Garoa leve", 53: "Garoa", 55: "Garoa forte",
  61: "Chuva leve", 63: "Chuva", 65: "Chuva forte", 66: "Chuva gelada", 67: "Chuva gelada",
  71: "Neve leve", 73: "Neve", 75: "Neve forte", 77: "Neve",
  80: "Pancadas leves", 81: "Pancadas de chuva", 82: "Pancadas fortes",
  85: "Neve", 86: "Neve", 95: "Trovoada", 96: "Trovoada com granizo", 99: "Trovoada com granizo",
};
function Icon({ code, className = "h-8 w-8" }: { code: number; className?: string }) {
  if (code === 0 || code === 1) return <Sun className={`${className} text-amber-500`} />;
  if (code === 45 || code === 48) return <CloudFog className={`${className} text-slate-400`} />;
  if (code >= 95) return <CloudLightning className={`${className} text-amber-600`} />;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return <CloudSnow className={`${className} text-sky-400`} />;
  if (code >= 51) return <CloudRain className={`${className} text-sky-600`} />;
  return <Cloud className={`${className} text-slate-400`} />;
}

async function fetchWeather(lat: number, lon: number, city: string): Promise<Weather> {
  const r = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code` +
    `&timezone=auto&forecast_days=4`);
  const j = await r.json();
  return {
    city,
    temp: Math.round(j.current.temperature_2m),
    code: j.current.weather_code,
    days: j.daily.time.map((date: string, i: number) => ({
      date, min: Math.round(j.daily.temperature_2m_min[i]),
      max: Math.round(j.daily.temperature_2m_max[i]), code: j.daily.weather_code[i],
    })),
  };
}

export function PortalWeather() {
  const [w, setW] = useState<Weather | null>(null);
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const ip = await fetch("https://ipwho.is/").then(r => r.json());
        if (ip?.success && ip.latitude) {
          const data = await fetchWeather(ip.latitude, ip.longitude, ip.city || "Sua cidade");
          if (alive) setW(data);
          return;
        }
        throw new Error("sem IP");
      } catch {
        try {
          const data = await fetchWeather(-23.55, -46.63, "São Paulo");
          if (alive) setW(data);
        } catch { /* quadro some sem quebrar a página */ }
      }
    })();
    return () => { alive = false; };
  }, []);

  const useMyLocation = () => {
    if (!navigator.geolocation) return;
    setAsking(true);
    navigator.geolocation.getCurrentPosition(async pos => {
      try {
        const { latitude: lat, longitude: lon } = pos.coords;
        let city = "Sua localização";
        try {
          const g = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=pt`).then(r => r.json());
          city = g.city || g.locality || city;
        } catch { /* mantém genérico */ }
        setW(await fetchWeather(lat, lon, city));
      } catch { /* mantém o fallback */ }
      setAsking(false);
    }, () => setAsking(false), { timeout: 10000 });
  };

  if (!w) return null;
  const weekday = (iso: string) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");

  return (
    <section aria-label="Previsão do tempo" className="mt-6 border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-black uppercase tracking-widest text-slate-700">Previsão do tempo</h3>
        <button onClick={useMyLocation} disabled={asking}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#0b3d91] hover:underline disabled:opacity-50">
          <MapPin className="h-3.5 w-3.5" />{asking ? "Localizando…" : "Usar minha localização"}
        </button>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <Icon code={w.code} className="h-11 w-11" />
        <div>
          <p className="text-3xl font-black leading-none">{w.temp}°C</p>
          <p className="mt-1 text-sm font-semibold text-slate-600">{w.city} · {LABEL[w.code] ?? "Tempo variável"}</p>
        </div>
        {w.days[0] && <p className="ml-auto text-right text-sm text-slate-500">Hoje<br /><strong className="text-slate-800">{w.days[0].min}° / {w.days[0].max}°</strong></p>}
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-200 pt-3 text-center">
        {w.days.slice(1, 4).map(d => (
          <li key={d.date} className="flex flex-col items-center gap-0.5">
            <span className="text-xs font-bold uppercase text-slate-500">{weekday(d.date)}</span>
            <Icon code={d.code} className="h-5 w-5" />
            <span className="text-xs font-semibold text-slate-700">{d.min}° / {d.max}°</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
