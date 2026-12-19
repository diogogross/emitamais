import { createFileRoute, Link } from "@tanstack/react-router";
import { adsenseHeadScript } from "@/lib/adsense";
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
import { PortalAvatar } from "@/components/portal-avatar";
import { MENSAGEM_CONCORRENTE, mencionaConcorrente } from "@/lib/portal-concorrentes";
import {
  PORTAL_CATEGORIES,
  UFS,
  createPost,
  createService,
  currentUser,
  deletePost,
  deleteService,
  fetchMyPosts,
  fetchMyServices,
  fetchProfile,
  logCompetitorAttempt,
  formatPhoneBR,
  pingIndexNow,
  portalConfigured,
  signIn,
  signInGoogle,
  signInMagicLink,
  signOut,
  signUp,
  updatePost,
  uploadLogo,
  updateService,
  upsertProfile,
  validEmail,
  validPhoneBR,
  type CommunityPost,
  type Profile,
  type Service,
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
    scripts: [adsenseHeadScript],
  }),
  component: PainelPage,
});

type Section = "inicio" | "postar" | "servicos" | "perfil";

// Menu do painel: somente estes 4 itens.
const MENU: { id: Section; label: string; icon: typeof Home }[] = [
  { id: "inicio", label: "Início", icon: Home },
  { id: "postar", label: "Postar no portal", icon: PenLine },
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
        <Link to="/blog" className="min-w-0"><span className="block text-xl font-black leading-tight tracking-tight sm:text-2xl">O portal fiscal e contábil <span className="text-emerald-400">de quem emite</span></span><span className="mt-1 block text-xs text-slate-300 sm:text-sm">Notícias, prazos, ferramentas e serviços para empresas, contadores e prestadores</span></Link>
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
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" /> Você escolhe o contato do card: telefone e e-mail aparecem para quem procura, e o pedido também chega pelo formulário.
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
          <span className="mt-3 block text-xl font-black">Postar no portal</span>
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


function SubTabs<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { id: T; label: string }[];
}) {
  return (
    <div className="mt-6 flex flex-wrap gap-2" role="tablist">
      {options.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={value === o.id}
          onClick={() => onChange(o.id)}
          className={`px-4 py-2.5 font-black ${
            value === o.id
              ? "bg-[#071b3a] text-white"
              : "bg-slate-100 text-slate-800 hover:bg-slate-200"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "pending")
    return (
      <span className="bg-amber-100 px-2 py-1 text-xs font-black uppercase tracking-wide text-amber-900">
        Em moderação
      </span>
    );
  return (
    <span className="bg-emerald-100 px-2 py-1 text-xs font-black uppercase tracking-wide text-emerald-900">
      Publicado
    </span>
  );
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("pt-BR");
  } catch {
    return "";
  }
}

function PostarSection({ session, profile }: { session: Session; profile: Profile | null }) {
  const [tab, setTab] = useState<"nova" | "minhas">("nova");
  const [editing, setEditing] = useState<CommunityPost | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string>(PORTAL_CATEGORIES[0]);
  const [body, setBody] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageOk, setImageOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [publishedUrl, setPublishedUrl] = useState("");
  const [mine, setMine] = useState<CommunityPost[] | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [listBusy, setListBusy] = useState(false);

  const loadMine = async () => {
    setListBusy(true);
    try {
      setMine(await fetchMyPosts(session));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para carregar suas postagens.");
    } finally {
      setListBusy(false);
    }
  };

  useEffect(() => {
    if (tab === "minhas" && mine === null) void loadMine();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const resetForm = () => {
    setEditing(null);
    setTitle("");
    setBody("");
    setImageUrl("");
    setImageOk(false);
    setCategory(PORTAL_CATEGORIES[0]);
  };

  const startEdit = (post: CommunityPost) => {
    setEditing(post);
    setTitle(post.title);
    setCategory(post.category);
    setBody(post.body);
    setImageUrl(post.image_url ?? "");
    setImageOk(Boolean(post.image_url));
    setMsg("");
    setError("");
    setPublishedUrl("");
    setTab("nova");
  };

  const remove = async (post: CommunityPost) => {
    setBusy(true);
    setMsg("");
    setError("");
    try {
      const done = await deletePost(session, post.id);
      if (!done) {
        setError(
          "A exclusão ainda não foi liberada no banco do portal. Tente de novo em breve — sua postagem continua como está.",
        );
        return;
      }
      setMine((rows) => (rows ?? []).filter((r) => r.id !== post.id));
      setConfirmDelete(null);
      if (editing?.id === post.id) resetForm();
      setMsg("Publicação excluída.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para excluir agora.");
    } finally {
      setBusy(false);
    }
  };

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
    if (mencionaConcorrente(title, body)) {
      void logCompetitorAttempt(session, "post");
      setError(MENSAGEM_CONCORRENTE);
      return;
    }
    if (imageUrl.trim() && !/^https?:\/\//i.test(imageUrl.trim())) {
      setError("A imagem precisa ser um link começando com http:// ou https://.");
      return;
    }
    setBusy(true);
    try {
      const input = {
        author_name:
          profile?.name || session.user.user_metadata?.name || session.user.email || "Contador",
        city: profile?.city || undefined,
        uf: profile?.uf || undefined,
        category,
        title: title.trim(),
        body: body.trim(),
        image_url: imageUrl.trim() || undefined,
      };
      const post = editing
        ? await updatePost(session, editing.id, input)
        : await createPost(session, input);
      const url = post?.id
        ? `https://www.emitago.com.br/blog/comunidade/${post.id}`
        : "https://www.emitago.com.br/blog";
      void pingIndexNow(url);
      setPublishedUrl(post?.id ? `/blog/comunidade/${post.id}` : "/blog");
      setMsg(
        post?.status === "pending"
          ? "Enviado para moderação. Aparece no portal assim que for aprovado."
          : editing
            ? "Alterações salvas e já valendo no portal!"
            : "Publicado! Seu post já entrou na editoria escolhida.",
      );
      resetForm();
      setMine(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para publicar agora.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <p className="text-sm font-black uppercase tracking-widest text-emerald-700">
        Postar no portal
      </p>
      <h1 className="mt-2 text-4xl font-black leading-tight">
        {tab === "minhas"
          ? "Minhas postagens"
          : editing
            ? "Editar publicação"
            : "Nova publicação na comunidade"}
      </h1>
      <SubTabs
        value={tab}
        onChange={setTab}
        options={[
          { id: "nova", label: editing ? "Editando publicação" : "Nova publicação" },
          { id: "minhas", label: "Minhas postagens" },
        ]}
      />

      {tab === "minhas" ? (
        <div className="mt-7">
          {msg && <p className="mb-4 font-semibold text-emerald-800">{msg}</p>}
          {error && (
            <p className="mb-4 font-semibold text-red-700" role="alert">
              {error}
            </p>
          )}
          {listBusy && mine === null ? (
            <p className="py-10 text-center font-bold text-slate-500">Carregando suas postagens…</p>
          ) : mine && mine.length ? (
            <ul className="grid gap-3">
              {mine.map((post) => (
                <li key={post.id} className="border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <PortalAvatar
                      name={post.author_name}
                      logoUrl={post.author_logo_url}
                      className="h-9 w-9 text-xs"
                    />
                    <StatusBadge status={post.status} />
                    <span className="text-sm font-bold text-slate-500">
                      {post.category} · {formatDate(post.created_at)}
                    </span>
                  </div>
                  <p className="mt-2 text-lg font-black leading-tight">{post.title}</p>
                  <p className="mt-1 line-clamp-2 text-slate-600">{post.body}</p>
                  {confirmDelete === post.id ? (
                    <div className="mt-4 flex flex-wrap items-center gap-2 bg-red-50 p-3">
                      <span className="font-bold text-red-900">Excluir esta publicação?</span>
                      <button
                        disabled={busy}
                        onClick={() => void remove(post)}
                        className="bg-red-600 px-4 py-2 font-black text-white disabled:opacity-50"
                      >
                        {busy ? "Excluindo…" : "Sim, excluir"}
                      </button>
                      <button
                        disabled={busy}
                        onClick={() => setConfirmDelete(null)}
                        className="border border-slate-300 bg-white px-4 py-2 font-bold"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        onClick={() => startEdit(post)}
                        className="bg-[#071b3a] px-4 py-2 font-black text-white"
                      >
                        Editar
                      </button>
                      {post.status === "published" && (
                        <a
                          href={`/blog/comunidade/${post.id}`}
                          className="border border-slate-300 px-4 py-2 font-bold"
                        >
                          Ver no portal
                        </a>
                      )}
                      <button
                        onClick={() => setConfirmDelete(post.id)}
                        className="border border-red-300 px-4 py-2 font-bold text-red-700"
                      >
                        Excluir
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="bg-slate-100 p-6">
              <p className="font-bold text-slate-700">Você ainda não postou nada.</p>
              <button
                onClick={() => setTab("nova")}
                className="mt-3 bg-emerald-500 px-4 py-2.5 font-black text-[#071b3a]"
              >
                Fazer a primeira publicação
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <p className="mt-3 text-slate-600">
            Escolha a editoria: é nela que seu post aparece no portal. Sem dado de cliente, CPF,
            CNPJ, telefone ou Pix no texto.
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
            <div className="flex flex-wrap gap-2">
              <button
                disabled={busy}
                className="flex-1 bg-emerald-500 px-4 py-3 font-black text-[#071b3a] disabled:opacity-50"
              >
                {busy
                  ? "Salvando…"
                  : editing
                    ? "Salvar alterações"
                    : "Publicar no portal"}
              </button>
              {editing && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={resetForm}
                  className="border border-slate-300 bg-white px-4 py-3 font-bold"
                >
                  Cancelar edição
                </button>
              )}
            </div>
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
        </>
      )}
    </div>
  );
}

function ServicosSection({ session, profile }: { session: Session; profile: Profile | null }) {
  const [tab, setTab] = useState<"novo" | "meus">("novo");
  const [editing, setEditing] = useState<Service | null>(null);
  const [office, setOffice] = useState(profile?.office ?? "");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [specialties, setSpecialties] = useState(profile?.specialty ?? "");
  const [city, setCity] = useState(profile?.city ?? "");
  const [uf, setUf] = useState(profile?.uf ?? "");
  const [phone, setPhone] = useState(profile?.phone ?? "");
  const [email, setEmail] = useState(profile?.email ?? session.user.email ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [mine, setMine] = useState<Service[] | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [listBusy, setListBusy] = useState(false);

  const loadMine = async () => {
    setListBusy(true);
    try {
      setMine(await fetchMyServices(session));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para carregar seus serviços.");
    } finally {
      setListBusy(false);
    }
  };

  useEffect(() => {
    if (tab === "meus" && mine === null) void loadMine();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const resetForm = () => {
    setEditing(null);
    setTitle("");
    setDescription("");
    setOffice(profile?.office ?? "");
    setSpecialties(profile?.specialty ?? "");
    setCity(profile?.city ?? "");
    setUf(profile?.uf ?? "");
    setPhone(profile?.phone ?? "");
    setEmail(profile?.email ?? session.user.email ?? "");
  };

  const startEdit = (service: Service) => {
    setEditing(service);
    setOffice(service.office);
    setTitle(service.title);
    setDescription(service.description);
    setSpecialties(service.specialties ?? "");
    setCity(service.city);
    setUf(service.uf);
    setPhone(service.phone ?? profile?.phone ?? "");
    setEmail(service.email ?? profile?.email ?? session.user.email ?? "");
    setMsg("");
    setError("");
    setTab("novo");
  };

  const remove = async (service: Service) => {
    setBusy(true);
    setMsg("");
    setError("");
    try {
      const done = await deleteService(session, service.id);
      if (!done) {
        setError(
          "A exclusão ainda não foi liberada no banco do portal. Tente de novo em breve — seu card continua como está.",
        );
        return;
      }
      setMine((rows) => (rows ?? []).filter((r) => r.id !== service.id));
      setConfirmDelete(null);
      if (editing?.id === service.id) resetForm();
      setMsg("Serviço excluído da vitrine.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para excluir agora.");
    } finally {
      setBusy(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    setError("");
    if (phone.trim() && !validPhoneBR(phone)) {
      setError("Confira o telefone: precisa ter DDD + número, ex.: (54) 99999-0000.");
      return;
    }
    if (email.trim() && !validEmail(email)) {
      setError("Confira o e-mail de contato.");
      return;
    }
    if (mencionaConcorrente(office, title, description, specialties)) {
      void logCompetitorAttempt(session, "service");
      setError(MENSAGEM_CONCORRENTE);
      return;
    }
    setBusy(true);
    try {
      const input = {
        office: office.trim(),
        title: title.trim(),
        description: description.trim(),
        specialties: specialties.trim() || undefined,
        city: city.trim(),
        uf,
        phone: phone.trim() ? formatPhoneBR(phone) : undefined,
        email: email.trim() || undefined,
      };
      const service = editing
        ? await updateService(session, editing.id, input)
        : await createService(session, input);
      void pingIndexNow("https://www.emitago.com.br/blog/servicos");
      setMsg(
        service?.status === "pending"
          ? "Card enviado para moderação. Ele aparece na vitrine assim que for aprovado."
          : editing
            ? "Alterações salvas e já valendo na vitrine!"
            : "Card publicado na vitrine de serviços!",
      );
      if (service?.contact_saved === false && (input.phone || input.email)) {
        setMsg(
          (m) =>
            `${m} O telefone/e-mail ainda não foram gravados no banco — salve de novo em breve para eles aparecerem no card.`,
        );
      }
      resetForm();
      setMine(null);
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
      <h1 className="mt-2 text-4xl font-black leading-tight">
        {tab === "meus"
          ? "Meus serviços"
          : editing
            ? "Editar serviço"
            : "Seu card na vitrine de contadores"}
      </h1>
      <SubTabs
        value={tab}
        onChange={setTab}
        options={[
          { id: "novo", label: editing ? "Editando serviço" : "Novo serviço" },
          { id: "meus", label: "Meus serviços" },
        ]}
      />

      {tab === "meus" ? (
        <div className="mt-7">
          {msg && <p className="mb-4 font-semibold text-emerald-800">{msg}</p>}
          {error && (
            <p className="mb-4 font-semibold text-red-700" role="alert">
              {error}
            </p>
          )}
          {listBusy && mine === null ? (
            <p className="py-10 text-center font-bold text-slate-500">Carregando seus serviços…</p>
          ) : mine && mine.length ? (
            <ul className="grid gap-3">
              {mine.map((service) => (
                <li key={service.id} className="border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <PortalAvatar
                      name={service.office}
                      logoUrl={service.author_logo_url}
                      className="h-10 w-10 text-sm"
                    />
                    <StatusBadge status={service.status} />
                    <span className="text-sm font-bold text-slate-500">
                      {service.city}/{service.uf} · {formatDate(service.created_at)}
                    </span>
                  </div>
                  <p className="mt-2 text-lg font-black leading-tight">{service.office}</p>
                  <p className="font-bold text-emerald-800">{service.title}</p>
                  <p className="mt-1 line-clamp-2 text-slate-600">{service.description}</p>
                  {(service.phone || service.email) && (
                    <p className="mt-2 text-sm font-semibold text-slate-600">
                      {[service.phone, service.email].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  {confirmDelete === service.id ? (
                    <div className="mt-4 flex flex-wrap items-center gap-2 bg-red-50 p-3">
                      <span className="font-bold text-red-900">Excluir este serviço?</span>
                      <button
                        disabled={busy}
                        onClick={() => void remove(service)}
                        className="bg-red-600 px-4 py-2 font-black text-white disabled:opacity-50"
                      >
                        {busy ? "Excluindo…" : "Sim, excluir"}
                      </button>
                      <button
                        disabled={busy}
                        onClick={() => setConfirmDelete(null)}
                        className="border border-slate-300 bg-white px-4 py-2 font-bold"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        onClick={() => startEdit(service)}
                        className="bg-[#071b3a] px-4 py-2 font-black text-white"
                      >
                        Editar
                      </button>
                      {service.status === "published" && (
                        <a
                          href={`/blog/servicos#${service.id}`}
                          className="border border-slate-300 px-4 py-2 font-bold"
                        >
                          Ver na vitrine
                        </a>
                      )}
                      <button
                        onClick={() => setConfirmDelete(service.id)}
                        className="border border-red-300 px-4 py-2 font-bold text-red-700"
                      >
                        Excluir
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="bg-slate-100 p-6">
              <p className="font-bold text-slate-700">Você ainda não tem card na vitrine.</p>
              <button
                onClick={() => setTab("novo")}
                className="mt-3 bg-emerald-500 px-4 py-2.5 font-black text-[#071b3a]"
              >
                Criar meu card de serviços
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <p className="mt-3 text-slate-600">
            Quem procura contador busca por serviço, cidade e UF. Telefone e e-mail que você
            informar aqui aparecem no card para o cliente te chamar direto — e o pedido pelo
            formulário continua valendo.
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
                placeholder="O que você faz, para quem e como atende (online, presencial…)."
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
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="servico-telefone" className={labelClass}>
                  Telefone / WhatsApp
                </label>
                <input
                  id="servico-telefone"
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
                  placeholder="(54) 99999-0000"
                  className={inputClass}
                  autoComplete="tel"
                />
                <p className="mt-1.5 text-sm text-slate-500">
                  Aparece no card. Já puxamos do seu perfil, se tiver.
                </p>
              </div>
              <div>
                <label htmlFor="servico-email" className={labelClass}>
                  E-mail de contato
                </label>
                <input
                  id="servico-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contato@escritorio.com.br"
                  className={inputClass}
                  autoComplete="email"
                />
                <p className="mt-1.5 text-sm text-slate-500">Aparece no card.</p>
              </div>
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
            <div className="flex flex-wrap gap-2">
              <button
                disabled={busy}
                className="flex-1 bg-emerald-500 px-4 py-3 font-black text-[#071b3a] disabled:opacity-50"
              >
                {busy ? "Salvando…" : editing ? "Salvar alterações" : "Publicar card de serviços"}
              </button>
              {editing && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={resetForm}
                  className="border border-slate-300 bg-white px-4 py-3 font-bold"
                >
                  Cancelar edição
                </button>
              )}
            </div>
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
        </>
      )}
    </div>
  );
}

// Compacta a logo no navegador: recorta quadrada, máx. 256×256, WebP leve.
// Meta: poucos KB por logo, para não pesar no banco/servidor.
async function compressLogo(file: File): Promise<{ blob: Blob; kb: number }> {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const sx = (bitmap.width - side) / 2;
  const sy = (bitmap.height - side) / 2;
  for (const [size, quality] of [
    [256, 0.82],
    [256, 0.65],
    [192, 0.65],
    [160, 0.6],
    [128, 0.55],
  ] as const) {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) break;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(bitmap, sx, sy, side, side, 0, 0, size, size);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", quality),
    );
    if (blob && blob.size <= 30 * 1024) return { blob, kb: Math.max(1, Math.round(blob.size / 1024)) };
    if (blob && size === 128) return { blob, kb: Math.max(1, Math.round(blob.size / 1024)) };
  }
  throw new Error("Não deu para compactar essa imagem. Tente outra logo (PNG ou JPG).");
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
  const [address, setAddress] = useState(profile?.address ?? "");
  const [phone, setPhone] = useState(profile?.phone ?? "");
  const [email, setEmail] = useState(profile?.email ?? session.user.email ?? "");
  const [logoUrl, setLogoUrl] = useState<string | null>(profile?.logo_url ?? null);
  const [logoBusy, setLogoBusy] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const onLogo = async (file: File | undefined) => {
    if (!file) return;
    setMsg("");
    setError("");
    if (!file.type.startsWith("image/")) {
      setError("Escolha um arquivo de imagem para a logo (PNG, JPG ou WebP).");
      return;
    }
    setLogoBusy(true);
    try {
      const { blob, kb } = await compressLogo(file);
      const url = await uploadLogo(session, blob);
      setLogoUrl(url);
      setMsg(`Logo enviada e compactada para ${kb} KB. Salve o perfil para ela aparecer nas suas publicações.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para enviar a logo agora.");
    } finally {
      setLogoBusy(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    setError("");
    if (phone.trim() && !validPhoneBR(phone)) {
      setError("Confira o telefone: precisa ter DDD + número, ex.: (54) 99999-0000.");
      return;
    }
    if (email.trim() && !validEmail(email)) {
      setError("Confira o e-mail.");
      return;
    }
    setBusy(true);
    try {
      const saved = await upsertProfile(session, {
        name: name.trim(),
        kind,
        office: office.trim() || undefined,
        city: city.trim() || undefined,
        uf: uf || undefined,
        specialty: specialty.trim() || undefined,
        address: address.trim() || undefined,
        phone: phone.trim() ? formatPhoneBR(phone) : undefined,
        email: email.trim() || undefined,
        logo_url: logoUrl || undefined,
      });
      onSaved(saved);
      setMsg(
        saved.fields_saved === false
          ? "Perfil salvo. Endereço/telefone/e-mail/logo ainda não foram gravados no banco — salve de novo em breve."
          : "Perfil salvo. Telefone e e-mail já entram sozinhos nas suas próximas publicações.",
      );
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
        É este perfil que assina seus posts e preenche seu card de serviços. Telefone e e-mail
        daqui são puxados automaticamente nas publicações.
      </p>
      <form onSubmit={submit} className="mt-7 grid gap-4 bg-slate-100 p-5 md:p-7">
        <div className="flex flex-wrap items-center gap-4">
          <PortalAvatar name={name || office || "?"} logoUrl={logoUrl} className="h-20 w-20 text-2xl" />
          <div>
            <label htmlFor="perfil-logo" className={labelClass}>
              Logo (foto de perfil)
            </label>
            <input
              id="perfil-logo"
              type="file"
              accept="image/*"
              disabled={logoBusy}
              onChange={(e) => void onLogo(e.target.files?.[0])}
              className="block text-sm font-semibold text-slate-700 file:mr-3 file:border-0 file:bg-[#071b3a] file:px-4 file:py-2 file:font-black file:text-white"
            />
            <p className="mt-1.5 text-sm text-slate-500">
              {logoBusy
                ? "Compactando e enviando…"
                : "A gente compacta sozinho para poucos KB. Aparece redonda, estilo perfil, nos seus posts e no card de serviços."}
            </p>
            {logoUrl && (
              <button
                type="button"
                onClick={() => setLogoUrl(null)}
                className="mt-1 text-sm font-bold text-red-700 underline underline-offset-4"
              >
                Remover logo
              </button>
            )}
          </div>
        </div>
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
        <div>
          <label htmlFor="perfil-endereco" className={labelClass}>
            Endereço
          </label>
          <input
            id="perfil-endereco"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Rua, número, bairro"
            className={inputClass}
            autoComplete="street-address"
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
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="perfil-telefone" className={labelClass}>
              Telefone / WhatsApp
            </label>
            <input
              id="perfil-telefone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
              placeholder="(54) 99999-0000"
              className={inputClass}
              autoComplete="tel"
            />
          </div>
          <div>
            <label htmlFor="perfil-email" className={labelClass}>
              E-mail
            </label>
            <input
              id="perfil-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contato@escritorio.com.br"
              className={inputClass}
              autoComplete="email"
            />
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
          disabled={busy || logoBusy}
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
