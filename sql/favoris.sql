-- À coller dans Supabase : "SQL Editor" > "New query" > Run.
-- Table des favoris (personnages, équipes, événements, glossaire, cartes).
-- Peut être relancé même si la table existe déjà : aucun favori n'est effacé.

begin;

create table if not exists public.favorites (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind       text not null,
  item_key   text not null check (char_length(item_key) between 1 and 120),
  created_at timestamptz not null default now(),
  primary key (user_id, kind, item_key)
);

-- autorise les cartes, même si la table existait déjà
alter table public.favorites drop constraint if exists favorites_kind_check;
alter table public.favorites add constraint favorites_kind_check
  check (kind in ('personnage', 'equipe', 'evenement', 'glossaire', 'carte'));

alter table public.favorites enable row level security;
grant select, insert, delete on public.favorites to authenticated;

drop policy if exists "Lire ses favoris" on public.favorites;
drop policy if exists "Ajouter ses favoris" on public.favorites;
drop policy if exists "Retirer ses favoris" on public.favorites;
create policy "Lire ses favoris" on public.favorites for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Ajouter ses favoris" on public.favorites for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Retirer ses favoris" on public.favorites for delete to authenticated
  using ((select auth.uid()) = user_id);

commit;

-- vérification : le résultat doit contenir 'carte'
select pg_get_constraintdef(oid) as resultat
from pg_constraint
where conname = 'favorites_kind_check'
  and conrelid = 'public.favorites'::regclass;
