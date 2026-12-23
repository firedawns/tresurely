-- Shared demo books for Tresurely. The browser still works with no database
-- when VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are unset.
--
-- Visibility matches the app: a person sees their own level and the units
-- under it, never a parent or a sibling. Members see only funds they are on.
-- A person cannot approve their own claim.

create schema if not exists auth;

do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin;
  end if;
end $$;

-- Local Postgres has no Supabase auth helpers. Do not replace them on Supabase.
do $$
begin
  if not exists (
    select 1 from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'auth' and p.proname = 'uid'
  ) then
    create function auth.uid() returns uuid
    language sql stable
    as $fn$
      select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
    $fn$;
  end if;
  if not exists (
    select 1 from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'auth' and p.proname = 'jwt'
  ) then
    create function auth.jwt() returns jsonb
    language sql stable
    as $fn$
      select coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb, '{}'::jsonb)
    $fn$;
  end if;
end $$;

create table public.units (
  id text primary key,
  name text not null,
  kind text not null check (kind in ('national', 'province', 'local', 'church')),
  parent_id text references public.units (id) on delete cascade,
  code text unique,
  city text not null default '',
  cra_number text,
  created_at timestamptz not null default now()
);

create table public.people (
  id text primary key,
  auth_user_id uuid unique,
  name text not null,
  email text,
  role text not null check (role in ('member', 'fund_approver', 'fund_coordinator', 'church_leader', 'treasurer', 'admin')),
  bands text[] not null default '{}',
  unit_id text not null references public.units (id) on delete cascade,
  invited_by_id text,
  invite_accepted boolean,
  created_at timestamptz not null default now()
);

create table public.funds (
  id text primary key,
  name text not null,
  band text not null default 'General',
  budget integer not null default 0,
  purpose text not null default '',
  unit_id text not null references public.units (id) on delete cascade,
  closed boolean not null default false,
  coordinator_id text,
  creator_id text,
  member_ids text[] not null default '{}',
  closes_on text,
  primary_approver_id text not null default '',
  primary_backup_id text not null default '',
  extra_levels jsonb not null default '[]'::jsonb
);

create table public.entries (
  id text primary key,
  kind text not null check (kind in ('income', 'expense')),
  amount integer not null,
  program_id text references public.funds (id) on delete cascade,
  category text not null default '',
  note text not null default '',
  entry_date text not null,
  status text not null check (status in ('posted', 'pending', 'changes', 'rejected', 'approved')),
  person_id text not null,
  review_note text not null default '',
  external_name text not null default '',
  tax_deductible boolean not null default false,
  receipt_name text not null default '',
  receipt_path text not null default '',
  step_index integer not null default 0,
  timeline jsonb not null default '[]'::jsonb,
  paid_note jsonb,
  unit_id text,
  opening_balance boolean not null default false,
  escalated_to_id text,
  needs_second_approver boolean not null default false
);

create table public.parish_events (
  id text primary key,
  title text not null,
  event_date text not null,
  event_time text not null default '',
  place text not null default '',
  blurb text not null default '',
  unit_id text not null references public.units (id) on delete cascade
);

create table public.registrations (
  id text primary key,
  event_id text not null references public.parish_events (id) on delete cascade,
  person_id text not null,
  headcount integer not null default 1,
  note text not null default '',
  at timestamptz not null default now()
);

create table public.join_requests (
  id text primary key,
  code text not null,
  unit_id text not null references public.units (id) on delete cascade,
  name text not null,
  email text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'declined')),
  role text,
  fund_id text,
  person_id text,
  created_at timestamptz not null default now(),
  decided_at timestamptz
);

create index units_parent_idx on public.units (parent_id);
create index people_auth_idx on public.people (auth_user_id);
create index people_email_idx on public.people (lower(email));
create index funds_unit_idx on public.funds (unit_id);
create index entries_program_idx on public.entries (program_id);
create index join_requests_unit_idx on public.join_requests (unit_id, status);

-- Helpers read through RLS. Policies call these and do not query the tables themselves.
create or replace function public.jwt_email() returns text
language sql stable security definer set search_path = public
as $$
  select nullif(lower(auth.jwt() ->> 'email'), '')
$$;

create or replace function public.current_person_id() returns text
language sql stable security definer set search_path = public
as $$
  select id from public.people where auth_user_id = auth.uid() limit 1
$$;

create or replace function public.current_unit_id() returns text
language sql stable security definer set search_path = public
as $$
  select unit_id from public.people where auth_user_id = auth.uid() limit 1
$$;

create or replace function public.current_role() returns text
language sql stable security definer set search_path = public
as $$
  select role from public.people where auth_user_id = auth.uid() limit 1
$$;

create or replace function public.is_leader() returns boolean
language sql stable security definer set search_path = public
as $$
  select public.current_role() in ('treasurer', 'church_leader', 'admin')
$$;

create or replace function public.unit_visible(target text) returns boolean
language sql stable security definer set search_path = public
as $$
  with recursive tree as (
    select public.current_unit_id() as id
    union all
    select u.id from public.units u join tree t on u.parent_id = t.id
  )
  select target is not null and exists (select 1 from tree where id = target)
$$;

create or replace function public.unit_is_empty(target text) returns boolean
language sql stable security definer set search_path = public
as $$
  select not exists (select 1 from public.people where unit_id = target)
$$;

create or replace function public.church_code_exists(church_code text) returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.units
    where code is not null
      and upper(regexp_replace(code, '\s', '', 'g')) = upper(regexp_replace(coalesce(church_code, ''), '\s', '', 'g'))
  )
$$;

create or replace function public.can_see_fund(fund_id text) returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1
    from public.funds f
    where f.id = fund_id
      and public.unit_visible(f.unit_id)
      and (
        public.current_role() in ('treasurer', 'admin', 'church_leader')
        or f.coordinator_id = public.current_person_id()
        or f.creator_id = public.current_person_id()
        or f.primary_approver_id = public.current_person_id()
        or f.primary_backup_id = public.current_person_id()
        or public.current_person_id() = any (f.member_ids)
        or exists (
          select 1 from jsonb_array_elements(f.extra_levels) level
          where level ->> 'approverId' = public.current_person_id()
             or level ->> 'backupId' = public.current_person_id()
        )
      )
  )
$$;

create or replace function public.can_read_entry(entry_id text) returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1
    from public.entries e
    where e.id = entry_id
      and (
        (e.program_id is not null and public.can_see_fund(e.program_id))
        or (
          e.program_id is not null
          and e.person_id = public.current_person_id()
          and exists (
            select 1 from public.funds f
            where f.id = e.program_id and public.unit_visible(f.unit_id)
          )
        )
        or (
          e.program_id is null
          and public.unit_visible(e.unit_id)
          and (public.current_role() in ('treasurer', 'admin') or e.person_id = public.current_person_id())
        )
      )
  )
$$;

create or replace function public.entry_write_allowed(entry_id text, submitter text, new_status text) returns boolean
language sql stable security definer set search_path = public
as $$
  select public.can_read_entry(entry_id)
    and not (submitter = public.current_person_id() and new_status in ('approved', 'rejected'))
    and (
      public.is_leader()
      or public.current_role() = 'fund_approver'
      or submitter = public.current_person_id()
    )
$$;

create or replace function public.lookup_church(church_code text)
returns table (id text, name text, kind text, code text, city text)
language sql stable security definer set search_path = public
as $$
  select u.id, u.name, u.kind, u.code, coalesce(u.city, '')
  from public.units u
  where u.code is not null
    and upper(regexp_replace(u.code, '\s', '', 'g')) = upper(regexp_replace(coalesce(church_code, ''), '\s', '', 'g'))
  limit 1
$$;

create or replace function public.search_churches(church_name text, church_city text)
returns table (id text, name text, kind text, code text, city text)
language sql stable security definer set search_path = public
as $$
  select u.id, u.name, u.kind, u.code, coalesce(u.city, '')
  from public.units u
  where u.code is not null
    and length(trim(coalesce(church_name, ''))) >= 2
    and length(trim(coalesce(church_city, ''))) >= 2
    and lower(regexp_replace(coalesce(u.city, ''), '\s+', ' ', 'g'))
      = lower(regexp_replace(trim(church_city), '\s+', ' ', 'g'))
    and (
      lower(u.name) like '%' || lower(trim(church_name)) || '%'
      or lower(trim(church_name)) like '%' || lower(u.name) || '%'
    )
$$;

revoke all on function public.lookup_church(text) from public;
revoke all on function public.search_churches(text, text) from public;
grant execute on function public.lookup_church(text) to anon, authenticated;
grant execute on function public.search_churches(text, text) to anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;

alter table public.units enable row level security;
alter table public.people enable row level security;
alter table public.funds enable row level security;
alter table public.entries enable row level security;
alter table public.parish_events enable row level security;
alter table public.registrations enable row level security;
alter table public.join_requests enable row level security;

alter table public.units force row level security;
alter table public.people force row level security;
alter table public.funds force row level security;
alter table public.entries force row level security;
alter table public.parish_events force row level security;
alter table public.registrations force row level security;
alter table public.join_requests force row level security;

create policy units_select on public.units for select to authenticated
  using (public.unit_visible(id));

create policy units_insert on public.units for insert to authenticated
  with check (
    (parent_id is null and public.current_person_id() is null)
    or (public.is_leader() and public.unit_visible(parent_id))
  );

create policy units_update on public.units for update to authenticated
  using (public.is_leader() and public.unit_visible(id))
  with check (public.is_leader() and public.unit_visible(id));

create policy people_select on public.people for select to authenticated
  using (
    id = public.current_person_id()
    or lower(email) = public.jwt_email()
    or (public.is_leader() and public.unit_visible(unit_id))
  );

create policy people_insert on public.people for insert to authenticated
  with check (
    (
      auth_user_id = auth.uid()
      and (
        public.unit_visible(unit_id)
        or (public.current_person_id() is null and public.unit_is_empty(unit_id))
      )
    )
    or (
      auth_user_id is null
      and public.is_leader()
      and public.unit_visible(unit_id)
    )
  );

-- Linking an invited row is not allowed by email alone. See 0003_invite_claim.sql.
create policy people_update on public.people for update to authenticated
  using (
    id = public.current_person_id()
    or (public.is_leader() and public.unit_visible(unit_id))
  )
  with check (
    auth_user_id is null
    or auth_user_id = auth.uid()
    or public.is_leader()
  );

create policy funds_select on public.funds for select to authenticated
  using (public.can_see_fund(id));

create policy funds_write on public.funds for insert to authenticated
  with check (public.is_leader() and public.unit_visible(unit_id));

create policy funds_update on public.funds for update to authenticated
  using (public.is_leader() and public.unit_visible(unit_id))
  with check (public.is_leader() and public.unit_visible(unit_id));

create policy entries_select on public.entries for select to authenticated
  using (public.can_read_entry(id));

create policy entries_insert on public.entries for insert to authenticated
  with check (
    person_id = public.current_person_id()
    and (
      (program_id is not null and public.can_see_fund(program_id))
      or (program_id is null and public.unit_visible(unit_id) and public.is_leader())
    )
  );

create policy entries_update on public.entries for update to authenticated
  using (public.can_read_entry(id))
  with check (public.entry_write_allowed(id, person_id, status));

create policy events_select on public.parish_events for select to authenticated
  using (public.unit_visible(unit_id));

create policy events_write on public.parish_events for insert to authenticated
  with check (public.is_leader() and public.unit_visible(unit_id));

create policy events_update on public.parish_events for update to authenticated
  using (public.is_leader() and public.unit_visible(unit_id))
  with check (public.is_leader() and public.unit_visible(unit_id));

create policy registrations_select on public.registrations for select to authenticated
  using (
    person_id = public.current_person_id()
    or exists (
      select 1 from public.parish_events e
      where e.id = event_id and public.is_leader() and public.unit_visible(e.unit_id)
    )
  );

create policy registrations_write on public.registrations for all to authenticated
  using (person_id = public.current_person_id())
  with check (person_id = public.current_person_id());

create policy join_select on public.join_requests for select to authenticated
  using (
    lower(email) = public.jwt_email()
    or (public.is_leader() and public.unit_visible(unit_id))
  );

create policy join_insert on public.join_requests for insert to authenticated
  with check (
    lower(email) = public.jwt_email()
    and public.church_code_exists(code)
    and status = 'pending'
  );

create policy join_update on public.join_requests for update to authenticated
  using (public.is_leader() and public.unit_visible(unit_id))
  with check (public.is_leader() and public.unit_visible(unit_id));

-- Receipt files live in Storage. Skip this block on plain Postgres.
do $$
begin
  if exists (select 1 from pg_namespace where nspname = 'storage') then
    insert into storage.buckets (id, name, public)
    values ('receipts', 'receipts', false)
    on conflict (id) do nothing;

    execute $policy$
      create policy receipts_read on storage.objects for select to authenticated
      using (
        bucket_id = 'receipts'
        and public.can_read_entry(split_part(name, '/', 1))
      )
    $policy$;
    execute $policy$
      create policy receipts_write on storage.objects for insert to authenticated
      with check (
        bucket_id = 'receipts'
        and public.entry_write_allowed(split_part(name, '/', 1), public.current_person_id(), 'pending')
      )
    $policy$;
  end if;
exception
  when duplicate_object then null;
end $$;
