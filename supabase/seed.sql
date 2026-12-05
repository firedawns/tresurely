-- Optional sample church. Do not run this on every deploy.
-- Sign up in the app as demo.treasurer@tresurely.test after email confirmation
-- is off. The app links that account to the treasurer row below.
-- Change the email first if you want a different address.

insert into public.units (id, name, kind, parent_id, code, city)
values
  ('seed-harbour', 'Harbour Parish', 'local', null, 'HAR-1001', 'Halifax'),
  ('seed-mark', 'St. Mark', 'church', 'seed-harbour', 'STM-1002', 'Halifax')
on conflict (id) do nothing;

insert into public.people (id, name, email, role, bands, unit_id, invite_accepted)
values (
  'seed-treasurer',
  'Demo Treasurer',
  'demo.treasurer@tresurely.test',
  'treasurer',
  '{}',
  'seed-harbour',
  true
)
on conflict (id) do nothing;

insert into public.funds (
  id, name, band, budget, purpose, unit_id, closed, member_ids,
  primary_approver_id, primary_backup_id, extra_levels
)
values (
  'seed-general',
  'General',
  'General',
  0,
  'Sunday offerings',
  'seed-mark',
  false,
  '{}',
  'seed-treasurer',
  '',
  '[]'::jsonb
)
on conflict (id) do nothing;
