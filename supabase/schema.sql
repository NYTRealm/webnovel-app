-- Users table (Supabase auth recommended for auth users)
create table if not exists authors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  name text not null,
  bio text,
  created_at timestamptz default now()
);

create table if not exists series (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references authors(id) on delete cascade,
  title text not null,
  description text,
  tags text[],
  created_at timestamptz default now()
);

create table if not exists chapters (
  id uuid primary key default gen_random_uuid(),
  series_id uuid references series(id) on delete cascade,
  title text not null,
  content text,
  number int,
  is_paid boolean default false,
  created_at timestamptz default now()
);

create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid references chapters(id) on delete cascade,
  user_id uuid,
  body text not null,
  created_at timestamptz default now()
);

create table if not exists likes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  chapter_id uuid references chapters(id) on delete cascade,
  created_at timestamptz default now()
);

create table if not exists chapter_payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  chapter_id uuid references chapters(id) on delete cascade,
  stripe_payment_id text,
  created_at timestamptz default now()
);

-- Index for full-text search on series title and description
create index if not exists series_search_idx on series using gin(to_tsvector('english', coalesce(title,'') || ' ' || coalesce(description,'')));
