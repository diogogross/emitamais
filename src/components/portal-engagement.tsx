import { useEffect, useState } from "react";
import { Bell, Bookmark, BookmarkCheck, Download, Mail, MessageCircle, ThumbsUp, X } from "lucide-react";
import { registerPortalServiceWorker } from "@/lib/portal-pwa";

// Engajamento do portal SEM banco (Leva 4, 19/12/2026 — regra Supabase
// mínimo do Diogo): reação, salvar matéria, enquete e dispensa do convite
// de instalação vivem só no localStorage deste aparelho. Nada é gravado no
// Supabase e nenhum total global é inventado/exibido.

const KEYS = {
  reactions: "emitago_portal_reactions_v1",
  saved: "emitago_portal_saved_v1",
  poll: "emitago_portal_poll_v1",
  installDismissed: "emitago_portal_install_dismissed_v1",
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* armazenamento cheio/bloqueado: engajamento é opcional */
  }
}

export type SavedArticle = { slug: string; title: string; savedAt: number };

/* ---------- Instalar app (PWA) ---------- */

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function PortalInstallButton() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    registerPortalServiceWorker();
    if (readJson<boolean>(KEYS.installDismissed, false)) return;
    if (window.matchMedia("(display-mode: standalone)").matches) return;
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPromptEvent(e as BeforeInstallPromptEvent);
      setVisible(true);
    };
    const onInstalled = () => setVisible(false);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!visible || !promptEvent) return null;

  const dismiss = () => {
    writeJson(KEYS.installDismissed, true);
    setVisible(false);
  };
  const install = async () => {
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice.catch(() => null);
    if (choice?.outcome === "dismissed") writeJson(KEYS.installDismissed, true);
    setVisible(false);
    setPromptEvent(null);
  };

  return (
    <div className="flex flex-wrap items-center gap-3 border border-emerald-200 bg-emerald-50 px-4 py-3" role="region" aria-label="Instalar o app do portal">
      <Download className="h-5 w-5 shrink-0 text-emerald-800" aria-hidden />
      <p className="min-w-0 flex-1 text-sm font-semibold text-emerald-950">
        Instale o <strong>EmitaGo Portal</strong> neste aparelho e abra as notícias fiscais como app.
      </p>
      <button type="button" onClick={install} className="bg-emerald-500 px-4 py-2 text-sm font-black text-[#071b3a]">
        Instalar app
      </button>
      <button type="button" onClick={dismiss} aria-label="Agora não, não mostrar de novo neste aparelho" className="p-1 text-emerald-900">
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}

/* ---------- Reação + salvar matéria (só neste aparelho) ---------- */

export function ArticleReactions({ slug, title }: { slug: string; title: string }) {
  const [useful, setUseful] = useState(false);
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reactions = readJson<Record<string, boolean>>(KEYS.reactions, {});
    const savedList = readJson<SavedArticle[]>(KEYS.saved, []);
    setUseful(Boolean(reactions[slug]));
    setSaved(savedList.some((s) => s.slug === slug));
    setReady(true);
  }, [slug]);

  const toggleUseful = () => {
    const reactions = readJson<Record<string, boolean>>(KEYS.reactions, {});
    if (reactions[slug]) delete reactions[slug];
    else reactions[slug] = true;
    writeJson(KEYS.reactions, reactions);
    setUseful(Boolean(reactions[slug]));
  };
  const toggleSaved = () => {
    const savedList = readJson<SavedArticle[]>(KEYS.saved, []);
    const next = savedList.some((s) => s.slug === slug)
      ? savedList.filter((s) => s.slug !== slug)
      : [{ slug, title, savedAt: Date.now() }, ...savedList].slice(0, 100);
    writeJson(KEYS.saved, next);
    setSaved(next.some((s) => s.slug === slug));
  };

  const btn =
    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition";
  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="Sua reação a esta matéria">
      <button
        type="button"
        onClick={toggleUseful}
        aria-pressed={useful}
        disabled={!ready}
        className={`${btn} ${useful ? "border-emerald-600 bg-emerald-500 text-[#071b3a]" : "border-slate-300 bg-white text-slate-800 hover:border-emerald-600"}`}
      >
        <ThumbsUp className="h-4 w-4" /> {useful ? "Você achou útil" : "Foi útil"}
      </button>
      <button
        type="button"
        onClick={toggleSaved}
        aria-pressed={saved}
        disabled={!ready}
        className={`${btn} ${saved ? "border-[#071b3a] bg-[#071b3a] text-white" : "border-slate-300 bg-white text-slate-800 hover:border-[#071b3a]"}`}
      >
        {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
        {saved ? "Matéria salva" : "Salvar matéria"}
      </button>
      <span className="text-xs font-semibold text-slate-500">Guardado só neste aparelho, sem cadastro.</span>
    </div>
  );
}

export function SavedArticles() {
  const [items, setItems] = useState<SavedArticle[]>([]);
  useEffect(() => {
    setItems(readJson<SavedArticle[]>(KEYS.saved, []));
  }, []);
  if (!items.length) return null;
  const remove = (slug: string) => {
    const next = items.filter((s) => s.slug !== slug);
    writeJson(KEYS.saved, next);
    setItems(next);
  };
  return (
    <section className="border-b py-8" aria-label="Matérias salvas neste aparelho">
      <p className="text-sm font-black uppercase tracking-widest text-emerald-700">Salvas por você</p>
      <h2 className="text-2xl font-black">Suas matérias salvas neste aparelho</h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {items.slice(0, 8).map((s) => (
          <li key={s.slug} className="flex items-start gap-3 border p-4">
            <BookmarkCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden />
            <a href={`/blog/${s.slug}`} className="min-w-0 flex-1 font-bold leading-snug hover:text-[#0b3d91]">
              {s.title}
            </a>
            <button type="button" onClick={() => remove(s.slug)} aria-label={`Remover "${s.title}" das salvas`} className="shrink-0 p-1 text-slate-500">
              <X className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Enquete leve (só neste aparelho, sem total inventado) ---------- */

const POLL_ID = "pauta-2026-12";
const POLL_OPTIONS = [
  { id: "mei", label: "MEI e DAS" },
  { id: "reforma", label: "Reforma Tributária (IBS/CBS)" },
  { id: "rejeicoes", label: "Rejeições e erros da SEFAZ" },
  { id: "transporte", label: "CT-e, MDF-e e CIOT" },
] as const;

export function PortalPoll() {
  const [choice, setChoice] = useState<string | null>(null);
  useEffect(() => {
    const votes = readJson<Record<string, string>>(KEYS.poll, {});
    setChoice(votes[POLL_ID] ?? null);
  }, []);
  const vote = (id: string) => {
    const votes = readJson<Record<string, string>>(KEYS.poll, {});
    votes[POLL_ID] = id;
    writeJson(KEYS.poll, votes);
    setChoice(id);
  };
  return (
    <section className="border p-5" aria-label="Enquete do portal">
      <p className="text-xs font-black uppercase tracking-widest text-emerald-700">Enquete</p>
      <h2 className="mt-1 text-xl font-black leading-tight">O que você mais quer ver no portal?</h2>
      <div className="mt-4 grid gap-2">
        {POLL_OPTIONS.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => vote(o.id)}
            aria-pressed={choice === o.id}
            className={`px-4 py-2.5 text-left text-sm font-bold transition ${
              choice === o.id
                ? "bg-emerald-500 text-[#071b3a]"
                : "bg-slate-100 text-slate-800 hover:bg-emerald-100"
            }`}
          >
            {o.label}
            {choice === o.id ? " ✓ sua escolha" : ""}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs font-semibold text-slate-500">
        {choice
          ? "Voto guardado só neste aparelho — sem contagem global por enquanto."
          : "Seu voto fica guardado só neste aparelho, sem cadastro."}
      </p>
    </section>
  );
}

/* ---------- Resumo semanal sem tabela (OneSignal + mailto/WhatsApp) ---------- */

type OneSignalState = "checking" | "idle" | "prompting" | "subscribed" | "denied" | "unsupported" | "error";

function withOneSignal<T>(fn: (oneSignal: any) => Promise<T> | T): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const w = window as unknown as { OneSignalDeferred?: Array<(os: any) => void> };
    w.OneSignalDeferred = w.OneSignalDeferred || [];
    const timer = window.setTimeout(() => reject(new Error("OneSignal não carregou")), 15000);
    w.OneSignalDeferred.push(async (OneSignal: any) => {
      try {
        resolve(await fn(OneSignal));
      } catch (error) {
        reject(error);
      } finally {
        window.clearTimeout(timer);
      }
    });
  });
}

function readOneSignalState(OneSignal: any): OneSignalState {
  if (!OneSignal?.Notifications?.isPushSupported?.()) return "unsupported";
  if (OneSignal.User?.PushSubscription?.optedIn) return "subscribed";
  if (OneSignal.Notifications.permissionNative === "denied") return "denied";
  return "idle";
}

export function WeeklyDigestBlock() {
  const [pushState, setPushState] = useState<OneSignalState>("checking");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let mounted = true;
    let oneSignalRef: any;
    const sync = () => {
      if (mounted && oneSignalRef) setPushState(readOneSignalState(oneSignalRef));
    };
    withOneSignal((OneSignal) => {
      oneSignalRef = OneSignal;
      OneSignal.User?.PushSubscription?.addEventListener?.("change", sync);
      OneSignal.Notifications?.addEventListener?.("permissionChange", sync);
      return readOneSignalState(OneSignal);
    })
      .then((state) => {
        if (mounted) setPushState(state);
      })
      .catch(() => {
        if (mounted) setPushState("error");
      });
    return () => {
      mounted = false;
      oneSignalRef?.User?.PushSubscription?.removeEventListener?.("change", sync);
      oneSignalRef?.Notifications?.removeEventListener?.("permissionChange", sync);
    };
  }, []);

  async function activateNotifications() {
    if (pushState === "subscribed" || pushState === "prompting" || pushState === "checking") return;
    if (pushState === "unsupported") {
      setMessage("Este navegador não suporta notificações push. Peça o resumo por e-mail ou WhatsApp.");
      return;
    }
    if (pushState === "denied") {
      setMessage("As notificações estão bloqueadas neste navegador. Libere nas configurações do site ou peça por e-mail/WhatsApp.");
      return;
    }
    setPushState("prompting");
    setMessage("");
    try {
      const state = await withOneSignal(async (OneSignal) => {
        const current = readOneSignalState(OneSignal);
        if (current !== "idle") return current;
        if (OneSignal.Notifications.permission) {
          await OneSignal.User.PushSubscription.optIn();
        } else {
          // Clique explícito: force ignora o backoff de um convite dispensado.
          await OneSignal.Slidedown.promptPush({ force: true });
        }
        return readOneSignalState(OneSignal);
      });
      setPushState(state);
      if (state === "idle") setMessage("Aceite o convite do OneSignal para concluir a inscrição.");
      if (state === "denied") setMessage("Permissão negada. Você pode liberar depois nas configurações do navegador ou pedir por e-mail/WhatsApp.");
      if (state === "unsupported") setMessage("Este navegador não suporta notificações push. Peça o resumo por e-mail ou WhatsApp.");
    } catch {
      setPushState("error");
      setMessage("Não foi possível abrir a inscrição agora. Tente de novo ou peça por e-mail/WhatsApp.");
    }
  }
  const mailto =
    "mailto:contato@emitago.com.br?subject=" +
    encodeURIComponent("Quero o resumo fiscal semanal do portal EmitaGo") +
    "&body=" +
    encodeURIComponent("Olá! Quero receber o resumo fiscal semanal do portal EmitaGo neste e-mail.");
  const whatsapp =
    "https://wa.me/5554991193146?text=" +
    encodeURIComponent("Olá! Quero receber o resumo fiscal semanal do portal EmitaGo.");
  return (
    <section className="grid items-center gap-6 bg-[#071b3a] p-6 text-white md:grid-cols-[1fr_auto] md:p-8" aria-label="Resumo fiscal semanal">
      <div>
        <p className="font-black uppercase tracking-widest text-emerald-400">Semana fiscal em 5 minutos</p>
        <h2 className="mt-2 text-2xl font-black md:text-3xl">Receba o resumo semanal do portal</h2>
        <p className="mt-2 max-w-2xl text-slate-300">
          Ative as notificações para ser avisado das matérias novas, ou peça o resumo por e-mail/WhatsApp.
          Sem formulário e sem cadastro novo.
        </p>
        {(message || pushState === "subscribed" || pushState === "denied" || pushState === "unsupported") && (
          <p className="mt-2 text-sm font-semibold text-emerald-300" role="status" aria-live="polite">
            {message ||
              (pushState === "subscribed"
                ? "Notificações ativadas neste aparelho."
                : pushState === "denied"
                  ? "As notificações estão bloqueadas neste navegador. Libere nas configurações do site ou peça por e-mail/WhatsApp."
                  : "Este navegador não suporta notificações push. Peça o resumo por e-mail ou WhatsApp.")}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={activateNotifications}
          disabled={pushState === "checking" || pushState === "prompting" || pushState === "subscribed"}
          aria-pressed={pushState === "subscribed"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-black text-[#071b3a] disabled:cursor-default disabled:opacity-80"
        >
          <Bell className="h-5 w-5" />{" "}
          {pushState === "subscribed"
            ? "Notificações ativadas"
            : pushState === "prompting"
              ? "Abrindo inscrição…"
              : pushState === "checking"
                ? "Verificando…"
                : "Ativar notificações"}
        </button>
        <a href={mailto} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-bold text-white hover:bg-white/10">
          <Mail className="h-5 w-5" /> Pedir por e-mail
        </a>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-bold text-white hover:bg-white/10">
          <MessageCircle className="h-5 w-5" /> Pedir no WhatsApp
        </a>
      </div>
    </section>
  );
}
