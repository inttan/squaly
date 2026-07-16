-- Isonorm · ISO 9126 Web & App Review
-- Run this in the Supabase SQL editor.

create extension if not exists "pgcrypto";

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  title text not null,
  target_url text,
  target_type text not null default 'website'
    check (target_type in ('website', 'application')),
  description text,
  mode text not null check (mode in ('manual', 'ai')),
  status text not null default 'completed'
    check (status in ('draft', 'completed', 'processing', 'failed')),
  scores jsonb not null default '{}'::jsonb,
  overall_score integer not null default 0,
  summary text,
  strengths text[] not null default '{}',
  weaknesses text[] not null default '{}',
  recommendations text[] not null default '{}',
  ai_raw jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists reviews_user_id_idx on public.reviews (user_id);
create index if not exists reviews_created_at_idx on public.reviews (created_at desc);

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists reviews_set_updated_at on public.reviews;
create trigger reviews_set_updated_at
  before update on public.reviews
  for each row execute function public.set_updated_at();

-- Row Level Security
alter table public.reviews enable row level security;

-- Anyone authenticated can read their own reviews;
-- anonymous local mode does not use Supabase.
drop policy if exists "Users can view own reviews" on public.reviews;
create policy "Users can view own reviews"
  on public.reviews for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own reviews" on public.reviews;
create policy "Users can insert own reviews"
  on public.reviews for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own reviews" on public.reviews;
create policy "Users can update own reviews"
  on public.reviews for update
  using (auth.uid() = user_id);

drop policy if exists "Users can delete own reviews" on public.reviews;
create policy "Users can delete own reviews"
  on public.reviews for delete
  using (auth.uid() = user_id);
