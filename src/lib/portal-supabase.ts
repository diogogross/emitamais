// Portal EmitaGo Notícias Fiscais — cliente Supabase via REST/Auth (sem dependência nova).
// Banco separado, só do portal. Configurar VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY na Vercel.
const URL_BASE = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, "");
const ANON = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const portalConfigured = Boolean(URL_BASE && ANON);

export const PORTAL_CATEGORIES = ["MEI","NF-e","NFS-e","NFC-e","CT-e","MDF-e","CIOT","Reforma 2027","Profissões","Certificado A1","Contadores"] as const;
export const UFS = ["AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"] as const;

export type Profile = { id: string; name: string; kind: string; office?: string; city?: string; uf?: string; specialty?: string; address?: string | null; phone?: string | null; email?: string | null; logo_url?: string | null; is_partner?: boolean; fields_saved?: boolean };
export type CommunityPost = { id: string; user_id: string; author_name: string; city?: string; uf?: string; category: string; title: string; body: string; image_url?: string | null; status: string; created_at: string; updated_at?: string; author_logo_url?: string | null };
export type Service = { id: string; user_id: string; office: string; title: string; description: string; specialties?: string; city: string; uf: string; phone?: string | null; email?: string | null; status: string; is_partner?: boolean; created_at: string; contact_saved?: boolean; author_logo_url?: string | null };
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


// Logo do autor vem do perfil (avatar redondo). Se a coluna ainda não existir
// no banco, segue sem logo em vez de quebrar a listagem.
async function withAuthorLogos<T extends { user_id: string; author_logo_url?: string | null }>(rows: T[]): Promise<T[]> {
  const ids = [...new Set(rows.map((r) => r.user_id).filter(Boolean))];
  if (!ids.length) return rows;
  try {
    const profiles = await req(`/rest/v1/profiles?select=id,logo_url&id=in.(${ids.join(",")})`) as { id: string; logo_url?: string | null }[];
    const map = new Map(profiles.map((pr) => [pr.id, pr.logo_url ?? null]));
    return rows.map((r) => ({ ...r, author_logo_url: map.get(r.user_id) ?? null }));
  } catch {
    return rows;
  }
}

export async function fetchPosts(category?: string): Promise<CommunityPost[]> {
  if (!portalConfigured) return [];
  const q = category && category !== "Últimas" ? `&category=eq.${encodeURIComponent(category)}` : "";
  const rows = await req(`/rest/v1/community_posts?select=*&status=eq.published&order=created_at.desc&limit=30${q}`) as CommunityPost[];
  return withAuthorLogos(rows);
}
export async function fetchPost(id: string): Promise<CommunityPost | null> {
  if (!portalConfigured) return null;
  const rows = await req(`/rest/v1/community_posts?select=*&id=eq.${encodeURIComponent(id)}&status=eq.published`) as CommunityPost[];
  const [post] = await withAuthorLogos(rows);
  return post ?? null;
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
  const rows = await req(path) as Service[];
  return withAuthorLogos(rows);
}
export type ServiceInput = { office: string; title: string; description: string; specialties?: string; city: string; uf: string; phone?: string; email?: string };
export type PostInput = { author_name: string; city?: string; uf?: string; category: string; title: string; body: string; image_url?: string };

// Telefone BR: aceita com ou sem DDD/país, devolve formatado (11) 98765-4321.
export function formatPhoneBR(value: string): string {
  let d = value.replace(/\D/g, "");
  if (d.startsWith("55") && d.length > 11) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
export function validPhoneBR(value: string): boolean {
  let d = value.replace(/\D/g, "");
  if (d.startsWith("55") && d.length > 11) d = d.slice(2);
  return d.length === 10 || d.length === 11;
}
export function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}
function missingContactColumns(err: unknown): boolean {
  const m = err instanceof Error ? err.message : "";
  return /(phone|email)/i.test(m) && /(column|coluna|schema)/i.test(m);
}

export async function fetchMyPosts(s: Session): Promise<CommunityPost[]> {
  const rows = await req(`/rest/v1/community_posts?select=*&user_id=eq.${s.user.id}&status=neq.removed&order=created_at.desc&limit=100`, {}, s.access_token) as CommunityPost[];
  return withAuthorLogos(rows);
}
export async function updatePost(s: Session, id: string, p: PostInput) {
  const rows = await req(`/rest/v1/community_posts?id=eq.${encodeURIComponent(id)}&user_id=eq.${s.user.id}`, { method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ ...p, image_url: p.image_url || null }) }, s.access_token) as CommunityPost[];
  if (!rows[0]) throw new Error("Não encontramos essa publicação na sua conta.");
  return rows[0];
}
export async function deletePost(s: Session, id: string): Promise<boolean> {
  const rows = await req(`/rest/v1/community_posts?id=eq.${encodeURIComponent(id)}&user_id=eq.${s.user.id}`, { method: "DELETE",
    headers: { Prefer: "return=representation" } }, s.access_token) as CommunityPost[];
  return rows.length > 0;
}
export async function fetchMyServices(s: Session): Promise<Service[]> {
  const rows = await req(`/rest/v1/services?select=*&user_id=eq.${s.user.id}&status=neq.removed&order=created_at.desc&limit=100`, {}, s.access_token) as Service[];
  return withAuthorLogos(rows);
}
export async function createService(s: Session, v: ServiceInput) {
  const payload = { ...v, phone: v.phone?.trim() || null, email: v.email?.trim() || null, user_id: s.user.id };
  try {
    const rows = await req("/rest/v1/services", { method: "POST", headers: { Prefer: "return=representation" },
      body: JSON.stringify(payload) }, s.access_token) as Service[];
    return { ...rows[0], contact_saved: true };
  } catch (err) {
    // Banco ainda sem as colunas de contato: publica sem telefone/e-mail em vez de travar.
    if (!missingContactColumns(err)) throw err;
    const { phone: _phone, email: _email, ...rest } = payload;
    const rows = await req("/rest/v1/services", { method: "POST", headers: { Prefer: "return=representation" },
      body: JSON.stringify(rest) }, s.access_token) as Service[];
    return { ...rows[0], phone: payload.phone, email: payload.email, contact_saved: false };
  }
}
export async function updateService(s: Session, id: string, v: ServiceInput) {
  const payload = { ...v, phone: v.phone?.trim() || null, email: v.email?.trim() || null };
  const patch = async (body: object) => req(`/rest/v1/services?id=eq.${encodeURIComponent(id)}&user_id=eq.${s.user.id}`,
    { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(body) }, s.access_token) as Promise<Service[]>;
  try {
    const rows = await patch(payload);
    if (!rows[0]) throw new Error("Não encontramos esse serviço na sua conta.");
    return { ...rows[0], contact_saved: true };
  } catch (err) {
    if (!missingContactColumns(err)) throw err;
    const { phone: _phone, email: _email, ...rest } = payload;
    const rows = await patch(rest);
    if (!rows[0]) throw new Error("Não encontramos esse serviço na sua conta.");
    return { ...rows[0], phone: payload.phone, email: payload.email, contact_saved: false };
  }
}
export async function deleteService(s: Session, id: string): Promise<boolean> {
  const rows = await req(`/rest/v1/services?id=eq.${encodeURIComponent(id)}&user_id=eq.${s.user.id}`, { method: "DELETE",
    headers: { Prefer: "return=representation" } }, s.access_token) as Service[];
  return rows.length > 0;
}
export async function fetchProfile(s: Session): Promise<Profile | null> {
  const rows = await req(`/rest/v1/profiles?select=*&id=eq.${s.user.id}`, {}, s.access_token) as Profile[];
  return rows[0] ?? null;
}
export async function upsertProfile(s: Session, p: Omit<Profile, "id" | "is_partner" | "fields_saved">) {
  const payload = { ...p, address: p.address?.trim() || null, phone: p.phone?.trim() || null,
    email: p.email?.trim() || null, logo_url: p.logo_url || null, id: s.user.id };
  const post = async (body: object) => req("/rest/v1/profiles", { method: "POST",
    headers: { Prefer: "return=representation,resolution=merge-duplicates" },
    body: JSON.stringify(body) }, s.access_token) as Promise<Profile[]>;
  try {
    const rows = await post(payload);
    return { ...rows[0], fields_saved: true };
  } catch (err) {
    const m = err instanceof Error ? err.message : "";
    if (!/(address|phone|email|logo_url)/i.test(m) || !/(column|coluna|schema)/i.test(m)) throw err;
    const { address: _a, phone: _p, email: _e, logo_url: _l, ...rest } = payload;
    const rows = await post(rest);
    return { ...rows[0], address: payload.address, phone: payload.phone, email: payload.email,
      logo_url: payload.logo_url, fields_saved: false };
  }
}
// Logo já compactada no navegador (WebP pequeno). Sobe p/ bucket "logos" na
// pasta do próprio usuário e devolve a URL pública com versão p/ não cachear velha.
export async function uploadLogo(s: Session, blob: Blob): Promise<string> {
  if (!portalConfigured) throw new Error("Portal ainda em configuração.");
  const path = `${s.user.id}/logo.webp`;
  const r = await fetch(`${URL_BASE}/storage/v1/object/logos/${path}`, {
    method: "POST",
    headers: { apikey: ANON ?? "", Authorization: `Bearer ${s.access_token}`,
      "Content-Type": "image/webp", "x-upsert": "true", "cache-control": "3600" },
    body: blob,
  });
  if (!r.ok) {
    const text = await r.text();
    let message = "Não deu para enviar a logo agora.";
    try { message = (JSON.parse(text) as { message?: string }).message || message; } catch { /* mantém */ }
    if (/bucket/i.test(message)) message = "O espaço das logos ainda está sendo liberado. Tente de novo em breve.";
    throw new Error(message);
  }
  return `${URL_BASE}/storage/v1/object/public/logos/${path}?v=${Date.now()}`;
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

// Registro de tentativa de divulgar concorrente (reincidência futura).
// Fire-and-forget: se a tabela ainda não existir, ignora sem travar o aviso.
export async function logCompetitorAttempt(s: Session, kind: "post" | "service") {
  try {
    await req("/rest/v1/portal_moderation_attempts", { method: "POST",
      body: JSON.stringify({ user_id: s.user.id, kind, reason: "concorrente" }) }, s.access_token);
  } catch { /* aviso ao usuário não depende do registro */ }
}
