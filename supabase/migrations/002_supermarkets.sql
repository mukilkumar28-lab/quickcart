-- 002_supermarkets.sql
-- Supermarkets, staff links, approval status and security rules.

create table public.supermarkets (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) > 0),
  area text not null check (char_length(trim(area)) > 0),
  address text,
  opens_at time not null default '08:00',
  closes_at time not null default '22:00',
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'suspended', 'rejected')),
  created_at timestamptz not null default now()
);

create table public.supermarket_staff (
  supermarket_id uuid not null
    references public.supermarkets (id) on delete cascade,
  user_id uuid not null
    references public.profiles (id) on delete cascade,
  staff_role text not null default 'owner'
    check (staff_role in ('owner', 'staff')),
  created_at timestamptz not null default now(),
  primary key (supermarket_id, user_id)
);

create index supermarket_staff_user_id_idx
  on public.supermarket_staff (user_id);

-- Helper: is the current user an admin?
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

-- Owners register a store. Store + owner link are created together (one transaction).
create or replace function public.register_supermarket(
  p_name text,
  p_area text,
  p_address text,
  p_opens_at time,
  p_closes_at time
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := (select auth.uid());
  v_role text;
  v_id uuid;
begin
  if v_user is null then
    raise exception 'Not logged in';
  end if;

  select role into v_role from public.profiles where id = v_user;
  if v_role is distinct from 'owner' then
    raise exception 'Only owners can register a supermarket';
  end if;

  insert into public.supermarkets (name, area, address, opens_at, closes_at)
  values (trim(p_name), trim(p_area), p_address, p_opens_at, p_closes_at)
  returning id into v_id;

  insert into public.supermarket_staff (supermarket_id, user_id, staff_role)
  values (v_id, v_user, 'owner');

  return v_id;
end;
$$;

-- Only admins can approve, reject or suspend a store.
create or replace function public.set_supermarket_status(
  p_supermarket_id uuid,
  p_status text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Only admins can change store status';
  end if;

  if p_status not in ('pending', 'approved', 'suspended', 'rejected') then
    raise exception 'Invalid status';
  end if;

  update public.supermarkets
  set status = p_status
  where id = p_supermarket_id;
end;
$$;

revoke execute on function public.register_supermarket(text, text, text, time, time)
  from public, anon;
grant execute on function public.register_supermarket(text, text, text, time, time)
  to authenticated;

revoke execute on function public.set_supermarket_status(uuid, text)
  from public, anon;
grant execute on function public.set_supermarket_status(uuid, text)
  to authenticated;

-- Row-Level Security
alter table public.supermarkets enable row level security;
alter table public.supermarket_staff enable row level security;

create policy "Anyone can view approved supermarkets"
  on public.supermarkets for select
  to anon, authenticated
  using (status = 'approved');

create policy "Staff can view their own supermarket"
  on public.supermarkets for select
  to authenticated
  using (
    exists (
      select 1 from public.supermarket_staff s
      where s.supermarket_id = supermarkets.id
        and s.user_id = (select auth.uid())
    )
  );

create policy "Admins can view all supermarkets"
  on public.supermarkets for select
  to authenticated
  using (public.is_admin());

create policy "Owners can update their supermarket details"
  on public.supermarkets for update
  to authenticated
  using (
    exists (
      select 1 from public.supermarket_staff s
      where s.supermarket_id = supermarkets.id
        and s.user_id = (select auth.uid())
        and s.staff_role = 'owner'
    )
  )
  with check (
    exists (
      select 1 from public.supermarket_staff s
      where s.supermarket_id = supermarkets.id
        and s.user_id = (select auth.uid())
        and s.staff_role = 'owner'
    )
  );

create policy "Users can see their own staff links"
  on public.supermarket_staff for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy "Admins can see all staff links"
  on public.supermarket_staff for select
  to authenticated
  using (public.is_admin());

-- Defense in depth: browsers can never insert or delete directly,
-- and owners can edit details but never the status.
revoke insert, update, delete on public.supermarkets from anon;
revoke insert, delete on public.supermarkets from authenticated;
revoke update on public.supermarkets from authenticated;
grant update (name, area, address, opens_at, closes_at)
  on public.supermarkets to authenticated;

revoke insert, update, delete on public.supermarket_staff from anon, authenticated;
