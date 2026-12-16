-- À coller dans Supabase : "SQL Editor" > "New query" > Run.
-- Pastilles (badges) : un compte peut en avoir PLUSIEURS (ex. Créateur + Bêta), jamais deux fois la même.
-- Personne ne peut s'en donner une depuis le site : les utilisateurs peuvent seulement LIRE les leurs.
-- Peut être relancé même si la table existe déjà (ancienne version à un seul badge par compte) :
-- les badges déjà attribués sont conservés.

begin;

create table if not exists public.user_badges (
  user_id uuid not null references auth.users(id) on delete cascade,
  badge   text not null,
  primary key (user_id, badge)
);

-- ancienne version : clé sur user_id seul (1 badge max) -> clé sur (user_id, badge)
alter table public.user_badges drop constraint if exists user_badges_pkey;
alter table public.user_badges add constraint user_badges_pkey primary key (user_id, badge);

-- badges autorisés (pour en ajouter un nouveau, ajoutez son nom ici et relancez)
alter table public.user_badges drop constraint if exists user_badges_badge_check;
alter table public.user_badges add constraint user_badges_badge_check check (badge in ('createur', 'beta'));

alter table public.user_badges enable row level security;
grant select on public.user_badges to authenticated;   -- lecture seule, aucun droit d'écriture

drop policy if exists "Lire son badge" on public.user_badges;
drop policy if exists "Lire ses badges" on public.user_badges;
create policy "Lire ses badges" on public.user_badges for select to authenticated
  using ((select auth.uid()) = user_id);

commit;

-- Pour donner des pastilles à un compte (UUID : Authentication > Users > "User UID").
-- À exécuter séparément, en remplaçant l'UUID ; "do nothing" évite tout doublon :
--
insert into public.user_badges (user_id, badge) values
  ('a8e31b22-891e-4f0c-9b4f-bfc4597c8560', 'createur'),
  ('a8e31b22-891e-4f0c-9b4f-bfc4597c8560', 'beta')
on conflict do nothing;
--
-- Pour retirer une pastille :
-- delete from public.user_badges where user_id = 'COLLEZ-ICI-LUUID-DU-COMPTE' and badge = 'beta';
