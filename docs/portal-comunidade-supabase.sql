-- EmitaGo Notícias Fiscais — banco do portal (projeto Supabase NOVO, só do portal)
-- Rodar inteiro no SQL Editor do projeto novo e, em seguida,
-- docs/portal-migracao-editar-excluir-contato.sql (editar/excluir, contato, logo).
-- Depois ligar na Vercel:
-- VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY (Settings > API do projeto).
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null, kind text not null default 'contador',
  office text, city text, uf text, specialty text,
  is_partner boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null, city text, uf text,
  category text not null,
  title text not null check (char_length(title) between 12 and 180),
  body text not null check (char_length(body) between 20 and 5000),
  image_url text check (image_url is null or image_url ~ '^https?://'),
  status text not null default 'published' check (status in ('published','pending','removed')),
  created_at timestamptz not null default now()
);
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  office text not null, title text not null, description text not null,
  specialties text, city text not null, uf text not null,
  is_partner boolean not null default false,
  status text not null default 'published' check (status in ('published','pending','removed')),
  created_at timestamptz not null default now()
);
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_ref text not null, -- slug do artigo ou uuid do post da comunidade
  author_name text not null default 'Não identificado',
  body text not null check (char_length(body) between 2 and 2000),
  status text not null default 'published' check (status in ('published','pending','removed')),
  created_at timestamptz not null default now()
);
create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services(id) on delete cascade,
  name text not null, contact text not null, message text,
  created_at timestamptz not null default now()
);
create index if not exists idx_posts_status_created on public.community_posts(status, created_at desc);
create index if not exists idx_posts_category on public.community_posts(category, status);
create index if not exists idx_services_uf_city on public.services(uf, city, status);
create index if not exists idx_comments_ref on public.comments(post_ref, status, created_at);

-- Moderação automática: link, CPF/CNPJ, telefone ou Pix vai para revisão.
create or replace function public.portal_moderate() returns trigger as $$
begin
  if (coalesce(new.title,'') || ' ' || coalesce(new.body,'')) ~*
     '(https?://|www\.|\y\d{2}\.?\d{3}\.?\d{3}/?\d{4}-?\d{2}\y|\y\d{3}\.?\d{3}\.?\d{3}-?\d{2}\y|whatsapp|\ypix\y|\(?\d{2}\)?\s?9?\d{4}-?\d{4})'
  then new.status := 'pending'; end if;
  return new;
end $$ language plpgsql;
drop trigger if exists trg_moderate_posts on public.community_posts;
create trigger trg_moderate_posts before insert on public.community_posts
  for each row execute function public.portal_moderate();
-- comments não tem title: função própria
create or replace function public.portal_moderate_comment() returns trigger as $$
begin
  if new.body ~* '(https?://|www\.|\y\d{2}\.?\d{3}\.?\d{3}/?\d{4}-?\d{2}\y|\y\d{3}\.?\d{3}\.?\d{3}-?\d{2}\y|whatsapp|\ypix\y)'
  then new.status := 'pending'; end if;
  if coalesce(trim(new.author_name),'') = '' then new.author_name := 'Não identificado'; end if;
  return new;
end $$ language plpgsql;
drop trigger if exists trg_moderate_comments on public.comments;
create trigger trg_moderate_comments before insert on public.comments
  for each row execute function public.portal_moderate_comment();

alter table public.profiles enable row level security;
alter table public.community_posts enable row level security;
alter table public.services enable row level security;
alter table public.comments enable row level security;
alter table public.contact_requests enable row level security;

create policy "profiles public read" on public.profiles for select using (true);
create policy "profiles own write" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "profiles own update" on public.profiles for update to authenticated using (auth.uid() = id);
create policy "posts public read" on public.community_posts for select using (status = 'published' or auth.uid() = user_id);
create policy "posts own insert" on public.community_posts for insert to authenticated with check (auth.uid() = user_id);
create policy "posts own update" on public.community_posts for update to authenticated using (auth.uid() = user_id);
create policy "services public read" on public.services for select using (status = 'published' or auth.uid() = user_id);
create policy "services own insert" on public.services for insert to authenticated with check (auth.uid() = user_id);
create policy "services own update" on public.services for update to authenticated using (auth.uid() = user_id);
create policy "comments public read" on public.comments for select using (status = 'published');
create policy "comments anyone insert" on public.comments for insert to anon, authenticated with check (true);
create policy "contact anyone insert" on public.contact_requests for insert to anon, authenticated with check (true);
create policy "contact owner read" on public.contact_requests for select to authenticated
  using (exists (select 1 from public.services s where s.id = service_id and s.user_id = auth.uid()));
