import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Home,
  LogOut,
  Mail,
  PenLine,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import {
  PORTAL_CATEGORIES,
  UFS,
  createPost,
  createService,
  currentUser,
  fetchProfile,
  pingIndexNow,
  portalConfigured,
  signIn,
  signInGoogle,
  signInMagicLink,
  signOut,
  signUp,
  upsertProfile,
  type Profile,
  type Session,
} from "@/lib/portal-supabase";

export const Route = createFileRoute("/blog/painel")({
  head: () => ({
    meta: [
      { title: "Painel do contador | EmitaGo Notícias Fiscais" },
      {
        name: "description",
        content:
          "Entre para postar no portal, oferecer serviços de contabilidade e completar seu perfil na comunidade EmitaGo.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "canonical", href: "https://www.emitago.com.br/blog/painel" }],
  }),
  component: PainelPage,
});

type Section = "inicio" | "postar" | "servicos" | "perfil";

// Menu do painel: somente estes 4 itens.
const MENU: { id: Section; label: string; icon: typeof Home }[] = [
  { id: "inicio", label: "Início", icon: Home },
  { id: "postar", label: "Postar no blog", icon: PenLine },
  { id: "servicos", label: "Oferecer serviços", icon: BriefcaseBusiness },
  { id: "perfil", label: "Meu perfil", icon: UserRound },
];

const inputClass =
  "w-full border border-slate-300 bg-white px-3 py-2.5 text-slate-950 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";
const labelClass = "mb-1.5 block text-sm font-bold text-slate-800";

function PortalHeader() {
  return (
    <div className="bg-[#071b3a] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-5 sm:px-6">
        <Link to="/blog" className="shrink-0">
          <span className="block text-3xl font-black tracking-tight">
            Emita<span className="text-emerald-400">Go</span>
          </span>
          <span className="text-xs font-bold uppercase tracking-[.25em] text-slate-300">
            Notícias Fiscais
          </span>
        </Link>
        <nav className="ml-auto flex flex-wrap items-center gap-2 text-sm font-bold">
          <Link to="/blog" className="rounded-full px-3 py-2 hover:bg-white/10">
            Portal
          </Link>
          <a href="/blog/servicos" className="rounded-full px-3 py-2 hover:bg-white/10">
            Encontrar contador
          </a>
          <span className="rounded-full bg-emerald-500 px-4 py-2 font-black text-[#071b3a]">
            Painel do contador
          </span>
        </nav>
      </div>
    </div>
  );
}

function ConfigNotice() {
  return (
    <div className="border border-amber-300 bg-amber-50 p-5 text-amber-950" role="status">
      <p className="flex items-center gap-2 text-lg font-black">
        <Sparkles className="h-5 w-5" /> Configuração pendente
      </p>
      <p className="mt-2 text-sm leading-relaxed">
        O login e a publicação da comunidade estão sendo ligados ao banco do portal. Assim que a
        configuração terminar, esta mesma página libera a entrada com Google, e-mail e link mágico
        — sem precisar trocar de endereço.
      </p>
    </div>
  );
}

function PainelPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [checking, setChecking] = useState(true);
  const [section, setSection] = useState<Section>("inicio");

  useEffect(() => {
    let alive = true;
    if (!portalConfigured) {
      setChecking(false);
      return;
    }
    currentUser()
      .then(async (s) => {
        if (!alive) return;
        setSession(s);
        if (s?.user?.id) {
          try {
            const p = await fetchProfile(s);
            if (alive) setProfile(p);
          } catch {
            /* perfil ainda não existe: o formulário de perfil cria */
          }
        }
      })
      .catch(() => alive && setSession(null))
      .finally(() => alive && setChecking(false));
    return () => {
      alive = false;
    };
  }, []);

  const onLogout = async () => {
    await signOut();
    setSession(null);
    setProfile(null);
    setSection("inicio");
  };

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <PortalHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12">
        {!portalConfigured ? (
          <div className="mx-auto max-w-2xl">
            <p className="text-sm font-black uppercase tracking-widest text-emerald-700">
              Comunidade EmitaGo
            </p>
            <h1 className="mt-2 text-4xl font-black leading-tight">Painel do contador</h1>
            <p className="mt-3 text-lg text-slate-600">
              Poste no portal, ofereça seus serviços e apareça para quem precisa de contador.
            </p>
            <div className="mt-6">
              <ConfigNotice />
            </div>
          </div>
        ) : checking ? (
          <p className="py-16 text-center font-bold text-slate-500">Conferindo sua entrada…</p>
        ) : !session?.user?.id ? (
          <LoginCard onSession={setSession} />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
            <aside>
              <div className="bg-[#071b3a] p-5 text-white">
                <p className="flex items-center gap-2 font-black">
                  <UserRound className="h-5 w-5 text-emerald-400" />
                  {profile?.name || session.user.user_metadata?.name || "Sua conta"}
                </p>
                {session.user.email && (
                  <p className="mt-1 break-all text-sm text-slate-300">{session.user.email}</p>
                )}
                {profile?.is_partner && (
                  <p className="mt-3 inline-flex items-center gap-1 bg-emerald-500 px-2 py-1 text-xs font-black uppercase tracking-wide text-[#071b3a]">
                    <ShieldCheck className="h-3.5 w-3.5" /> Parceiro EmitaGo
                  </p>
                )}
              </div>
              <nav aria-label="Menu do painel" className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1">
                {MENU.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSection(item.id)}
                    aria-current={section === item.id ? "page" : undefined}
                    className={`flex items-center gap-2 px-4 py-3 text-left font-black ${
                      section === item.id
                        ? "bg-emerald-500 text-[#071b3a]"
                        : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                    }`}
                  >
                    <item.icon className="h-5 w-5 shrink-0" /> {item.label}
                  </button>
                ))}
              </nav>
              <button
                onClick={onLogout}
                className="mt-4 inline-flex items-center gap-2 px-2 py-1 text-sm font-bold text-slate-500 hover:text-slate-900"
              >
                <LogOut className="h-4 w-4" /> Sair da conta
              </button>
            </aside>

            <section className="min-w-0">
              {section === "inicio" && (
                <InicioSection
                  profile={profile}
                  session={session}
                  go={setSection}
                />
              )}
              {section === "postar" && <PostarSection session={session} profile={profile} />}
              {section === "servicos" && (
                <ServicosSection
                  key={profile?.id ?? "sem-perfil"}
                  session={session}
                  profile={profile}
                />
              )}
              {section === "perfil" && (
                <PerfilSection
                  key={profile?.id ?? "sem-perfil"}
                  session={session}
                  profile={profile}
                  onSaved={setProfile}
                />
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

function LoginCard({ onSession }: { onSession: (s: Session) => void }) {
  const [mode, setMode] = useState<"entrar" | "criar">("entrar");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setMsg("");
    setError("");
    try {
      await fn();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu certo agora. Tente de novo.");
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    void run(async () => {
      if (mode === "criar") {
        const s = await signUp(email.trim(), password, name.trim());
        if (s?.access_token && s.user?.id) {
          onSession(s);
        } else {
          setMsg(
            "Conta criada. Confirme pelo e-mail que enviamos e depois entre aqui com e-mail e senha.",
          );
          setMode("entrar");
        }
      } else {
        const s = await signIn(email.trim(), password);
        onSession(s);
      }
    });
  };

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
      <div>
        <p className="text-sm font-black uppercase tracking-widest text-emerald-700">
          Comunidade EmitaGo
        </p>
        <h1 className="mt-2 text-4xl font-black leading-[1.05] md:text-5xl">
          Contador, poste no portal e ofereça seus serviços
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Entre uma vez e use o painel para publicar dúvida ou conteúdo na editoria certa, montar
          seu card na vitrine de serviços e completar seu perfil.
        </p>
        <ul className="mt-6 space-y-3 font-semibold text-slate-700">
          <li className="flex gap-2">
            <PenLine className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /> Post entra na editoria
            escolhida e ganha página própria na comunidade.
          </li>
          <li className="flex gap-2">
            <BriefcaseBusiness className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /> Card de
            serviços com cidade, UF e especialidades para quem procura contador.
          </li>
          <li className="flex gap-2">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /> Seu telefone não
            fica exposto: o pedido de contato chega pelo formulário.
          </li>
        </ul>
      </div>

      <div className="h-fit bg-slate-100 p-5 md:p-7">
        <h2 className="text-2xl font-black">{mode === "entrar" ? "Entrar" : "Criar conta grátis"}</h2>

        <button
          type="button"
          disabled={busy}
          onClick={() =>
            void run(async () => {
              signInGoogle();
            })
          }
          className="mt-5 w-full border border-slate-300 bg-white px-4 py-3 font-black text-slate-900 hover:border-emerald-600 disabled:opacity-50"
        >
          Entrar com Google
        </button>

        <p className="my-4 flex items-center gap-3 text-xs font-black uppercase tracking-widest text-slate-500">
          <span className="h-px flex-1 bg-slate-300" /> ou com e-mail{" "}
          <span className="h-px flex-1 bg-slate-300" />
        </p>

        <form onSubmit={submit} className="grid gap-3">
          {mode === "criar" && (
            <div>
              <label htmlFor="painel-nome" className={labelClass}>
                Seu nome
              </label>
              <input
                id="painel-nome"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nome ou escritório"
                className={inputClass}
                autoComplete="name"
              />
            </div>
          )}
          <div>
            <label htmlFor="painel-email" className={labelClass}>
              E-mail
            </label>
            <input
              id="painel-email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@escritorio.com.br"
              className={inputClass}
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="painel-senha" className={labelClass}>
              Senha
            </label>
            <input
              id="painel-senha"
              required
              type="password"
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Sua senha"
              className={inputClass}
              autoComplete={mode === "criar" ? "new-password" : "current-password"}
            />
          </div>
          <button
            disabled={busy}
            className="bg-[#071b3a] px-4 py-3 font-black text-white disabled:opacity-50"
          >
            {busy ? "Aguarde…" : mode === "entrar" ? "Entrar" : "Criar conta"}
          </button>
        </form>

        <button
          type="button"
          disabled={busy || !email.includes("@")}
          onClick={() =>
            void run(async () => {
              await signInMagicLink(email.trim());
              setMsg("Link mágico enviado. Abra seu e-mail e clique para entrar sem senha.");
            })
          }
          className="mt-3 flex w-full items-center justify-center gap-2 border border-emerald-700 bg-white px-4 py-3 font-black text-emerald-800 disabled:opacity-50"
        >
          <Mail className="h-5 w-5" /> Receber link mágico por e-mail
        </button>
        {!email.includes("@") && (
          <p className="mt-2 text-sm text-slate-500">
            Para o link mágico, preencha seu e-mail acima.
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            setMode(mode === "entrar" ? "criar" : "entrar");
            setMsg("");
            setError("");
          }}
          className="mt-4 font-bold text-[#0b3d91] underline underline-offset-4"
        >
          {mode === "entrar" ? "Ainda não tem conta? Criar conta grátis" : "Já tem conta? Entrar"}
        </button>

        {msg && <p className="mt-4 font-semibold text-emerald-800">{msg}</p>}
        {error && (
          <p className="mt-4 font-semibold text-red-700" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

function InicioSection({
  profile,
  session,
  go,
}: {
  profile: Profile | null;
  session: Session;
  go: (s: Section) => void;
}) {
  const nome = profile?.name || session.user.user_metadata?.name || "contador";
  return (
    <div>
      <p className="text-sm font-black uppercase tracking-widest text-emerald-700">Início</p>
      <h1 className="mt-2 text-4xl font-black leading-tight">Olá, {nome}</h1>
      <p className="mt-3 max-w-2xl text-lg text-slate-600">
        {profile
          ? "Seu perfil está salvo. Publique na comunidade ou atualize seu card de serviços para continuar aparecendo no portal."
          : "Complete seu perfil primeiro: é ele que assina seus posts e monta seu card na vitrine de serviços."}
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <button
          onClick={() => go("postar")}
          className="border border-slate-200 p-5 text-left hover:border-emerald-600"
        >
          <PenLine className="h-7 w-7 text-emerald-700" />
          <span className="mt-3 block text-xl font-black">Postar no blog</span>
          <span className="mt-1 block text-slate-600">
            Dúvida ou conteúdo na editoria certa, com página própria.
          </span>
        </button>
        <button
          onClick={() => go("servicos")}
          className="border border-slate-200 p-5 text-left hover:border-emerald-600"
        >
          <BriefcaseBusiness className="h-7 w-7 text-emerald-700" />
          <span className="mt-3 block text-xl font-black">Oferecer serviços</span>
          <span className="mt-1 block text-slate-600">
            Card na vitrine para quem procura contador na sua cidade.
          </span>
        </button>
        <button
          onClick={() => go("perfil")}
          className="border border-slate-200 p-5 text-left hover:border-emerald-600"
        >
          <UserRound className="h-7 w-7 text-emerald-700" />
          <span className="mt-3 block text-xl font-black">Meu perfil</span>
          <span className="mt-1 block text-slate-600">
            Nome, escritório, cidade/UF e especialidade.
          </span>
        </button>
      </div>
      <p className="mt-8 flex flex-wrap gap-4 font-bold">
        <a href="/blog/servicos" className="text-[#0b3d91] underline underline-offset-4">
          Ver a vitrine de serviços
        </a>
        <Link to="/blog" className="text-[#0b3d91] underline underline-offset-4">
          Voltar ao portal
        </Link>
      </p>
    </div>
  );
}

function PostarSection({ session, profile }: { session: Session; profile: Profile | null }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string>(PORTAL_CATEGORIES[0]);
  const [body, setBody] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageOk, setImageOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [publishedUrl, setPublishedUrl] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    setError("");
    setPublishedUrl("");
    if (title.trim().length < 12) {
      setError("Escreva um título com pelo menos 12 caracteres.");
      return;
    }
    if (body.trim().length < 20) {
      setError("Conte um pouco mais no texto (pelo menos 20 caracteres).");
      return;
    }
    if (imageUrl.trim() && !/^https?:\/\//i.test(imageUrl.trim())) {
      setError("A imagem precisa ser um link começando com http:// ou https://.");
      return;
    }
    setBusy(true);
    try {
      const post = await createPost(session, {
        author_name:
          profile?.name || session.user.user_metadata?.name || session.user.email || "Contador",
        city: profile?.city || undefined,
        uf: profile?.uf || undefined,
        category,
        title: title.trim(),
        body: body.trim(),
        image_url: imageUrl.trim() || undefined,
      });
      const url = post?.id
        ? `https://www.emitago.com.br/blog/comunidade/${post.id}`
        : "https://www.emitago.com.br/blog";
      void pingIndexNow(url);
      setPublishedUrl(post?.id ? `/blog/comunidade/${post.id}` : "/blog");
      setMsg(
        post?.status === "pending"
          ? "Post enviado para moderação. Ele aparece no portal assim que for aprovado."
          : "Publicado! Seu post já entrou na editoria escolhida.",
      );
      setTitle("");
      setBody("");
      setImageUrl("");
      setImageOk(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para publicar agora.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <p className="text-sm font-black uppercase tracking-widest text-emerald-700">
        Postar no blog
      </p>
      <h1 className="mt-2 text-4xl font-black leading-tight">Nova publicação na comunidade</h1>
      <p className="mt-3 text-slate-600">
        Escolha a editoria: é nela que seu post aparece no portal. Sem dado de cliente, CPF, CNPJ,
        telefone ou Pix no texto.
      </p>
      <form onSubmit={submit} className="mt-7 grid gap-4 bg-slate-100 p-5 md:p-7">
        <div>
          <label htmlFor="post-titulo" className={labelClass}>
            Título
          </label>
          <input
            id="post-titulo"
            required
            maxLength={180}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Qual é a dúvida ou o assunto?"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="post-categoria" className={labelClass}>
            Editoria (categoria)
          </label>
          <select
            id="post-categoria"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={inputClass}
          >
            {PORTAL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="post-texto" className={labelClass}>
            Texto
          </label>
          <textarea
            id="post-texto"
            required
            rows={8}
            maxLength={3000}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Conte o caso com detalhes, sem dados pessoais ou de cliente."
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="post-imagem" className={labelClass}>
            Imagem por link (opcional)
          </label>
          <input
            id="post-imagem"
            type="url"
            value={imageUrl}
            onChange={(e) => {
              setImageUrl(e.target.value);
              setImageOk(false);
            }}
            placeholder="https://exemplo.com/imagem.jpg"
            className={inputClass}
          />
          <p className="mt-1.5 text-sm text-slate-500">
            Somente link de imagem já hospedada — aqui não tem envio de arquivo.
          </p>
          {imageUrl.trim() && (
            <div className="mt-3">
              <img
                src={imageUrl.trim()}
                alt="Prévia da imagem do post"
                onLoad={() => setImageOk(true)}
                onError={() => setImageOk(false)}
                className={`aspect-[16/9] w-full max-w-md object-cover ${imageOk ? "" : "hidden"}`}
              />
              {!imageOk && (
                <p className="text-sm font-semibold text-amber-800">
                  Conferindo o link… se a prévia não aparecer, confira se é o endereço direto da
                  imagem.
                </p>
              )}
            </div>
          )}
        </div>
        <button
          disabled={busy}
          className="bg-emerald-500 px-4 py-3 font-black text-[#071b3a] disabled:opacity-50"
        >
          {busy ? "Publicando…" : "Publicar no portal"}
        </button>
        {msg && (
          <p className="font-semibold text-emerald-800">
            {msg}{" "}
            {publishedUrl && (
              <a href={publishedUrl} className="underline underline-offset-4">
                Ver publicação
              </a>
            )}
          </p>
        )}
        {error && (
          <p className="font-semibold text-red-700" role="alert">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}

function ServicosSection({ session, profile }: { session: Session; profile: Profile | null }) {
  const [office, setOffice] = useState(profile?.office ?? "");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [specialties, setSpecialties] = useState(profile?.specialty ?? "");
  const [city, setCity] = useState(profile?.city ?? "");
  const [uf, setUf] = useState(profile?.uf ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    setError("");
    setBusy(true);
    try {
      const service = await createService(session, {
        office: office.trim(),
        title: title.trim(),
        description: description.trim(),
        specialties: specialties.trim() || undefined,
        city: city.trim(),
        uf,
      });
      void pingIndexNow("https://www.emitago.com.br/blog/servicos");
      setMsg(
        service?.status === "pending"
          ? "Card enviado para moderação. Ele aparece na vitrine assim que for aprovado."
          : "Card publicado na vitrine de serviços!",
      );
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para publicar o card agora.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <p className="text-sm font-black uppercase tracking-widest text-emerald-700">
        Oferecer serviços
      </p>
      <h1 className="mt-2 text-4xl font-black leading-tight">Seu card na vitrine de contadores</h1>
      <p className="mt-3 text-slate-600">
        Quem procura contador busca por serviço, cidade e UF. Seu telefone não fica exposto: o
        interessado pede contato pelo formulário do card.
      </p>
      <form onSubmit={submit} className="mt-7 grid gap-4 bg-slate-100 p-5 md:p-7">
        <div>
          <label htmlFor="servico-escritorio" className={labelClass}>
            Escritório
          </label>
          <input
            id="servico-escritorio"
            required
            value={office}
            onChange={(e) => setOffice(e.target.value)}
            placeholder="Nome do escritório ou assessoria"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="servico-titulo" className={labelClass}>
            Título do serviço
          </label>
          <input
            id="servico-titulo"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex.: Contabilidade para MEI e Simples Nacional"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="servico-descricao" className={labelClass}>
            Descrição
          </label>
          <textarea
            id="servico-descricao"
            required
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="O que você faz, para quem e como atende (online, presencial…), sem telefone ou Pix."
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="servico-especialidades" className={labelClass}>
            Especialidades
          </label>
          <input
            id="servico-especialidades"
            value={specialties}
            onChange={(e) => setSpecialties(e.target.value)}
            placeholder="MEI, Simples Nacional, transporte, saúde…"
            className={inputClass}
          />
          <p className="mt-1.5 text-sm text-slate-500">Separe por vírgula.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
          <div>
            <label htmlFor="servico-cidade" className={labelClass}>
              Cidade
            </label>
            <input
              id="servico-cidade"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Sua cidade"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="servico-uf" className={labelClass}>
              UF
            </label>
            <select
              id="servico-uf"
              required
              value={uf}
              onChange={(e) => setUf(e.target.value)}
              className={inputClass}
            >
              <option value="">UF</option>
              {UFS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button
          disabled={busy}
          className="bg-emerald-500 px-4 py-3 font-black text-[#071b3a] disabled:opacity-50"
        >
          {busy ? "Publicando…" : "Publicar card de serviços"}
        </button>
        {msg && (
          <p className="font-semibold text-emerald-800">
            {msg}{" "}
            <a href="/blog/servicos" className="underline underline-offset-4">
              Ver a vitrine
            </a>
          </p>
        )}
        {error && (
          <p className="font-semibold text-red-700" role="alert">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}

function PerfilSection({
  session,
  profile,
  onSaved,
}: {
  session: Session;
  profile: Profile | null;
  onSaved: (p: Profile) => void;
}) {
  const [name, setName] = useState(profile?.name ?? session.user.user_metadata?.name ?? "");
  const [kind, setKind] = useState(profile?.kind ?? "contador");
  const [office, setOffice] = useState(profile?.office ?? "");
  const [city, setCity] = useState(profile?.city ?? "");
  const [uf, setUf] = useState(profile?.uf ?? "");
  const [specialty, setSpecialty] = useState(profile?.specialty ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    setError("");
    setBusy(true);
    try {
      const saved = await upsertProfile(session, {
        name: name.trim(),
        kind,
        office: office.trim() || undefined,
        city: city.trim() || undefined,
        uf: uf || undefined,
        specialty: specialty.trim() || undefined,
      });
      onSaved(saved);
      setMsg("Perfil salvo.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para salvar o perfil agora.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <p className="text-sm font-black uppercase tracking-widest text-emerald-700">Meu perfil</p>
      <h1 className="mt-2 text-4xl font-black leading-tight">Como você aparece no portal</h1>
      <p className="mt-3 text-slate-600">
        É este perfil que assina seus posts e preenche seu card de serviços.
      </p>
      <form onSubmit={submit} className="mt-7 grid gap-4 bg-slate-100 p-5 md:p-7">
        <div>
          <label htmlFor="perfil-nome" className={labelClass}>
            Nome
          </label>
          <input
            id="perfil-nome"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome"
            className={inputClass}
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="perfil-tipo" className={labelClass}>
            Tipo
          </label>
          <select
            id="perfil-tipo"
            value={kind}
            onChange={(e) => setKind(e.target.value)}
            className={inputClass}
          >
            <option value="contador">Contador</option>
            <option value="assessoria">Assessoria contábil</option>
            <option value="empresa">Empresa</option>
            <option value="mei">MEI</option>
          </select>
        </div>
        <div>
          <label htmlFor="perfil-escritorio" className={labelClass}>
            Escritório
          </label>
          <input
            id="perfil-escritorio"
            value={office}
            onChange={(e) => setOffice(e.target.value)}
            placeholder="Nome do escritório (se tiver)"
            className={inputClass}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
          <div>
            <label htmlFor="perfil-cidade" className={labelClass}>
              Cidade
            </label>
            <input
              id="perfil-cidade"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Sua cidade"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="perfil-uf" className={labelClass}>
              UF
            </label>
            <select
              id="perfil-uf"
              value={uf}
              onChange={(e) => setUf(e.target.value)}
              className={inputClass}
            >
              <option value="">UF</option>
              {UFS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="perfil-especialidade" className={labelClass}>
            Especialidade
          </label>
          <input
            id="perfil-especialidade"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            placeholder="Ex.: MEI e Simples Nacional"
            className={inputClass}
          />
        </div>
        <button
          disabled={busy}
          className="bg-[#071b3a] px-4 py-3 font-black text-white disabled:opacity-50"
        >
          {busy ? "Salvando…" : "Salvar perfil"}
        </button>
        {msg && <p className="font-semibold text-emerald-800">{msg}</p>}
        {error && (
          <p className="font-semibold text-red-700" role="alert">
            {error}
          </p>
        )}
      </form>
    </div>
  );
}
