-- Initial cloud storage migration. Run in Supabase SQL Editor.
begin;
create table if not exists public.family_members (
 user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.family_members enable row level security;
revoke all on public.family_members from anon, authenticated;
grant select on public.family_members to authenticated;
create policy family_self_read on public.family_members for select to authenticated using (user_id = (select auth.uid()));
create table if not exists public.family_state (
 user_id uuid primary key references public.family_members(user_id) on delete cascade,
 data jsonb not null default '{"attempts":[],"overrides":{},"refs":[],"assigned":{}}'::jsonb,
 revision bigint not null default 0,
 updated_at timestamptz not null default now(),
 check (jsonb_typeof(data) = 'object')
);
alter table public.family_state enable row level security;
revoke all on public.family_state from anon, authenticated;
grant select, insert, update on public.family_state to authenticated;
create policy state_read on public.family_state for select to authenticated using (user_id = (select auth.uid()) and exists (select 1 from public.family_members m where m.user_id = (select auth.uid())));
create policy state_insert on public.family_state for insert to authenticated with check (user_id = (select auth.uid()) and exists (select 1 from public.family_members m where m.user_id = (select auth.uid())));
create policy state_update on public.family_state for update to authenticated using (user_id = (select auth.uid()) and exists (select 1 from public.family_members m where m.user_id = (select auth.uid()))) with check (user_id = (select auth.uid()) and exists (select 1 from public.family_members m where m.user_id = (select auth.uid())));
commit;
-- After creating the family user in Authentication > Users,
-- run separately, replacing the placeholder with its actual UUID:
-- insert into public.family_members(user_id) values ('YOUR-USER-UUID'::uuid) on conflict do nothing;
