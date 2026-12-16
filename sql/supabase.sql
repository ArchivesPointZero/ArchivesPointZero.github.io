-- À coller dans Supabase : menu "SQL Editor" > "New query" > Run.
-- Crée la table des scores du quiz et protège les données :
-- chaque utilisateur ne peut lire et ajouter que ses propres scores.

create table if not exists public.quiz_scores (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  score      int  not null check (score between 0 and 50),
  total      int  not null check (total between 1 and 50),
  created_at timestamptz not null default now()
);

alter table public.quiz_scores enable row level security;

-- Droits d'accès à l'API : réservés aux utilisateurs connectés.
grant select, insert on public.quiz_scores to authenticated;

create policy "Lire ses propres scores"
  on public.quiz_scores for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Ajouter ses propres scores"
  on public.quiz_scores for insert to authenticated
  with check ((select auth.uid()) = user_id and score <= total);
