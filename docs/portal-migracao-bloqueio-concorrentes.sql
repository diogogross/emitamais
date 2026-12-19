-- EmitaGo portal — migração 19/12/2026
-- Bloqueio de concorrentes: post/serviço/comentário de usuário que mencione
-- outro emissor fiscal cai em moderação (pending), nunca publica direto.
-- Rodar inteiro no SQL Editor do projeto Supabase do portal (emitago-portal).
-- Idempotente: pode rodar de novo sem quebrar.
-- Mesma lista do front em src/lib/portal-concorrentes.ts — manter em sincronia.

-- Regex de marcas concorrentes (case-insensitive via ~*, \y = fronteira).
-- Post da comunidade: regras anteriores + concorrente -> pending.
create or replace function public.portal_moderate() returns trigger as $$
begin
  if (coalesce(new.title,'') || ' ' || coalesce(new.body,'')) ~*
     '(https?://|www\.|\y\d{2}\.?\d{3}\.?\d{3}/?\d{4}-?\d{2}\y|\y\d{3}\.?\d{3}\.?\d{3}-?\d{2}\y|whatsapp|\ypix\y|\(?\d{2}\)?\s?9?\d{4}-?\d{4})'
     or (coalesce(new.title,'') || ' ' || coalesce(new.body,'')) ~*
     '\y(conta\s?azul|bling(\s?erp)?|omie|iob|vhsys|emitte|enotas|nfe\.?io|tecnospeed|notanet|main[oô]|gest[aã]o\s?click|marketup|tiny\s?erp|olist|lexos|granatum|nibo)\y'
  then new.status := 'pending';
  elsif tg_op = 'UPDATE' and old.status = 'pending' then new.status := 'published';
  end if;
  return new;
end $$ language plpgsql;
drop trigger if exists trg_moderate_posts on public.community_posts;
create trigger trg_moderate_posts before insert or update on public.community_posts
  for each row execute function public.portal_moderate();

-- Serviço: idem. Telefone/e-mail nos campos próprios seguem legítimos.
create or replace function public.portal_moderate_service() returns trigger as $$
begin
  if (coalesce(new.office,'') || ' ' || coalesce(new.title,'') || ' ' ||
      coalesce(new.description,'') || ' ' || coalesce(new.specialties,'')) ~*
     '(https?://|www\.|\y\d{2}\.?\d{3}\.?\d{3}/?\d{4}-?\d{2}\y|\y\d{3}\.?\d{3}\.?\d{3}-?\d{2}\y|\ypix\y)'
     or (coalesce(new.office,'') || ' ' || coalesce(new.title,'') || ' ' ||
      coalesce(new.description,'') || ' ' || coalesce(new.specialties,'')) ~*
     '\y(conta\s?azul|bling(\s?erp)?|omie|iob|vhsys|emitte|enotas|nfe\.?io|tecnospeed|notanet|main[oô]|gest[aã]o\s?click|marketup|tiny\s?erp|olist|lexos|granatum|nibo)\y'
  then new.status := 'pending';
  elsif tg_op = 'UPDATE' and old.status = 'pending' then new.status := 'published';
  end if;
  return new;
end $$ language plpgsql;
drop trigger if exists trg_moderate_services on public.services;
create trigger trg_moderate_services before insert or update on public.services
  for each row execute function public.portal_moderate_service();

-- Comentário sem login: concorrente também segura para revisão.
create or replace function public.portal_moderate_comment() returns trigger as $$
begin
  if new.body ~* '(https?://|www\.|\y\d{2}\.?\d{3}\.?\d{3}/?\d{4}-?\d{2}\y|\y\d{3}\.?\d{3}\.?\d{3}-?\d{2}\y|whatsapp|\ypix\y)'
     or new.body ~* '\y(conta\s?azul|bling(\s?erp)?|omie|iob|vhsys|emitte|enotas|nfe\.?io|tecnospeed|notanet|main[oô]|gest[aã]o\s?click|marketup|tiny\s?erp|olist|lexos|granatum|nibo)\y'
  then new.status := 'pending'; end if;
  if coalesce(trim(new.author_name),'') = '' then new.author_name := 'Não identificado'; end if;
  return new;
end $$ language plpgsql;
drop trigger if exists trg_moderate_comments on public.comments;
create trigger trg_moderate_comments before insert on public.comments
  for each row execute function public.portal_moderate_comment();

-- Registro de tentativas (reincidência futura; ninguém é banido automático).
create table if not exists public.portal_moderation_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  kind text not null check (kind in ('post','service')),
  reason text not null default 'concorrente',
  created_at timestamptz not null default now()
);
alter table public.portal_moderation_attempts enable row level security;
drop policy if exists "attempts own insert" on public.portal_moderation_attempts;
create policy "attempts own insert" on public.portal_moderation_attempts
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "attempts own read" on public.portal_moderation_attempts;
create policy "attempts own read" on public.portal_moderation_attempts
  for select to authenticated using (auth.uid() = user_id);
