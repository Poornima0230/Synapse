-- PostgreSQL/Supabase schema reference. Enable RLS and create event-scoped policies
-- before using with real personal data. Never expose service-role keys in the browser.
create table if not exists public.event_people (
  id bigint generated always as identity primary key,
  event_id uuid not null,
  display_name text not null,
  age integer not null check (age between 0 and 120),
  guardian_name text,
  guardian_phone text,
  notes text,
  qr_token text not null unique,
  created_at timestamptz not null default now()
);
create table if not exists public.case_reports (
  id bigint generated always as identity primary key,
  event_id uuid not null,
  client_ref uuid not null unique,
  report_type text not null check (report_type in ('missing','found')),
  person_id bigint references public.event_people(id),
  subject_name text,
  age_estimate integer,
  description text,
  clothing text,
  area text,
  reported_at timestamptz not null default now(),
  status text not null default 'open',
  reporter_user_id uuid not null,
  assigned_to uuid
);
create table if not exists public.match_candidates (
  id bigint generated always as identity primary key,
  event_id uuid not null,
  missing_report_id bigint not null references public.case_reports(id),
  found_report_id bigint not null references public.case_reports(id),
  score numeric not null,
  signals jsonb not null,
  status text not null default 'suggested',
  reviewed_by uuid,
  review_note text,
  unique(missing_report_id, found_report_id)
);
create table if not exists public.audit_events (
  id bigint generated always as identity primary key,
  event_id uuid not null,
  actor_user_id uuid not null,
  action text not null,
  entity_type text not null,
  entity_id text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
-- Enable RLS on all tables and add event_id + role-based policies before deployment.
alter table public.event_people enable row level security;
alter table public.case_reports enable row level security;
alter table public.match_candidates enable row level security;
alter table public.audit_events enable row level security;
