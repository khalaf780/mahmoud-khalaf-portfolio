-- Portfolio backend schema (Supabase / Postgres).
-- Rules applied from supabase-postgres-best-practices:
--   schema-primary-keys     -> bigint identity primary keys
--   schema-data-types       -> timestamptz, text + CHECK constraints (no varchar(n) guessing)
--   schema-lowercase-identifiers -> snake_case, lower case
--   schema-constraints      -> NOT NULL + CHECK length limits enforced by the database itself
--   security-rls-basics     -> RLS enabled AND forced on every table; visitors get only the minimum policies
--   security-privileges     -> revoke default privileges, grant only what each role needs
--   query-partial-indexes   -> partial index for approved guestbook rows
--   query-composite-indexes -> (ip_hash, created_at) index backs the rate-limit trigger

create table if not exists public.contact_messages (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 80),
  email       text not null check (char_length(email) between 5 and 160 and email like '%_@_%._%'),
  topic       text not null default 'other' check (char_length(topic) <= 60),
  message     text not null check (char_length(message) between 10 and 2000),
  status      text not null default 'new' check (status in ('new', 'read', 'replied', 'spam')),
  ip_hash     text not null check (char_length(ip_hash) = 64)
);

create table if not exists public.guestbook_entries (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  display_name  text not null check (char_length(display_name) between 2 and 40),
  message       text not null check (char_length(message) between 3 and 280),
  approved      boolean not null default false,
  ip_hash       text not null check (char_length(ip_hash) = 64)
);

-- Indexes: rate limiting lookups and the public read path
create index if not exists contact_messages_ip_created_idx on public.contact_messages (ip_hash, created_at desc);
create index if not exists guestbook_entries_ip_created_idx on public.guestbook_entries (ip_hash, created_at desc);
create index if not exists guestbook_entries_approved_idx on public.guestbook_entries (created_at desc) where approved;

-- Row Level Security: ON and FORCED. Policies below are the ONLY things visitors can do.
alter table public.contact_messages  enable row level security;
alter table public.contact_messages  force  row level security;
alter table public.guestbook_entries enable row level security;
alter table public.guestbook_entries force  row level security;

-- Least privilege at the table level too (defense in depth)
revoke all on public.contact_messages  from anon, authenticated;
revoke all on public.guestbook_entries from anon, authenticated;
grant insert on public.contact_messages  to anon;           -- visitors may send a message, never read any
grant insert on public.guestbook_entries to anon;           -- visitors may sign the guestbook (pending approval)
grant select on public.guestbook_entries to anon;           -- and read approved entries only (policy below)

create policy contact_messages_insert_anon on public.contact_messages
  for insert to anon
  with check (status = 'new');

create policy guestbook_insert_anon on public.guestbook_entries
  for insert to anon
  with check (approved = false);

create policy guestbook_select_approved on public.guestbook_entries
  for select to anon
  using (approved);

-- Abuse protection enforced INSIDE the database so it cannot be bypassed by calling the API directly:
--   max 5 contact messages and 3 guestbook entries per hashed IP per hour.
create or replace function public.enforce_rate_limit() returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  recent integer;
  max_allowed integer;
begin
  if tg_table_name = 'contact_messages' then
    max_allowed := 5;
    select count(*) into recent from public.contact_messages
      where ip_hash = new.ip_hash and created_at > now() - interval '1 hour';
  else
    max_allowed := 3;
    select count(*) into recent from public.guestbook_entries
      where ip_hash = new.ip_hash and created_at > now() - interval '1 hour';
  end if;

  if recent >= max_allowed then
    raise exception 'rate_limit_exceeded' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

revoke all on function public.enforce_rate_limit() from public, anon, authenticated;

drop trigger if exists contact_messages_rate_limit on public.contact_messages;
create trigger contact_messages_rate_limit before insert on public.contact_messages
  for each row execute function public.enforce_rate_limit();

drop trigger if exists guestbook_rate_limit on public.guestbook_entries;
create trigger guestbook_rate_limit before insert on public.guestbook_entries
  for each row execute function public.enforce_rate_limit();

-- Public media bucket for portfolio videos/posters (read-only for everyone; uploads need the service role key)
insert into storage.buckets (id, name, public, file_size_limit)
values ('portfolio-media', 'portfolio-media', true, 52428800)
on conflict (id) do nothing;

-- You (the owner) read and moderate everything from the Supabase dashboard (Table editor):
--   approve a guestbook entry: set approved = true
--   triage a message: set status = 'read' | 'replied' | 'spam'
