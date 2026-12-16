-- À coller dans Supabase : "SQL Editor" > "New query" > Run.
-- Crée la table des favoris. Chaque utilisateur ne voit et ne modifie que les siens.
-- kind = type de fiche ; item_key = nom exact de la fiche (ex. "Jones (Jonesy)").

create table if not exists public.favorites (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind       text not null check (kind in ('personnage', 'equipe', 'evenement', 'glossaire', 'carte')),
  item_key   text not null check (char_length(item_key) between 1 and 120),
  created_at timestamptz not null default now(),
  primary key (user_id, kind, item_key)
);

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
