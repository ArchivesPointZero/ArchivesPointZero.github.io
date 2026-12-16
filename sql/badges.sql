-- À coller dans Supabase : "SQL Editor" > "New query" > Run.
-- Crée les pastilles (badges). Personne ne peut s'en donner une depuis le site :
-- les utilisateurs peuvent seulement LIRE la leur, seul vous pouvez les attribuer ici, dans l'éditeur SQL.

create table if not exists public.user_badges (
  user_id uuid primary key references auth.users(id) on delete cascade,
  badge   text not null check (badge in ('createur'))
);

alter table public.user_badges enable row level security;
grant select on public.user_badges to authenticated;   -- lecture seule, aucun droit d'écriture

drop policy if exists "Lire son badge" on public.user_badges;
create policy "Lire son badge" on public.user_badges for select to authenticated
  using ((select auth.uid()) = user_id);

-- Pour donner une pastille à un compte, on utilise son identifiant UUID
-- (Supabase > Authentication > Users > colonne "User UID").
-- Exécutez ceci séparément, en remplaçant l'UUID :
--
insert into public.user_badges (user_id, badge)
values ('a8e31b22-891e-4f0c-9b4f-bfc4597c8560', 'createur')
on conflict (user_id) do update set badge = excluded.badge;
--
-- Pour retirer une pastille :
-- delete from public.user_badges where user_id = 'COLLEZ-ICI-LUUID-DU-COMPTE';
