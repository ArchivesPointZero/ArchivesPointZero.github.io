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

-- Pour vous donner la pastille Créateur : exécutez ceci séparément en remplaçant l'adresse e-mail
-- (ne la laissez pas dans ce fichier si vous le publiez sur GitHub) :
--
-- insert into public.user_badges (user_id, badge)
-- select id, 'createur' from auth.users where email = 'VOTRE_ADRESSE@exemple.com'
-- on conflict (user_id) do update set badge = 'createur';
