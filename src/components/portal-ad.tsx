// Espaço de anúncios do portal (pedido do Diogo, 19/12/2026): pronto para
// Google AdSense via variáveis de ambiente na Vercel:
//   VITE_ADSENSE_CLIENT = ca-pub-XXXXXXXXXXXXXXXX
//   VITE_ADSENSE_SLOT_TOP / VITE_ADSENSE_SLOT_MID = IDs dos blocos
// Sem publisher ID configurado, mostra house-ad discreto da EmitaGo no
// mesmo espaço (altura reservada, sem pulo de layout). Passo a passo de
// ativação em docs/portal-setup.md. Nunca inventar publisher ID.
import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";

const CLIENT = import.meta.env.VITE_ADSENSE_CLIENT as string | undefined;
const SLOTS: Record<string, string | undefined> = {
  top: import.meta.env.VITE_ADSENSE_SLOT_TOP as string | undefined,
  mid: import.meta.env.VITE_ADSENSE_SLOT_MID as string | undefined,
};

declare global { interface Window { adsbygoogle?: unknown[] } }

export function PortalAd({ slot }: { slot: "top" | "mid" }) {
  const slotId = SLOTS[slot];
  const pushed = useRef(false);

  useEffect(() => {
    if (!CLIENT || !slotId || pushed.current) return;
    pushed.current = true;
    if (!document.querySelector('script[src*="adsbygoogle"]')) {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}`;
      s.crossOrigin = "anonymous";
      document.head.appendChild(s);
    }
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch { /* AdSense ainda carregando */ }
  }, [slotId]);

  // Sem AdSense aprovado/configurado, não exibir espaço "Publicidade" vazio
  // (correção AdSense 27/12/2026: inventário vazio pesa como baixo valor).
  if (!CLIENT || !slotId) return null;

  return (
    <div className="my-6" aria-label="Publicidade">
      <p className="mb-1 text-center text-[10px] font-bold uppercase tracking-[.25em] text-slate-400">Publicidade</p>
      <div className="mx-auto flex min-h-[90px] max-w-4xl items-center justify-center overflow-hidden md:min-h-[110px]">
        {CLIENT && slotId ? (
          <ins className="adsbygoogle block w-full" style={{ display: "block" }}
            data-ad-client={CLIENT} data-ad-slot={slotId}
            data-ad-format="auto" data-full-width-responsive="true" />
        ) : (
          <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 bg-[#071b3a] px-6 py-5 text-center text-white">
            <p className="text-lg font-black">Emita nota fiscal por <span className="text-emerald-400">R$ 60/CNPJ/mês</span>, sem fidelidade</p>
            <span className="flex gap-2">
              <Link to="/planos" className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-black text-[#071b3a]">Conhecer planos</Link>
              <a href="https://wa.me/5554991193146?text=Ol%C3%A1!%20Quero%20conhecer%20o%20emissor%20EmitaGo."
                target="_blank" rel="noreferrer"
                className="rounded-full border border-white/40 px-4 py-2 text-sm font-black text-white">Chamar no WhatsApp</a>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
