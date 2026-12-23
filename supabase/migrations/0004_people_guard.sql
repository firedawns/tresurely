-- A signed-in member may edit their own name, not their role, church, or account link.
-- Invite lookup requires a signed-in session. New invite tokens are unguessable.

create or replace function public.guard_people_update() returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if public.is_leader() and public.unit_visible(old.unit_id) then
    return new;
  end if;

  -- Claiming an invite may attach this account, but it cannot change the seat.
  if old.auth_user_id is null and new.auth_user_id = auth.uid() then
    if new.role is distinct from old.role
      or new.unit_id is distinct from old.unit_id
      or new.bands is distinct from old.bands
      or new.invited_by_id is distinct from old.invited_by_id then
      raise exception 'That invite cannot change a role or church.';
    end if;
    return new;
  end if;

  if new.role is distinct from old.role
    or new.unit_id is distinct from old.unit_id
    or new.bands is distinct from old.bands
    or new.invited_by_id is distinct from old.invited_by_id
    or new.auth_user_id is distinct from old.auth_user_id
    or new.id is distinct from old.id then
    raise exception 'Only a church leader can change a role or church.';
  end if;
  return new;
end;
$$;

drop trigger if exists people_guard_update on public.people;
create trigger people_guard_update
before update on public.people
for each row execute function public.guard_people_update();

drop policy if exists people_update on public.people;
create policy people_update on public.people for update to authenticated
  using (
    id = public.current_person_id()
    or (public.is_leader() and public.unit_visible(unit_id))
  )
  with check (
    (
      id = public.current_person_id()
      and (auth_user_id is null or auth_user_id = auth.uid())
    )
    or (public.is_leader() and public.unit_visible(unit_id))
  );

update public.people
set invite_token = replace(gen_random_uuid()::text, '-', '')
where invited_by_id is not null
  and (invite_token is null or invite_token = id);

revoke all on function public.lookup_invite(text) from public;
revoke execute on function public.lookup_invite(text) from anon;
grant execute on function public.lookup_invite(text) to authenticated;
