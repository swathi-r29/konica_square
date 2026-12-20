-- Grant API role access so RLS policies can take effect
grant usage on schema public to anon, authenticated;
grant select on table public.products, public.gallery, public.settings to anon;
grant all on table public.products, public.gallery, public.settings to authenticated;
grant usage, select on all sequences in schema public to authenticated;
