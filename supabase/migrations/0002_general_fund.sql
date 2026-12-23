-- Members can see and submit to their church general reimbursements fund
-- without first being added to a ministry fund. Existing event-linked and
-- fund-linked expenses are unchanged.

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
        or (
          f.band = 'General'
          and f.unit_id = public.current_unit_id()
        )
        or exists (
          select 1 from jsonb_array_elements(f.extra_levels) level
          where level ->> 'approverId' = public.current_person_id()
             or level ->> 'backupId' = public.current_person_id()
        )
      )
  )
$$;
