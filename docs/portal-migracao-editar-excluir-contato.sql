-- EmitaGo portal — migração 19/12/2026
-- Minhas postagens / Meus serviços (editar e excluir o que é seu),
-- telefone/e-mail no serviço, endereço/telefone/e-mail/logo no perfil.
-- Rodar inteiro no SQL Editor do projeto Supabase do portal (emitago-portal).
-- Idempotente: pode rodar de novo sem quebrar.

-- 1) Colunas novas -----------------------------------------------------------
alter table public.services add column if not exists phone text;
alter table public.services add column if not exists email text;
alter table public.services add column if not exists updated_at timestamptz not null default now();
alter table public.community_posts add column if not exists updated_at timestamptz not null default now();
alter table public.profiles add column if not exists address text;
alter table public.profiles add column if not exists phone text;
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists logo_url text;

-- 2) Excluir só o que é seu (update do dono já existia) -----------------------
drop policy if exists "posts own delete" on public.community_posts;
create policy "posts own delete" on public.community_posts
  for delete to authenticated using (auth.uid() = user_id);
drop policy if exists "services own delete" on public.services;
create policy "services own delete" on public.services
  for delete to authenticated using (auth.uid() = user_id);
-- update com with check (não dá para passar o registro para outro dono)
drop policy if exists "posts own update" on public.community_posts;
create policy "posts own update" on public.community_posts
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "services own update" on public.services;
create policy "services own update" on public.services
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 3) Trava de campos sensíveis ----------------------------------------------
-- Dono não se auto-aprova, não vira parceiro sozinho e não troca o dono.
create or replace function public.portal_guard_post() returns trigger as $$
begin
  if tg_op = 'INSERT' then
    new.status := 'published';
  else
    new.user_id := old.user_id;
    new.created_at := old.created_at;
    new.status := old.status;
    new.updated_at := now();
  end if;
  return new;
end $$ language plpgsql;
create or replace function public.portal_guard_service() returns trigger as $$
begin
  if tg_op = 'INSERT' then
    new.status := 'published';
    new.is_partner := false;
  else
    new.user_id := old.user_id;
    new.created_at := old.created_at;
    new.status := old.status;
    new.is_partner := old.is_partner;
    new.updated_at := now();
  end if;
  return new;
end $$ language plpgsql;
create or replace function public.portal_guard_profile() returns trigger as $$
begin
  if tg_op = 'INSERT' then
    new.is_partner := false;
  else
    new.id := old.id;
    new.is_partner := old.is_partner;
  end if;
  return new;
end $$ language plpgsql;
drop trigger if exists trg_a_guard_posts on public.community_posts;
create trigger trg_a_guard_posts before insert or update on public.community_posts
  for each row execute function public.portal_guard_post();
drop trigger if exists trg_a_guard_services on public.services;
create trigger trg_a_guard_services before insert or update on public.services
  for each row execute function public.portal_guard_service();
drop trigger if exists trg_a_guard_profiles on public.profiles;
create trigger trg_a_guard_profiles before insert or update on public.profiles
  for each row execute function public.portal_guard_profile();

-- 4) Moderação automática também na edição ----------------------------------
-- Post: link/CPF/CNPJ/telefone/Pix no título ou texto -> pending.
-- Se a edição limpar o problema, volta a published.
create or replace function public.portal_moderate() returns trigger as $$
begin
  if (coalesce(new.title,'') || ' ' || coalesce(new.body,'')) ~*
     '(https?://|www\.|\y\d{2}\.?\d{3}\.?\d{3}/?\d{4}-?\d{2}\y|\y\d{3}\.?\d{3}\.?\d{3}-?\d{2}\y|whatsapp|\ypix\y|\(?\d{2}\)?\s?9?\d{4}-?\d{4})'
  then new.status := 'pending';
  elsif tg_op = 'UPDATE' and old.status = 'pending' then new.status := 'published';
  end if;
  return new;
end $$ language plpgsql;
drop trigger if exists trg_moderate_posts on public.community_posts;
create trigger trg_moderate_posts before insert or update on public.community_posts
  for each row execute function public.portal_moderate();

-- Serviço: modera título/descrição/especialidades. Telefone/e-mail nos
-- campos próprios são contato legítimo e NÃO derrubam o card.
create or replace function public.portal_moderate_service() returns trigger as $$
begin
  if (coalesce(new.office,'') || ' ' || coalesce(new.title,'') || ' ' ||
      coalesce(new.description,'') || ' ' || coalesce(new.specialties,'')) ~*
     '(https?://|www\.|\y\d{2}\.?\d{3}\.?\d{3}/?\d{4}-?\d{2}\y|\y\d{3}\.?\d{3}\.?\d{3}-?\d{2}\y|\ypix\y)'
  then new.status := 'pending';
  elsif tg_op = 'UPDATE' and old.status = 'pending' then new.status := 'published';
  end if;
  return new;
end $$ language plpgsql;
drop trigger if exists trg_moderate_services on public.services;
create trigger trg_moderate_services before insert or update on public.services
  for each row execute function public.portal_moderate_service();

-- 5) Bucket de logos (enxuto: só imagem, máx. 100 KB) ------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('logos', 'logos', true, 102400, array['image/webp','image/png','image/jpeg'])
on conflict (id) do update
  set public = true, file_size_limit = 102400,
      allowed_mime_types = array['image/webp','image/png','image/jpeg'];

drop policy if exists "logos public read" on storage.objects;
create policy "logos public read" on storage.objects
  for select using (bucket_id = 'logos');
drop policy if exists "logos own insert" on storage.objects;
create policy "logos own insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'logos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "logos own update" on storage.objects;
create policy "logos own update" on storage.objects
  for update to authenticated
  using (bucket_id = 'logos' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'logos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "logos own delete" on storage.objects;
create policy "logos own delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'logos' and (storage.foldername(name))[1] = auth.uid()::text);
