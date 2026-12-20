-- Tamper-proof admin allowlist: only emails listed in public.admins can edit shop data.
create table if not exists public.admins (
  email text primary key
);

alter table public.admins enable row level security;
grant select on table public.admins to authenticated;

drop policy if exists "authenticated read own admin status" on public.admins;
create policy "authenticated read own admin status" on public.admins
  for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

drop policy if exists "owner write products" on public.products;
drop policy if exists "owner write gallery"  on public.gallery;
drop policy if exists "owner write settings" on public.settings;
drop policy if exists "owner write photos"   on storage.objects;

create policy "owner write products" on public.products
  for all to authenticated
  using (exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))))
  with check (exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))));

create policy "owner write gallery" on public.gallery
  for all to authenticated
  using (exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))))
  with check (exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))));

create policy "owner write settings" on public.settings
  for all to authenticated
  using (exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))))
  with check (exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))));

create policy "owner write photos" on storage.objects
  for all to authenticated
  using (bucket_id = 'photos' and exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))))
  with check (bucket_id = 'photos' and exists (select 1 from public.admins a where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))));
