-- ============================================================
-- Entraînement ZOP — schéma Supabase
-- À coller dans Supabase → SQL Editor → New query → Run.
-- ============================================================

create table if not exists public.zop_state (
  user_id    uuid not null references auth.users(id) on delete cascade,
  key        text not null,
  value      jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

-- Row Level Security : sans ces règles, la clé anon publique
-- donnerait accès à toutes les lignes. Avec elles, chaque compte
-- ne voit et n'écrit que les siennes.
alter table public.zop_state enable row level security;

drop policy if exists "lecture de ses propres lignes"   on public.zop_state;
drop policy if exists "insertion de ses propres lignes" on public.zop_state;
drop policy if exists "mise à jour de ses propres lignes" on public.zop_state;
drop policy if exists "suppression de ses propres lignes" on public.zop_state;

create policy "lecture de ses propres lignes"
  on public.zop_state for select
  using (auth.uid() = user_id);

create policy "insertion de ses propres lignes"
  on public.zop_state for insert
  with check (auth.uid() = user_id);

create policy "mise à jour de ses propres lignes"
  on public.zop_state for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "suppression de ses propres lignes"
  on public.zop_state for delete
  using (auth.uid() = user_id);
