-- EmitaGo Notícias Fiscais: comunidade multiusuário (Supabase)
-- Aplicar no projeto Supabase da EmitaGo e configurar VITE_SUPABASE_URL/VITE_SUPABASE_ANON_KEY.
create table if not exists public.community_questions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null, city text, editorial text not null,
  title text not null check (char_length(title) between 12 and 180),
  body text not null check (char_length(body) between 20 and 3000),
  status text not null default 'published' check (status in ('published','pending','removed')),
  created_at timestamptz not null default now()
);
alter table public.community_questions enable row level security;
create policy "public read published" on public.community_questions for select using (status='published');
create policy "authenticated insert own" on public.community_questions for insert to authenticated with check (auth.uid()=user_id);
create policy "author update own" on public.community_questions for update to authenticated using (auth.uid()=user_id);
-- Moderação: service role altera status para pending/removed; trigger/Edge Function deve
-- rebaixar para pending quando houver link, CPF/CNPJ, telefone ou dado pessoal.
