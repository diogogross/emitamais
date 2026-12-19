import { useEffect, useRef, useState } from "react";
import { Check, MessageCircle, Pause, Play, Share2, Square, Volume2 } from "lucide-react";
import type { BlogPost } from "@/lib/blog-posts";

// Ouvir a matéria (SpeechSynthesis nativo do navegador, sem serviço
// externo) + compartilhar no WhatsApp e pela Web Share API.
function articleText(post: BlogPost): string {
  const clean = (text: string) =>
    text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\s+/g, " ").trim();
  const parts = [post.title, post.excerpt];
  for (const section of post.content) {
    if (section.type === "paragraph" || section.type === "heading" || section.type === "quote") {
      parts.push(clean(section.text));
    } else if (section.type === "list") {
      parts.push(...section.items.map(clean));
    }
  }
  return parts.filter(Boolean).join(". ");
}

// Frases curtas: utterance longa trava/corta em alguns navegadores.
function chunks(text: string): string[] {
  const sentences = text.match(/[^.!?]+[.!?]+["”)]?\s*/g) ?? [text];
  const out: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    if ((current + sentence).length > 220 && current) { out.push(current.trim()); current = ""; }
    current += sentence;
  }
  if (current.trim()) out.push(current.trim());
  return out;
}

type SpeechState = "idle" | "playing" | "paused";

export function ArticleActions({ post }: { post: BlogPost }) {
  const [state, setState] = useState<SpeechState>("idle");
  const [copied, setCopied] = useState(false);
  // Só depois de montar (SSR não conhece speechSynthesis; evita divergência de hidratação).
  const [supported, setSupported] = useState(false);
  useEffect(() => { setSupported("speechSynthesis" in window); }, []);
  const url = `https://www.emitago.com.br/blog/${post.slug}`;
  const queueRef = useRef<string[]>([]);

  const stop = () => {
    queueRef.current = [];
    window.speechSynthesis?.cancel();
    setState("idle");
  };

  useEffect(() => () => { window.speechSynthesis?.cancel(); }, []);

  const speakNext = () => {
    const next = queueRef.current.shift();
    if (!next) { setState("idle"); return; }
    const utterance = new SpeechSynthesisUtterance(next);
    utterance.lang = "pt-BR";
    utterance.rate = 1;
    const voice = window.speechSynthesis.getVoices()
      .find((v) => v.lang.toLowerCase().startsWith("pt"));
    if (voice) utterance.voice = voice;
    utterance.onend = speakNext;
    utterance.onerror = () => setState("idle");
    window.speechSynthesis.speak(utterance);
  };

  const toggle = () => {
    if (!supported) return;
    if (state === "playing") { window.speechSynthesis.pause(); setState("paused"); return; }
    if (state === "paused") { window.speechSynthesis.resume(); setState("playing"); return; }
    window.speechSynthesis.cancel();
    queueRef.current = chunks(articleText(post));
    setState("playing");
    speakNext();
  };

  const share = async () => {
    const data = { title: post.title, text: post.excerpt, url };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* usuário cancelou */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* sem clipboard: o botão do WhatsApp continua valendo */ }
  };

  const btn = "inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/10";
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2.5" aria-label="Ouvir e compartilhar a matéria">
      {supported && (
        <>
          <button type="button" onClick={toggle} className={`${btn} bg-emerald-500 !text-[#071b3a] hover:bg-emerald-400`}>
            {state === "playing" ? <Pause className="h-4 w-4" /> : state === "paused" ? <Play className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            {state === "playing" ? "Pausar" : state === "paused" ? "Continuar ouvindo" : "Ouvir a matéria"}
          </button>
          {state !== "idle" && (
            <button type="button" onClick={stop} className={btn}>
              <Square className="h-4 w-4" /> Parar
            </button>
          )}
        </>
      )}
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${post.title}\n${url}`)}`}
        target="_blank" rel="noopener noreferrer" className={btn}
      >
        <MessageCircle className="h-4 w-4" /> Compartilhar no WhatsApp
      </a>
      <button type="button" onClick={share} className={btn}>
        {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
        {copied ? "Link copiado" : "Compartilhar"}
      </button>
    </div>
  );
}
