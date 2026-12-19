import { Link } from "@tanstack/react-router";
import { History } from "lucide-react";
import { blogPosts } from "@/lib/blog-posts";
import { formatPostDate, formatPostDateShort, postStamp } from "@/lib/portal-dates";

// Faixa de últimas atualizações da principal do portal, montada só das
// matérias estáticas (sem banco). As matérias têm data, não hora: a
// faixa mostra a data real da matéria mais recente — nada de "ao vivo"
// ou horário inventado.
const sorted = [...blogPosts].sort((a, b) => postStamp(b) - postStamp(a));
const latest = sorted[0];

// Lista curta e variada: no máximo 2 guias de profissão, para a faixa
// não virar uma fileira de um assunto só quando vários saem no mesmo dia.
const updates: typeof sorted = [];
let professions = 0;
for (const post of sorted) {
  if (updates.length >= 6) break;
  if (post.slug.endsWith("-precisa-emitir-nota-fiscal")) {
    if (professions >= 2) continue;
    professions++;
  }
  updates.push(post);
}

export function PortalUpdates() {
  if (!latest) return null;
  return (
    <section aria-label="Últimas atualizações do portal" className="border-b py-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-[#071b3a]">
          <History className="h-4 w-4 text-emerald-600" /> Últimas atualizações
        </h2>
        <span className="text-sm font-semibold text-slate-500">
          Atualizado em {formatPostDate(latest.updatedAt ?? latest.date)}
        </span>
      </div>
      <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {updates.map((post) => (
          <li key={post.slug} className="flex items-baseline gap-2 text-sm">
            <time className="shrink-0 font-black tabular-nums text-emerald-700">
              {formatPostDateShort(post.updatedAt ?? post.date)}
            </time>
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="font-semibold leading-snug text-slate-800 hover:text-[#0b3d91]"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
