-- =====================================================================
-- CampusHub — Phase 1 schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query → Run
-- =====================================================================

-- ---------------------------------------------------------------------
-- CONCEPT: profiles table
-- Supabase gives you an `auth.users` table automatically when someone
-- signs up (handles password hashing, email, etc — you never touch it
-- directly). But you can't add custom columns to it. So the standard
-- pattern is: keep a separate `profiles` table with ONE row per user,
-- linked by id, for everything app-specific (name, branch, batch year).
-- ---------------------------------------------------------------------
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  roll_number text unique,
  branch text default 'BS CSE',
  batch_year int,
  avatar_url text,
  created_at timestamptz default now()
);

-- ---------------------------------------------------------------------
-- Resources: the "everything in one place" hub
-- ---------------------------------------------------------------------
create table resources (
  id uuid primary key default gen_random_uuid(),
  uploaded_by uuid references profiles(id) on delete set null,
  title text not null,
  description text,
  subject text not null,        -- e.g. "Data Structures"
  semester int,
  resource_type text not null,  -- 'note' | 'pyq' | 'link' | 'slide'
  url text not null,            -- file link (Supabase Storage) or external URL
  tags text[] default '{}',
  created_at timestamptz default now()
);

-- ---------------------------------------------------------------------
-- Channels + messages: replaces the WhatsApp group
-- One row per channel (e.g. "DSA Doubts", "General"), messages belong
-- to a channel. This is the same pattern Slack/Discord use internally.
-- ---------------------------------------------------------------------
create table channels (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  created_at timestamptz default now()
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid references channels(id) on delete cascade,
  sender_id uuid references profiles(id) on delete set null,
  content text not null,
  created_at timestamptz default now()
);

-- ---------------------------------------------------------------------
-- Doubt board: question + threaded replies, with simple upvotes
-- ---------------------------------------------------------------------
create table doubts (
  id uuid primary key default gen_random_uuid(),
  asked_by uuid references profiles(id) on delete set null,
  subject text not null,
  title text not null,
  body text,
  resolved boolean default false,
  created_at timestamptz default now()
);

create table doubt_replies (
  id uuid primary key default gen_random_uuid(),
  doubt_id uuid references doubts(id) on delete cascade,
  replied_by uuid references profiles(id) on delete set null,
  body text not null,
  upvotes int default 0,
  created_at timestamptz default now()
);

-- ---------------------------------------------------------------------
-- Tasks: lightweight progress tracker (Phase 1 version)
-- ---------------------------------------------------------------------
create table tasks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete cascade,
  title text not null,
  subject text,
  status text default 'todo',   -- 'todo' | 'in_progress' | 'done'
  due_date date,
  created_at timestamptz default now()
);

-- =====================================================================
-- CONCEPT: Row Level Security (RLS)
--
-- By default in Postgres, anyone with the anon API key could read/write
-- ANY row in ANY table — that's a disaster for a real app. RLS lets you
-- write rules, per table, that the database itself enforces, no matter
-- what code calls it. This is the single most important backend concept
-- for you to understand right now: never trust the frontend to "be nice"
-- — the database is the actual security boundary.
-- =====================================================================

alter table profiles enable row level security;
alter table resources enable row level security;
alter table channels enable row level security;
alter table messages enable row level security;
alter table doubts enable row level security;
alter table doubt_replies enable row level security;
alter table tasks enable row level security;

-- Anyone logged in can read all profiles (it's a small trusted batch)
create policy "profiles are viewable by authenticated users"
  on profiles for select to authenticated using (true);

-- You can only edit YOUR OWN profile
create policy "users can update own profile"
  on profiles for update to authenticated using (auth.uid() = id);

create policy "users can insert own profile"
  on profiles for insert to authenticated with check (auth.uid() = id);

-- Resources: everyone logged in can read; only the uploader can edit/delete
create policy "resources viewable by authenticated users"
  on resources for select to authenticated using (true);

create policy "authenticated users can upload resources"
  on resources for insert to authenticated with check (auth.uid() = uploaded_by);

create policy "uploader can delete own resource"
  on resources for delete to authenticated using (auth.uid() = uploaded_by);

-- Channels + messages: readable by all, but you can only post as yourself
create policy "channels viewable by authenticated users"
  on channels for select to authenticated using (true);

create policy "messages viewable by authenticated users"
  on messages for select to authenticated using (true);

create policy "users can send messages as themselves"
  on messages for insert to authenticated with check (auth.uid() = sender_id);

-- Doubts + replies: same idea — read all, write as yourself
create policy "doubts viewable by authenticated users"
  on doubts for select to authenticated using (true);

create policy "users can post doubts as themselves"
  on doubts for insert to authenticated with check (auth.uid() = asked_by);

create policy "replies viewable by authenticated users"
  on doubt_replies for select to authenticated using (true);

create policy "users can reply as themselves"
  on doubt_replies for insert to authenticated with check (auth.uid() = replied_by);

-- Tasks: PRIVATE. Only you can see or touch your own tasks.
create policy "users can view own tasks"
  on tasks for select to authenticated using (auth.uid() = owner_id);

create policy "users can insert own tasks"
  on tasks for insert to authenticated with check (auth.uid() = owner_id);

create policy "users can update own tasks"
  on tasks for update to authenticated using (auth.uid() = owner_id);

create policy "users can delete own tasks"
  on tasks for delete to authenticated using (auth.uid() = owner_id);

-- ---------------------------------------------------------------------
-- CONCEPT: auto-create a profile row whenever someone signs up
-- A Postgres TRIGGER runs automatically on a database event. Here, the
-- moment a new row appears in auth.users (someone signed up), we copy
-- their info into our profiles table — so you never have a "missing
-- profile" bug.
-- ---------------------------------------------------------------------
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', 'New Student'));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Seed two default channels to start with
insert into channels (name, description) values
  ('general', 'Batch-wide announcements and chat'),
  ('dsa-doubts', 'Data Structures & Algorithms questions');
