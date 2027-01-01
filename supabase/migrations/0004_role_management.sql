-- 0004: role ladder  member < editor < admin < super_admin
-- Only a super admin may change roles; nobody may change their own.

create or replace function public.is_super_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'super_admin'
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'super_admin')
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('editor', 'admin', 'super_admin')
  );
$$;

grant execute on function public.is_super_admin() to anon, authenticated;

-- Replace the old admin-only version (dropped first so the new rules fully apply)
drop function if exists public.set_user_role(uuid, public.app_role);

create function public.set_user_role(target uuid, new_role public.app_role)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not public.is_super_admin() then
    raise exception 'Only a super admin can change roles' using errcode = '42501';
  end if;
  if target = auth.uid() then
    raise exception 'You cannot change your own role' using errcode = '42501';
  end if;

  update public.profiles set role = new_role where id = target;
  if not found then
    raise exception 'No such user' using errcode = 'P0002';
  end if;
end;
$$;

revoke execute on function public.set_user_role(uuid, public.app_role) from public, anon;
grant execute on function public.set_user_role(uuid, public.app_role) to authenticated;

-- Bootstrap: the society account is the first super admin
update public.profiles set role = 'super_admin'
where lower(email) = lower('lasumssn@gmail.com');