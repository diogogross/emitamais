import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { searchPortal } from "@/lib/portal-search";

// Campo de busca instantânea do portal: resultados enquanto digita,
// sobre o índice estático (sem banco/rede). Teclado: setas + Enter, Esc fecha.
export function PortalSearch({ variant }: { variant: "header" | "mobile" }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const results = useMemo(() => searchPortal(query), [query]);
  const show = open && query.trim().length >= 2;

  useEffect(() => { setActive(0); }, [query]);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const go = (href: string, external?: boolean) => {
    setOpen(false);
    if (external) window.open(href, "_blank", "noopener");
    else window.location.href = href;
  };

  return (
    <div ref={boxRef} className={variant === "header"
      ? "relative ml-auto hidden w-full max-w-md md:block"
      : "relative mt-4 md:hidden"}>
      <label className={variant === "header"
        ? "flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-slate-700"
        : "flex items-center gap-2 rounded-full border px-4 py-3"}>
        <Search className="h-5 w-5 shrink-0" />
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
            else if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
            else if (e.key === "Enter" && results[active]) go(results[active].href, results[active].external);
          }}
          placeholder="Buscar notícia, ferramenta ou profissão"
          aria-label="Buscar no portal EmitaGo"
          className="w-full bg-transparent text-sm outline-none"
        />
        {query && (
          <button type="button" aria-label="Limpar busca" onClick={() => setQuery("")}>
            <X className="h-4 w-4" />
          </button>
        )}
      </label>
      {show && (
        <div className="absolute inset-x-0 top-full z-40 mt-2 max-h-[70vh] overflow-y-auto rounded-2xl border bg-white text-left shadow-2xl">
          {results.length ? results.map((r, i) => (
            <a
              key={`${r.kind}-${r.href}-${r.title}`}
              href={r.href}
              {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onMouseEnter={() => setActive(i)}
              className={`block border-b px-4 py-3 last:border-b-0 ${i === active ? "bg-emerald-50" : ""}`}
            >
              <span className="text-[11px] font-black uppercase tracking-widest text-emerald-700">
                {r.kind}{r.external && <ArrowUpRight className="inline h-3 w-3" />}
              </span>
              <span className="block font-bold leading-snug text-slate-950">{r.title}</span>
              <span className="mt-0.5 line-clamp-2 block text-sm text-slate-600">{r.desc}</span>
            </a>
          )) : (
            <p className="px-4 py-4 text-sm text-slate-600">
              Nada encontrado para “{query}”. Tente “MEI”, “NF-e”, “CFOP” ou sua profissão.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
