-- 0002_api_grants.sql
-- New Supabase projects don't auto-grant table access to the API roles.
-- Grants decide WHICH tables/columns a role may touch; RLS policies then decide WHICH ROWS.

-- Role-check helpers are called inside policies, so API roles must be able to execute them
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.is_staff() to anon, authenticated;

-- Profiles: signed-in users can read (RLS limits members to their own row)
grant select on public.profiles to authenticated;

-- Prayer times: everyone can read; signed-in users may update only the two time columns
-- (RLS then limits updates to admins)
grant select on public.prayer_times to anon, authenticated;
grant update (adhan, iqamah) on public.prayer_times to authenticated;