-- Account approval queue. New sign-ups stay pending until the owner
-- (diqwae@gmail.com) activates them.
create table if not exists account_access (
  user_id text primary key,
  email text not null,
  name text not null default '',
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  decided_at timestamptz
);
create index if not exists account_access_status_idx on account_access (status);
create index if not exists account_access_email_idx on account_access (email);
