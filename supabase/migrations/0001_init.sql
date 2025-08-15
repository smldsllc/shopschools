-- Enable required extensions
create extension if not exists pgcrypto;

-- leads table
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  zip_code text not null,
  grade text not null,
  start_date_preference text not null,
  school_type text[] not null default '{}',
  school_priorities text[] not null default '{}',
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text not null,
  contact_consent boolean not null,
  accepted_schools_count integer not null default 0,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '24 hours')
);

-- schools table
create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  zip_code text not null,
  latitude double precision,
  longitude double precision,
  school_type text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- school_leads junction table
create table if not exists public.school_leads (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  school_id uuid not null references public.schools(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','rejected','expired')),
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  unique (lead_id, school_id)
);

-- Indexes for performance
create index if not exists idx_leads_zip_code on public.leads(zip_code);
create index if not exists idx_leads_expires_at on public.leads(expires_at);
create index if not exists idx_schools_zip_code on public.schools(zip_code);
create index if not exists idx_school_leads_lead_id on public.school_leads(lead_id);
create index if not exists idx_school_leads_school_id on public.school_leads(school_id);

-- Optional: function to increment accepted_schools_count when a school_lead is accepted
create or replace function public.increment_accepted_schools_count() returns trigger as $$
begin
  if (tg_op = 'UPDATE' and new.status = 'accepted' and coalesce(old.status, '') <> 'accepted') then
    update public.leads
      set accepted_schools_count = accepted_schools_count + 1
      where id = new.lead_id;
  end if;
  return new;
end;
$$ language plpgsql;

-- Trigger for the function
create trigger trg_increment_accepted_schools_count
  after update on public.school_leads
  for each row
  execute procedure public.increment_accepted_schools_count();