// Portal EmitaGo Notícias Fiscais — cliente Supabase via REST/Auth (sem dependência nova).
// Banco separado, só do portal. Configurar VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY na Vercel.
const URL_BASE = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, "");
const ANON = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const portalConfigured = Boolean(URL_BASE && ANON);

export const PORTAL_CATEGORIES = ["MEI","NF-e","NFS-e","NFC-e","CT-e","MDF-e","CIOT","Reforma 2027","Profissões","Certificado A1","Contadores"] as const;
export const UFS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"] as const;

export type Profile = { id: string; name: string; kind: string; office?: string; city?: string; uf?: string; specialty?: string; is_partner?: boolean };
export type CommunityPost = { id: string; user_id: string; author_name: string; city?: string; uf?: string; category: string; title: string; body: string; image_url?: string; status: string; created_at: string };
export type Service = { id: string; user_id: string; office: string; title: string; description: string; specialties?: string; city: string; uf: string; status: string; is_partner?: boolean; created_at: string };
export type PortalComment = { id: string; post_ref: string; author_name: string; body: string; status: string; created_at: string };
export type Session = { access_token: string; refresh_token?: string; user: { id: string; email?: string; user_metadata?: Record<string, string> } };

const KEY = "emitago-portal-session";
function headers(token?: string, extra: Record<string,string> = {}) {
  return { apikey: ANON ?? "", Authorization: `Bearer ${token ?? ANON ?? ""}`, "Content-Type": "application/json", ...extra };
}
async function req(path: string, init: RequestInit = {}, token?: string) {
  if (!portalConfigured) throw new Error("Portal ainda em configuração. Tente de novo em breve.");
  const r = await fetch(`${URL_BASE}${path}`, { ...init, headers: { ...headers(token), ...(init.headers as object) } });
  const text = await r.text();
  let data: unknown = null; try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!r.ok) {
    const m = (data as { msg?: string; message?: string; error_description?: string }) ?? {};
    throw new Error(m.error_description || m.msg || m.message || "Não deu certo agora. Confira os dados e tente de novo.");
  }
  return data;
}
function saveSession(data: unknown): Session {
  const s = data as Session;
  if (s?.access_token) localStorage.setItem(KEY, JSON.stringify(s));
  return s;
}
export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  // Tokens voltam no hash após Google / link mágico.
  if (window.location.hash.includes("access_token=")) {
    const p = new URLSearchParams(window.location.hash.slice(1));
    const s: Session = { access_token: p.get("access_token") ?? "", refresh_token: p.get("refresh_token") ?? undefined,
      user: { id: "", email: undefined } };
    localStorage.setItem(KEY, JSON.stringify(s));
    history.replaceState(null, "", window.location.pathname + window.location.search);
    return s;
  }
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; }
}
export async function currentUser(): Promise<Session | null> {
  const s = getSession(); if (!s?.access_token) return null;
  try { const user = await req("/auth/v1/user", {}, s.access_token) as Session["user"];
    const next = { ...s, user }; localStorage.setItem(KEY, JSON.stringify(next)); return next;
  } catch { localStorage.removeItem(KEY); return null; }
}
export async function signUp(email: string, password: string, name: string) {
  return saveSession(await req("/auth/v1/signup", { method: "POST", body: JSON.stringify({ email, password, data: { name } }) }));
}
export async function signIn(email: string, password: string) {
  return saveSession(await req("/auth/v1/token?grant_type=password", { method: "POST", body: JSON.stringify({ email, password }) }));
}
export async function signInMagicLink(email: string) {
  await req("/auth/v1/otp", { method: "POST", body: JSON.stringify({ email, create_user: true,
    options: { email_redirect_to: `${window.location.origin}/blog/painel` } }) });
}
export function signInGoogle() {
  if (!portalConfigured) throw new Error("Portal ainda em configuração.");
  const redirect = encodeURIComponent(`${window.location.origin}/blog/painel`);
  window.location.href = `${URL_BASE}/auth/v1/authorize?provider=google&redirect_to=${redirect}`;
}
export async function signOut() {
  const s = getSession();
  try { if (s) await req("/auth/v1/logout", { method: "POST" }, s.access_token); } catch { /* sessão local cai de qualquer jeito */ }
  localStorage.removeItem(KEY);
}

export async function fetchPosts(category?: string): Promise<CommunityPost[]> {
  if (!portalConfigured) return [];
  const q = category && category !== "Últimas" ? `&category=eq.${encodeURIComponent(category)}` : "";
  return req(`/rest/v1/community_posts?select=*&status=eq.published&order=created_at.desc&limit=30${q}`) as Promise<CommunityPost[]>;
}
export async function fetchPost(id: string): Promise<CommunityPost | null> {
  if (!portalConfigured) return null;
  const rows = await req(`/rest/v1/community_posts?select=*&id=eq.${encodeURIComponent(id)}&status=eq.published`) as CommunityPost[];
  return rows[0] ?? null;
}
export async function createPost(s: Session, p: { author_name: string; city?: string; uf?: string; category: string; title: string; body: string; image_url?: string }) {
  const rows = await req("/rest/v1/community_posts", { method: "POST",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ ...p, user_id: s.user.id, image_url: p.image_url || null }) }, s.access_token) as CommunityPost[];
  return rows[0];
}
export async function fetchServices(f: { q?: string; uf?: string; city?: string } = {}): Promise<Service[]> {
  if (!portalConfigured) return [];
  let path = "/rest/v1/services?select=*&status=eq.published&order=is_partner.desc,created_at.desc&limit=60";
  if (f.uf) path += `&uf=eq.${encodeURIComponent(f.uf)}`;
  if (f.city) path += `&city=ilike.*${encodeURIComponent(f.city)}*`;
  if (f.q) path += `&or=(title.ilike.*${encodeURIComponent(f.q)}*,description.ilike.*${encodeURIComponent(f.q)}*,specialties.ilike.*${encodeURIComponent(f.q)}*,office.ilike.*${encodeURIComponent(f.q)}*)`;
  return req(path) as Promise<Service[]>;
}
export async function createService(s: Session, v: { office: string; title: string; description: string; specialties?: string; city: string; uf: string }) {
  const rows = await req("/rest/v1/services", { method: "POST", headers: { Prefer: "return=representation" },
    body: JSON.stringify({ ...v, user_id: s.user.id }) }, s.access_token) as Service[];
  return rows[0];
}
export async function fetchProfile(s: Session): Promise<Profile | null> {
  const rows = await req(`/rest/v1/profiles?select=*&id=eq.${s.user.id}`, {}, s.access_token) as Profile[];
  return rows[0] ?? null;
}
export async function upsertProfile(s: Session, p: Omit<Profile, "id" | "is_partner">) {
  const rows = await req("/rest/v1/profiles", { method: "POST",
    headers: { Prefer: "return=representation,resolution=merge-duplicates" },
    body: JSON.stringify({ ...p, id: s.user.id }) }, s.access_token) as Profile[];
  return rows[0];
}
export async function fetchComments(postRef: string): Promise<PortalComment[]> {
  if (!portalConfigured) return [];
  return req(`/rest/v1/comments?select=*&post_ref=eq.${encodeURIComponent(postRef)}&status=eq.published&order=created_at.asc&limit=100`) as Promise<PortalComment[]>;
}
export async function createComment(postRef: string, authorName: string, body: string) {
  const rows = await req("/rest/v1/comments", { method: "POST", headers: { Prefer: "return=representation" },
    body: JSON.stringify({ post_ref: postRef, author_name: authorName.trim() || "Não identificado", body }) }) as PortalComment[];
  return rows[0];
}
export async function createContactRequest(serviceId: string, name: string, contact: string, message: string) {
  await req("/rest/v1/contact_requests", { method: "POST",
    body: JSON.stringify({ service_id: serviceId, name, contact, message }) });
}
// Indexação: avisa Bing/Yandex via IndexNow e deixa a URL pronta p/ Search Console.
export async function pingIndexNow(url: string) {
  try { await fetch(`https://www.bing.com/indexnow?url=${encodeURIComponent(url)}`, { mode: "no-cors" }); } catch { /* best-effort */ }
}
