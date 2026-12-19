import { createFileRoute, Link } from "@tanstack/react-router";
import { adsenseHeadScript } from "@/lib/adsense";
import { portalManifestLink } from "@/lib/portal-pwa";
import { useEffect, useRef, useState } from "react";
import { BriefcaseBusiness, Mail, MapPin, Phone, Search, ShieldCheck, Sparkles } from "lucide-react";
import { PortalAvatar } from "@/components/portal-avatar";
import {
  UFS,
  createContactRequest,
  fetchServices,
  portalConfigured,
  type Service,
} from "@/lib/portal-supabase";

const PAGE_URL = "https://www.emitago.com.br/blog/servicos";
const PAGE_TITLE = "Encontrar contador e assessoria contábil | EmitaGo Notícias Fiscais";
const PAGE_DESCRIPTION =
  "Vitrine de contadores e assessorias da comunidade EmitaGo: busque por serviço, cidade e UF e peça contato sem expor seu telefone.";

export const Route = createFileRoute("/blog/servicos")({
  loader: async () => {
    let services: Service[] = [];
    try {
      services = await fetchServices({});
    } catch {
      services = [];
    }
    return { services: sortPartnerFirst(services) };
  },
  head: ({ loaderData }) => {
    const services = loaderData?.services ?? [];
    return {
      meta: [
        { title: PAGE_TITLE },
        { name: "description", content: PAGE_DESCRIPTION },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { property: "og:locale", content: "pt_BR" },
        { property: "og:site_name", content: "EmitaGo" },
        { property: "og:type", content: "website" },
        { property: "og:url", content: PAGE_URL },
        { property: "og:title", content: PAGE_TITLE },
        { property: "og:description", content: PAGE_DESCRIPTION },
        { property: "og:image", content: "https://www.emitago.com.br/og-emita.png" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: PAGE_TITLE },
        { name: "twitter:description", content: PAGE_DESCRIPTION },
        { name: "twitter:image", content: "https://www.emitago.com.br/og-emita.png" },
      ],
      links: [{ rel: "canonical", href: PAGE_URL }, portalManifestLink],
      scripts: [adsenseHeadScript,
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            url: PAGE_URL,
            inLanguage: "pt-BR",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: services.map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: `${PAGE_URL}#${s.id}`,
                name: `${s.office} — ${s.title}`,
                item: {
                  "@type": "ProfessionalService",
                  name: s.office,
                  description: s.description,
                  areaServed: `${s.city}/${s.uf}`,
                  ...(s.phone ? { telephone: s.phone } : {}),
                  ...(s.email ? { email: s.email } : {}),
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: s.city,
                    addressRegion: s.uf,
                    addressCountry: "BR",
                  },
                },
              })),
            },
          }),
        },
      ],
    };
  },
  component: ServicosPage,
});

function sortPartnerFirst(services: Service[]): Service[] {
  return [...services].sort((a, b) => Number(Boolean(b.is_partner)) - Number(Boolean(a.is_partner)));
}

const inputClass =
  "w-full border border-slate-300 bg-white px-3 py-2.5 text-slate-950 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

function ServicosPage() {
  const { services: initial } = Route.useLoaderData();
  const [services, setServices] = useState<Service[]>(initial);
  const [q, setQ] = useState("");
  const [uf, setUf] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");
  const triedClientLoad = useRef(false);

  // Se o servidor não trouxe cards (ex.: configuração só no cliente), busca uma vez no navegador.
  useEffect(() => {
    if (triedClientLoad.current || !portalConfigured || initial.length) return;
    triedClientLoad.current = true;
    setLoading(true);
    fetchServices({})
      .then((rows) => setServices(sortPartnerFirst(rows)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [initial.length]);

  const search = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!portalConfigured) return;
    setLoading(true);
    setError("");
    try {
      const rows = await fetchServices({
        q: q.trim() || undefined,
        uf: uf || undefined,
        city: city.trim() || undefined,
      });
      setServices(sortPartnerFirst(rows));
      setSearched(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para buscar agora.");
    } finally {
      setLoading(false);
    }
  };

  // Diretório por cidade/UF (Leva 4): só agrupa os cards já lidos de
  // `services` — nenhuma tabela nova, nenhuma leitura extra no Supabase.
  const byCity = (() => {
    const map = new Map<string, { city: string; uf: string; count: number; partners: number }>();
    for (const v of services) {
      const key = `${v.city}/${v.uf}`;
      const entry = map.get(key) ?? { city: v.city, uf: v.uf, count: 0, partners: 0 };
      entry.count += 1;
      if (v.is_partner) entry.partners += 1;
      map.set(key, entry);
    }
    return [...map.values()].sort((a, b) => b.count - a.count || a.city.localeCompare(b.city, "pt-BR"));
  })();

  const filterByCity = async (cityName: string, ufName: string) => {
    setCity(cityName);
    setUf(ufName);
    if (!portalConfigured) return;
    setLoading(true);
    setError("");
    try {
      setServices(sortPartnerFirst(await fetchServices({ city: cityName, uf: ufName })));
      setSearched(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para buscar agora.");
    } finally {
      setLoading(false);
    }
  };

  const clear = async () => {
    setQ("");
    setUf("");
    setCity("");
    setSearched(false);
    setError("");
    if (!portalConfigured) return;
    setLoading(true);
    try {
      setServices(sortPartnerFirst(await fetchServices({})));
    } catch {
      /* mantém a lista atual */
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <div className="bg-[#071b3a] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-5 sm:px-6">
          <Link to="/blog" className="min-w-0"><span className="block text-xl font-black leading-tight tracking-tight sm:text-2xl">O portal fiscal e contábil <span className="text-emerald-400">de quem emite</span></span><span className="mt-1 block text-xs text-slate-300 sm:text-sm">Notícias, prazos, ferramentas e serviços para empresas, contadores e prestadores</span></Link>
          <nav className="ml-auto flex flex-wrap items-center gap-2 text-sm font-bold">
            <Link to="/blog" className="rounded-full px-3 py-2 hover:bg-white/10">
              Portal
            </Link>
            <span className="rounded-full bg-white px-3 py-2 text-[#071b3a]">Serviços</span>
            <Link to="/ferramentas" className="rounded-full px-3 py-2 hover:bg-white/10">Ferramentas</Link>
            <Link to="/blog/guias-oficiais" className="rounded-full px-3 py-2 hover:bg-white/10">Guias oficiais</Link>
            <Link to="/blog/profissoes" className="rounded-full px-3 py-2 hover:bg-white/10">Profissões</Link>
            <a
              href="/blog/painel"
              className="rounded-full bg-emerald-500 px-4 py-2 font-black text-[#071b3a]"
            >
              Sou contador
            </a>
          </nav>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6">
        <section className="border-b py-8 md:py-10">
          <p className="text-sm font-black uppercase tracking-widest text-emerald-700">
            Vitrine da comunidade
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-black leading-[1.05] md:text-5xl">
            Encontre um contador ou assessoria
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-slate-600">
            Busque pelo serviço que você precisa, filtre por cidade e UF e peça contato. Parceiros
            EmitaGo aparecem primeiro, com selo.
          </p>

          <form
            onSubmit={search}
            className="mt-7 grid gap-3 bg-slate-100 p-4 md:grid-cols-[2fr_1fr_120px_auto] md:p-5"
          >
            <label className="flex items-center gap-2 border border-slate-300 bg-white px-3">
              <Search className="h-5 w-5 shrink-0 text-slate-500" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Serviço: MEI, Simples, abertura de empresa…"
                className="w-full py-2.5 outline-none"
                aria-label="Buscar serviço"
              />
            </label>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Cidade"
              className={inputClass}
              aria-label="Cidade"
            />
            <select
              value={uf}
              onChange={(e) => setUf(e.target.value)}
              className={inputClass}
              aria-label="UF"
            >
              <option value="">UF</option>
              {UFS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
            <button
              disabled={loading || !portalConfigured}
              className="bg-emerald-500 px-6 py-2.5 font-black text-[#071b3a] disabled:opacity-50"
            >
              {loading ? "Buscando…" : "Buscar"}
            </button>
          </form>
          {(searched || q || uf || city) && (
            <button
              onClick={clear}
              className="mt-3 font-bold text-[#0b3d91] underline underline-offset-4"
            >
              Limpar busca e ver todos
            </button>
          )}
          {error && (
            <p className="mt-3 font-semibold text-red-700" role="alert">
              {error}
            </p>
          )}
        </section>

        <section className="py-8 md:py-10">
          {!portalConfigured ? (
            <div className="border border-amber-300 bg-amber-50 p-5 text-amber-950" role="status">
              <p className="flex items-center gap-2 text-lg font-black">
                <Sparkles className="h-5 w-5" /> Vitrine em configuração
              </p>
              <p className="mt-2 text-sm leading-relaxed">
                Os cards dos contadores estão sendo ligados ao banco do portal. Em breve você busca
                por serviço, cidade e UF aqui nesta página — e contador já pode se preparar para
                montar o card no painel.
              </p>
              <a
                href="/blog/painel"
                className="mt-4 inline-block bg-[#071b3a] px-4 py-2.5 font-black text-white"
              >
                Ir ao painel do contador
              </a>
            </div>
          ) : loading && !services.length ? (
            <p className="py-10 text-center font-bold text-slate-500">Carregando contadores…</p>
          ) : services.length ? (
            <>
              <p className="text-sm font-semibold text-slate-500">
                {services.length} {services.length === 1 ? "card encontrado" : "cards encontrados"}
                {searched ? " para sua busca" : ""}
              </p>
              <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {services.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            </>
          ) : (
            <div className="bg-slate-100 p-6">
              <h2 className="text-2xl font-black">
                {searched ? "Nenhum contador nessa busca" : "A vitrine está abrindo"}
              </h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                {searched
                  ? "Tente outro serviço ou tire o filtro de cidade/UF — muitos contadores atendem online o Brasil todo."
                  : "Os primeiros contadores da comunidade estão montando seus cards. Volte em breve ou, se você é contador, seja um dos primeiros."}
              </p>
              <a
                href="/blog/painel"
                className="mt-4 inline-flex items-center gap-2 bg-emerald-500 px-4 py-2.5 font-black text-[#071b3a]"
              >
                <BriefcaseBusiness className="h-5 w-5" /> Oferecer meus serviços
              </a>
            </div>
          )}
        </section>

        <section className="border-t py-8 md:py-10" aria-label="Diretório de contadores por cidade">
            <p className="text-sm font-black uppercase tracking-widest text-emerald-700">Diretório</p>
            <h2 className="mt-2 text-3xl font-black">Contadores por cidade</h2>
            <p className="mt-2 max-w-3xl text-slate-600">
              Cidades com escritórios na vitrine da comunidade. Toque numa cidade para ver só os
              contadores de lá — muitos também atendem online o Brasil todo.
            </p>
            {byCity.length === 0 && (
              <p className="mt-4 max-w-3xl bg-slate-100 p-5 text-slate-700">
                Os primeiros escritórios estão montando seus cards. Contador:{" "}
                <a href="/blog/painel" className="font-bold text-[#0b3d91]">crie o seu grátis</a> e
                sua cidade aparece aqui para quem procura contador na região.
              </p>
            )}
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {byCity.map((c) => (
                <li key={`${c.city}/${c.uf}`}>
                  <button
                    type="button"
                    onClick={() => filterByCity(c.city, c.uf)}
                    className="inline-flex items-center gap-2 border border-slate-300 bg-white px-4 py-2.5 font-bold text-slate-900 transition hover:border-emerald-600 hover:bg-emerald-50"
                  >
                    <MapPin className="h-4 w-4 text-emerald-700" aria-hidden />
                    {c.city}/{c.uf}
                    <span className="bg-slate-100 px-2 py-0.5 text-xs font-black text-slate-600">
                      {c.count} {c.count === 1 ? "escritório" : "escritórios"}
                    </span>
                    {c.partners > 0 && (
                      <span className="bg-emerald-500 px-2 py-0.5 text-xs font-black text-[#071b3a]">
                        Parceiro EmitaGo
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
        </section>

        <section className="mb-10 grid items-center gap-6 bg-[#071b3a] p-6 text-white md:grid-cols-[1fr_auto] md:p-10">
          <div>
            <p className="font-black uppercase tracking-widest text-emerald-400">
              Você é contador ou assessoria?
            </p>
            <h2 className="mt-2 text-3xl font-black">
              Monte seu card grátis e apareça para quem procura
            </h2>
            <p className="mt-2 text-slate-300">
              Poste no portal, ofereça serviços e vire parceiro EmitaGo para aparecer primeiro, com
              selo.
            </p>
          </div>
          <a
            href="/blog/painel"
            className="rounded-full bg-emerald-500 px-6 py-3 text-center font-black text-[#071b3a]"
          >
            Entrar no painel
          </a>
        </section>
      </main>
    </div>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const specialties = (service.specialties ?? "")
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    setError("");
    try {
      await createContactRequest(service.id, name.trim(), contact.trim(), message.trim());
      setMsg("Pedido enviado! O escritório recebe seu contato e retorna para você.");
      setName("");
      setContact("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para enviar agora.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <article
      id={service.id}
      className={`flex scroll-mt-24 flex-col border p-5 ${
        service.is_partner ? "border-emerald-600 bg-emerald-50/50" : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        {service.is_partner && (
          <span className="inline-flex items-center gap-1 bg-emerald-500 px-2 py-1 text-xs font-black uppercase tracking-wide text-[#071b3a]">
            <ShieldCheck className="h-3.5 w-3.5" /> Parceiro EmitaGo
          </span>
        )}
        <span className="inline-flex items-center gap-1 text-sm font-bold text-slate-500">
          <MapPin className="h-4 w-4" /> {service.city}/{service.uf}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <PortalAvatar name={service.office} logoUrl={service.author_logo_url} className="h-14 w-14 text-lg" />
        <div className="min-w-0">
          <h2 className="text-2xl font-black leading-tight">{service.office}</h2>
          <p className="mt-0.5 font-bold text-emerald-800">{service.title}</p>
        </div>
      </div>
      <p className="mt-3 flex-1 leading-relaxed text-slate-600">{service.description}</p>
      {specialties.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Especialidades">
          {specialties.map((s) => (
            <li key={s} className="bg-slate-100 px-2.5 py-1 text-sm font-bold text-slate-700">
              {s}
            </li>
          ))}
        </ul>
      )}

      {(service.phone || service.email) && (
        <div className="mt-4 grid gap-2 border-t border-slate-100 pt-4">
          {service.phone && (
            <a
              href={`https://wa.me/55${service.phone.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-black text-emerald-800 hover:underline"
            >
              <Phone className="h-4 w-4" /> {service.phone}
            </a>
          )}
          {service.email && (
            <a
              href={`mailto:${service.email}`}
              className="inline-flex items-center gap-2 break-all font-bold text-[#0b3d91] hover:underline"
            >
              <Mail className="h-4 w-4 shrink-0" /> {service.email}
            </a>
          )}
        </div>
      )}

      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="mt-5 bg-[#071b3a] px-4 py-3 font-black text-white"
        >
          Pedir contato
        </button>
      ) : (
        <form onSubmit={submit} className="mt-5 grid gap-3 border-t border-slate-200 pt-4">
          <p className="font-black">Pedir contato de {service.office}</p>
          <div>
            <label htmlFor={`contato-nome-${service.id}`} className="mb-1 block text-sm font-bold">
              Seu nome
            </label>
            <input
              id={`contato-nome-${service.id}`}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome ou empresa"
              className={inputClass}
              autoComplete="name"
            />
          </div>
          <div>
            <label
              htmlFor={`contato-contato-${service.id}`}
              className="mb-1 block text-sm font-bold"
            >
              Seu contato (WhatsApp ou e-mail)
            </label>
            <input
              id={`contato-contato-${service.id}`}
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Como o escritório fala com você"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor={`contato-mensagem-${service.id}`}
              className="mb-1 block text-sm font-bold"
            >
              Mensagem
            </label>
            <textarea
              id={`contato-mensagem-${service.id}`}
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Do que você precisa? Ex.: abrir MEI e emitir nota todo mês."
              className={inputClass}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              disabled={busy}
              className="flex-1 bg-emerald-500 px-4 py-3 font-black text-[#071b3a] disabled:opacity-50"
            >
              {busy ? "Enviando…" : "Enviar pedido"}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="border border-slate-300 px-4 py-3 font-bold text-slate-700"
            >
              Cancelar
            </button>
          </div>
          {msg && <p className="font-semibold text-emerald-800">{msg}</p>}
          {error && (
            <p className="font-semibold text-red-700" role="alert">
              {error}
            </p>
          )}
        </form>
      )}
      {msg && !open && <p className="mt-3 font-semibold text-emerald-800">{msg}</p>}
    </article>
  );
}
