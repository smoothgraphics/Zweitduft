-- Einmal in Neon ausführen (SQL Editor oder psql).
create extension if not exists pgcrypto;

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('seller', 'buyer')),
  email text not null,
  data jsonb not null default '{}'::jsonb,
  marketing_consent boolean not null default false,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  landing_page text,
  referrer text,
  token text not null unique,
  confirmed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists leads_kind_created_idx on leads (kind, created_at);
create index if not exists leads_email_idx on leads (lower(email));

-- Trichter-Ereignisse: page_view, form_start, form_step, form_submit
create table if not exists events (
  id bigserial primary key,
  name text not null,
  page text,
  session_id text,
  utm_source text,
  utm_campaign text,
  created_at timestamptz not null default now()
);

create index if not exists events_name_created_idx on events (name, created_at);

-- Trichter je Kanal (Beispielabfrage)
create or replace view funnel_by_source as
select
  coalesce(e.utm_source, '(direkt)') as source,
  count(*) filter (where e.name = 'page_view') as besuche,
  count(*) filter (where e.name = 'form_start') as formular_begonnen,
  count(*) filter (where e.name = 'form_submit') as formular_abgeschickt
from events e
group by 1;
