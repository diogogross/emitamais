import { useEffect, useState } from "react";
import { createComment, fetchComments, portalConfigured, type PortalComment } from "@/lib/portal-supabase";

// Comentários sem login: nome opcional, senão "Não identificado".
export function PortalComments({ postRef, dark = false }: { postRef: string; dark?: boolean }) {
  const [items, setItems] = useState<PortalComment[]>([]);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => { fetchComments(postRef).then(setItems).catch(() => {}); }, [postRef]);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (body.trim().length < 2) return;
    try {
      const c = await createComment(postRef, name, body.trim());
      if (c.status === "published") setItems([...items, c]);
      setBody(""); setMsg(c.status === "published" ? "Comentário publicado." : "Comentário enviado para moderação.");
    } catch (err) { setMsg(err instanceof Error ? err.message : "Não deu certo agora."); }
  };
  const box = dark ? "border-white/15 bg-white/[0.03] text-white" : "border-slate-200 bg-white text-slate-950";
  const input = dark ? "border-white/20 bg-white/5 text-white placeholder:text-slate-400" : "border-slate-300 bg-white";
  return (
    <section className={`rounded-2xl border p-5 md:p-7 ${box}`}>
      <h2 className="text-2xl font-black">Comentários</h2>
      <p className={`mt-1 text-sm ${dark ? "text-slate-400" : "text-slate-600"}`}>Sem login: escreva seu nome ou comente como não identificado.</p>
      <div className="mt-5 space-y-4">
        {items.map((c) => (
          <article key={c.id} className={`border-b pb-4 ${dark ? "border-white/10" : "border-slate-100"}`}>
            <p className="text-sm font-black">{c.author_name}</p>
            <p className={`mt-1 ${dark ? "text-slate-300" : "text-slate-700"}`}>{c.body}</p>
          </article>
        ))}
        {!items.length && <p className={dark ? "text-slate-400" : "text-slate-500"}>Nenhum comentário ainda. Seja o primeiro.</p>}
      </div>
      <form onSubmit={submit} className="mt-5 grid gap-3">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome (opcional)" className={`border px-3 py-2.5 ${input}`} />
        <textarea required value={body} onChange={(e) => setBody(e.target.value)} rows={3} placeholder="Sua dúvida ou comentário, sem dados pessoais" className={`border px-3 py-2.5 ${input}`} />
        <button disabled={!portalConfigured} className="bg-emerald-500 px-4 py-3 font-black text-[#071b3a] disabled:opacity-50">
          {portalConfigured ? "Comentar" : "Comentários em configuração"}
        </button>
        {msg && <p className="text-sm font-semibold text-emerald-600">{msg}</p>}
      </form>
    </section>
  );
}
