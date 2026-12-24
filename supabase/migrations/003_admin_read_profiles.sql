-- 003_admin_read_profiles.sql
-- Lets admins read every profile (needed to show store owner names).
-- is_admin() is security definer, so it does not trigger this policy again.

create policy "Admins can read all profiles"
  on public.profiles for select
  to authenticated
  using (public.is_admin());
  