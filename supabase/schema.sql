-- =====================================================================
-- Blockpath database schema
-- Paste this whole file into Supabase Dashboard -> SQL Editor -> Run.
-- Safe to re-run: it uses IF NOT EXISTS / OR REPLACE / DROP ... IF EXISTS.
-- Every table has Row Level Security: a signed-in user can only ever
-- read or change their own rows.
-- =====================================================================

-- ---------- PROFILES (one row per Google user) -----------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  email       text,
  full_name   text,
  avatar_url  text,
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles: read own"   on public.profiles;
drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: read own"   on public.profiles for select using ((select auth.uid()) = id);
create policy "profiles: update own" on public.profiles for update using ((select auth.uid()) = id);

-- Create the profile automatically the first time someone signs in.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ---------- NOTES (free notes + one note per lesson) -----------------
create table if not exists public.notes (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title        text not null default 'Untitled note',
  content      text not null default '',
  course_slug  text,
  lesson_slug  text,
  tags         text[] not null default '{}',
  pinned       boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  -- NULLs never clash in a unique constraint, so free notes (no lesson)
  -- are unlimited while each lesson gets exactly one note per user.
  constraint notes_one_per_lesson unique (user_id, course_slug, lesson_slug)
);

create index if not exists notes_user_updated_idx on public.notes (user_id, updated_at desc);

alter table public.notes enable row level security;

drop policy if exists "notes: read own"   on public.notes;
drop policy if exists "notes: insert own" on public.notes;
drop policy if exists "notes: update own" on public.notes;
drop policy if exists "notes: delete own" on public.notes;
create policy "notes: read own"   on public.notes for select using ((select auth.uid()) = user_id);
create policy "notes: insert own" on public.notes for insert with check ((select auth.uid()) = user_id);
create policy "notes: update own" on public.notes for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "notes: delete own" on public.notes for delete using ((select auth.uid()) = user_id);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists notes_touch_updated_at on public.notes;
create trigger notes_touch_updated_at
  before update on public.notes
  for each row execute procedure public.touch_updated_at();

-- ---------- LESSON PROGRESS -----------------------------------------
create table if not exists public.lesson_progress (
  user_id      uuid not null default auth.uid() references auth.users (id) on delete cascade,
  course_slug  text not null,
  lesson_slug  text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, course_slug, lesson_slug)
);

alter table public.lesson_progress enable row level security;

drop policy if exists "progress: read own"   on public.lesson_progress;
drop policy if exists "progress: insert own" on public.lesson_progress;
drop policy if exists "progress: delete own" on public.lesson_progress;
create policy "progress: read own"   on public.lesson_progress for select using ((select auth.uid()) = user_id);
create policy "progress: insert own" on public.lesson_progress for insert with check ((select auth.uid()) = user_id);
create policy "progress: delete own" on public.lesson_progress for delete using ((select auth.uid()) = user_id);

-- ---------- BOOKMARKS (saved resources) ------------------------------
create table if not exists public.bookmarks (
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  resource_id text not null,
  created_at  timestamptz not null default now(),
  primary key (user_id, resource_id)
);

alter table public.bookmarks enable row level security;

drop policy if exists "bookmarks: read own"   on public.bookmarks;
drop policy if exists "bookmarks: insert own" on public.bookmarks;
drop policy if exists "bookmarks: delete own" on public.bookmarks;
create policy "bookmarks: read own"   on public.bookmarks for select using ((select auth.uid()) = user_id);
create policy "bookmarks: insert own" on public.bookmarks for insert with check ((select auth.uid()) = user_id);
create policy "bookmarks: delete own" on public.bookmarks for delete using ((select auth.uid()) = user_id);
