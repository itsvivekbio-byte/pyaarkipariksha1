-- Pyaar Ki Pariksha v2: Supabase SQL Editor mein ye poora paste karke "Run" dabao

create table if not exists users (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  phone       text not null unique,
  pass_hash   text not null
);

create table if not exists quizzes (
  id           text primary key,
  created_at   timestamptz not null default now(),
  user_id      uuid references users(id) on delete set null,
  data         jsonb not null,
  amount       int not null,
  premium      boolean not null default false,
  is_badla     boolean not null default false,
  parent_id    text,
  paid         boolean not null default false,
  order_id     text unique,
  payment_id   text
);

create table if not exists attempts (
  id          uuid primary key default gen_random_uuid(),
  quiz_id     text not null references quizzes(id) on delete cascade,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  answers     jsonb not null default '[]'::jsonb,
  picks       jsonb not null default '[]'::jsonb,
  score       int not null default 0,
  done        boolean not null default false
);

create index if not exists quizzes_user_idx    on quizzes (user_id, created_at desc);
create index if not exists quizzes_parent_idx  on quizzes (parent_id);
create index if not exists quizzes_payment_idx on quizzes (payment_id);
create index if not exists attempts_quiz_idx   on attempts (quiz_id, created_at desc);

-- Security: bahar se koi seedha table na padh sake (sirf hamara server padhega)
alter table users    enable row level security;
alter table quizzes  enable row level security;
alter table attempts enable row level security;
