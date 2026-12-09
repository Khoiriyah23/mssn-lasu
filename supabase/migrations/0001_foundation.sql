-- 0001_foundation.sql
-- Profiles + roles, admin helpers, and the standing prayer timetable.
-- All prayer times are local Lagos time (Africa/Lagos).

---------------------------------------------------------------------------
-- Shared helpers
---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

---------------------------------------------------------------------------
-- Profiles (one per signed-up user)
---------------------------------------------------------------------------
create type public.app_role as enum ('member', 'editor', 'admin');

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null default '',
  email       text,
  matric_no   text unique,
  phone       text,
  gender      text check (gender in ('brother', 'sister')),
  faculty     text,
  department  text,
  level       text,
  role        public.app_role not null default 'member',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

-- Create a profile automatically when someone registers
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

---------------------------------------------------------------------------
-- Role checks (used by every security policy)
---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role in ('editor', 'admin')
  );
$$;

-- Only admins can change roles, and never their own down
create or replace function public.set_user_role(target uuid, new_role public.app_role)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Only admins can change roles' using errcode = '42501';
  end if;
  if target = (select auth.uid()) and new_role <> 'admin' then
    raise exception 'Admins cannot remove their own admin role';
  end if;
  update public.profiles set role = new_role where id = target;
end;
$$;

revoke execute on function public.set_user_role(uuid, public.app_role) from public, anon;
grant execute on function public.set_user_role(uuid, public.app_role) to authenticated;

---------------------------------------------------------------------------
-- Profiles security
---------------------------------------------------------------------------
alter table public.profiles enable row level security;

create policy "Members read own profile, staff read all"
on public.profiles for select
to authenticated
using ((select auth.uid()) = id or public.is_staff());

create policy "Members update own profile"
on public.profiles for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

-- Members may edit their details but never their role or email
revoke update on public.profiles from anon, authenticated;
grant update (full_name, matric_no, phone, gender, faculty, department, level)
  on public.profiles to authenticated;

---------------------------------------------------------------------------
-- Prayer timetable (one standing set, adjusted by admins)
-- For 'jumuah': adhan = Khutbah time, iqamah = Salah time.
---------------------------------------------------------------------------
create type public.prayer_name as enum ('fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'jumuah');

create table public.prayer_times (
  prayer      public.prayer_name primary key,
  adhan       time not null,
  iqamah      time not null,
  updated_at  timestamptz not null default now(),
  updated_by  uuid references public.profiles (id) on delete set null,
  constraint iqamah_after_adhan check (iqamah >= adhan)
);

create or replace function public.stamp_prayer_times()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  new.updated_by = auth.uid();
  return new;
end;
$$;

create trigger prayer_times_stamp
before update on public.prayer_times
for each row execute function public.stamp_prayer_times();

alter table public.prayer_times enable row level security;

create policy "Anyone can read prayer times"
on public.prayer_times for select
to anon, authenticated
using (true);

create policy "Admins update prayer times"
on public.prayer_times for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Placeholder times so the site renders. Admins replace these from the panel.
insert into public.prayer_times (prayer, adhan, iqamah) values
  ('fajr',    '05:25', '05:45'),
  ('dhuhr',   '12:50', '13:15'),
  ('asr',     '16:05', '16:20'),
  ('maghrib', '18:35', '18:40'),
  ('isha',    '19:45', '20:00'),
  ('jumuah',  '13:15', '13:45');