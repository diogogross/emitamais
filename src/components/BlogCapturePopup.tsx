import { useEffect, useState } from "react";
import { Gift, X, MessageCircle } from "lucide-react";

const STORAGE_KEY = "ef_blog_capture_v1";
const SUPPRESS_DAYS = 30;

function recentlySeen(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const ts = Number(raw);
    return Number.isFinite(ts) && Date.now() - ts < SUPPRESS_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {}
}

export function BlogCapturePopup() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.location.pathname.startsWith("/blog/")) return;
    if (recentlySeen()) return;

    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      setOpen(true);
    };

    const timer = setTimeout(show, 25000);
    const onScroll = () => {
      const scrolled = window.scrollY + window.innerHeight;
      const total = document.documentElement.scrollHeight;
      if (total > 0 && scrolled / total > 0.5) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const close = () => {
    markSeen();
    setOpen(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (name.trim().length < 2 || digits.length < 10) return;
    markSeen();
    const text = encodeURIComponent(
      `Olá, sou ${name.trim()}! Quero receber grátis o checklist "Emitir nota sem erro". Meu WhatsApp é ${phone.trim()}.`,
    );
    window.open(`https://wa.me/5554991193146?text=${text}`, "_blank", "noopener,noreferrer");
    setSent(true);
    setTimeout(() => setOpen(false), 4000);
  };

  if (!open) return null;

  return (
    <div className="fixed bottom-5 left-5 z-[80] w-[calc(100vw-2.5rem)] max-w-sm print:hidden">
      <div className="rounded-2xl bg-[oklch(0.18_0.08_295)]/95 backdrop-blur-xl ring-1 ring-white/15 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] overflow-hidden">
        <div className="p-5">
          <div className="flex items-start gap-3">
            <div className="shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br from-[oklch(0.68_0.22_300)] to-[oklch(0.82_0.18_75)] flex items-center justify-center shadow-lg">
              <Gift className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-display text-lg font-semibold leading-snug">
                Checklist grátis: emitir nota sem erro
              </h3>
              <p className="mt-1 text-sm text-white/75 leading-relaxed">
                Receba no seu WhatsApp o passo a passo pra não ter nota rejeitada — e conheça o emissor que faz isso em segundos.
              </p>
            </div>
            <button
              onClick={close}
              aria-label="Fechar"
              className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {sent ? (
            <p className="mt-4 text-sm text-white/85 leading-relaxed">
              Pronto! Abrimos o WhatsApp pra você — é só enviar a mensagem que a gente te manda o checklist. ✅
            </p>
          ) : (
            <form onSubmit={submit} className="mt-4 space-y-2">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome"
                autoComplete="name"
                className="w-full rounded-lg bg-white/10 ring-1 ring-white/15 px-3 py-2.5 text-sm text-white placeholder:text-white/50 outline-none focus:ring-2 focus:ring-[oklch(0.82_0.18_75)]"
              />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Seu WhatsApp (DDD + número)"
                autoComplete="tel"
                inputMode="tel"
                className="w-full rounded-lg bg-white/10 ring-1 ring-white/15 px-3 py-2.5 text-sm text-white placeholder:text-white/50 outline-none focus:ring-2 focus:ring-[oklch(0.82_0.18_75)]"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[oklch(0.82_0.18_75)] to-[oklch(0.75_0.20_45)] text-[oklch(0.2_0.05_60)] font-semibold text-sm hover:brightness-105 transition shadow-lg"
              >
                <MessageCircle className="w-4 h-4" /> Quero receber grátis
              </button>
              <button
                type="button"
                onClick={close}
                className="w-full text-center text-xs text-white/60 hover:text-white transition py-1"
              >
                Agora não
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
