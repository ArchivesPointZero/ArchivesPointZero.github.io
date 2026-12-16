-- À coller dans Supabase : "SQL Editor" > "New query" > Run.
-- (À exécuter EN PLUS de sql/supabase.sql, qui crée la table des scores.)
-- Crée les profils (pseudo, bio, photo), le stockage des photos, et les règles de sécurité.

-- 1) Table des profils ---------------------------------------------------
create table if not exists public.profiles (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  pseudo     text not null check (pseudo ~ '^[A-Za-z0-9_.-]{3,20}$'),
  bio        text not null default '' check (char_length(bio) <= 300),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- Pseudo unique, sans tenir compte des majuscules
create unique index if not exists profiles_pseudo_unique on public.profiles (lower(pseudo));

alter table public.profiles enable row level security;
grant select, insert, update on public.profiles to authenticated;

drop policy if exists "Lire son profil" on public.profiles;
drop policy if exists "Créer son profil" on public.profiles;
drop policy if exists "Modifier son profil" on public.profiles;
create policy "Lire son profil" on public.profiles for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Créer son profil" on public.profiles for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Modifier son profil" on public.profiles for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- 2) Création automatique du profil à l'inscription ----------------------
-- Le pseudo choisi dans le formulaire est lu dans les métadonnées du compte.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  wanted   text := new.raw_user_meta_data ->> 'pseudo';
  fallback text := 'joueur' || substr(replace(new.id::text, '-', ''), 1, 8);
begin
  if wanted is null or wanted !~ '^[A-Za-z0-9_.-]{3,20}$' then
    wanted := fallback;
  end if;
  begin
    insert into public.profiles (user_id, pseudo) values (new.id, wanted);
  exception when unique_violation then
    insert into public.profiles (user_id, pseudo) values (new.id, fallback);
  end;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Profils pour les comptes déjà créés avant ce script
insert into public.profiles (user_id, pseudo)
select id, 'joueur' || substr(replace(id::text, '-', ''), 1, 8) from auth.users
on conflict (user_id) do nothing;

-- 3) Vérifier qu'un pseudo est libre (utilisable avant la création du compte)
create or replace function public.pseudo_disponible(p text)
returns boolean language sql security definer set search_path = '' stable as $$
  select not exists (select 1 from public.profiles where lower(pseudo) = lower(p));
$$;
revoke all on function public.pseudo_disponible(text) from public;
grant execute on function public.pseudo_disponible(text) to anon, authenticated;

-- 4) Photos de profil (stockage) -----------------------------------------
-- Dossier public en lecture ; chacun ne peut écrire que dans son propre dossier.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = 2097152,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "avatars lire les siens" on storage.objects;
drop policy if exists "avatars ajouter les siens" on storage.objects;
drop policy if exists "avatars modifier les siens" on storage.objects;
drop policy if exists "avatars supprimer les siens" on storage.objects;
create policy "avatars lire les siens" on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid()::text));
create policy "avatars ajouter les siens" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid()::text));
create policy "avatars modifier les siens" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid()::text));
create policy "avatars supprimer les siens" on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid()::text));
