-- Stop a signed-in account from taking an invited person by email alone.
-- Linking now needs the invite token, or the account that filed the join request.

alter table public.people add column if not exists invite_token text;
alter table public.join_requests add column if not exists requester_auth_id uuid;

create unique index if not exists people_invite_token_idx
  on public.people (invite_token)
  where invite_token is not null;

update public.people
set invite_token = id
where invite_token is null
  and invited_by_id is not null;

create or replace function public.stamp_join_requester() returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  new.requester_auth_id := auth.uid();
  return new;
end;
$$;

drop trigger if exists join_requests_stamp_requester on public.join_requests;
create trigger join_requests_stamp_requester
before insert on public.join_requests
for each row execute function public.stamp_join_requester();

drop policy if exists people_update on public.people;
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

drop policy if exists people_insert on public.people;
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
      public.is_leader()
      and public.unit_visible(unit_id)
      and (
        auth_user_id is null
        or exists (
          select 1 from public.join_requests r
          where lower(r.email) = lower(coalesce(people.email, ''))
            and r.unit_id = people.unit_id
            and r.requester_auth_id = people.auth_user_id
        )
      )
    )
  );

revoke select on public.people from authenticated;
grant select (
  id, auth_user_id, name, email, role, bands, unit_id,
  invited_by_id, invite_accepted, created_at
) on public.people to authenticated;
grant insert, update, delete on public.people to authenticated;

create or replace function public.claim_invite(invite_token text, person_name text, person_email text)
returns text
language plpgsql security definer set search_path = public
as $$
declare
  pid text;
  jwt_email text := public.jwt_email();
begin
  if auth.uid() is null or jwt_email is null then
    raise exception 'Sign in before joining.';
  end if;
  update public.people
  set
    auth_user_id = auth.uid(),
    invite_accepted = true,
    name = coalesce(nullif(trim(person_name), ''), name),
    email = jwt_email
  where people.invite_token = claim_invite.invite_token
    and people.auth_user_id is null
    and (people.email is null or lower(people.email) = jwt_email)
  returning id into pid;
  if pid is null then
    raise exception 'That invite cannot be claimed.';
  end if;
  return pid;
end;
$$;

create or replace function public.claim_open_seat()
returns text
language plpgsql security definer set search_path = public
as $$
declare
  pid text;
  jwt_email text := public.jwt_email();
begin
  if auth.uid() is null or jwt_email is null then
    return null;
  end if;
  update public.people
  set auth_user_id = auth.uid()
  where auth_user_id is null
    and invited_by_id is null
    and invite_accepted is true
    and lower(email) = jwt_email
  returning id into pid;
  return pid;
end;
$$;

create or replace function public.lookup_invite(invite_token text)
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object(
    'id', p.id,
    'name', p.name,
    'email', coalesce(p.email, ''),
    'unit_id', p.unit_id,
    'invite_accepted', coalesce(p.invite_accepted, false)
  )
  from public.people p
  where p.invite_token = lookup_invite.invite_token
  limit 1
$$;

revoke all on function public.claim_invite(text, text, text) from public;
revoke all on function public.claim_open_seat() from public;
revoke all on function public.lookup_invite(text) from public;
grant execute on function public.claim_invite(text, text, text) to authenticated;
grant execute on function public.claim_open_seat() to authenticated;
grant execute on function public.lookup_invite(text) to anon, authenticated;
