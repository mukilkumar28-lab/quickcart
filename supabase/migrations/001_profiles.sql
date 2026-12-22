-- 001_profiles.sql
-- Creates the profiles table, the signup trigger and security rules.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  role text not null default 'customer'
    check (role in ('customer', 'owner', 'admin')),
  created_at timestamptz not null default now()
);

-- Runs after every signup and creates the matching profile.
-- Only 'customer' or 'owner' can be chosen. 'admin' can never be self-assigned.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), 'New user'),
    case
      when new.raw_user_meta_data ->> 'role' = 'owner' then 'owner'
      else 'customer'
    end
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row-Level Security
alter table public.profiles enable row level security;

create policy "Users can read their own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Users can update their own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Users may change their name, but never their role.
revoke update on public.profiles from authenticated;
grant update (full_name) on public.profiles to authenticated;
