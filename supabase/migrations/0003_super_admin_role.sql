-- 0003: add the super_admin role. Must run on its own, before 0004.
alter type public.app_role add value if not exists 'super_admin' after 'admin';