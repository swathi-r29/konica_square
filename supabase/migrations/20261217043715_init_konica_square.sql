-- Run once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists products (
  id bigint generated always as identity primary key,
  name text not null,
  category text not null,
  note text not null default '',
  icon text not null default 'Fish',
  in_stock boolean not null default true,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists gallery (
  id bigint generated always as identity primary key,
  path text not null,
  url text not null,
  alt text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists settings (
  id int primary key default 1 check (id = 1),
  phone text,
  whatsapp text,
  address text,
  hours text,
  updated_at timestamptz not null default now()
);

alter table products enable row level security;
alter table gallery  enable row level security;
alter table settings enable row level security;

-- Everyone can read; only a signed-in owner can change anything.
create policy "public read products" on products for select using (true);
create policy "owner write products" on products for all to authenticated using (true) with check (true);
create policy "public read gallery"  on gallery  for select using (true);
create policy "owner write gallery"  on gallery  for all to authenticated using (true) with check (true);
create policy "public read settings" on settings for select using (true);
create policy "owner write settings" on settings for all to authenticated using (true) with check (true);

-- Photo storage bucket
insert into storage.buckets (id, name, public) values ('photos', 'photos', true) on conflict (id) do nothing;
create policy "public read photos" on storage.objects for select using (bucket_id = 'photos');
create policy "owner write photos" on storage.objects for all to authenticated
  using (bucket_id = 'photos') with check (bucket_id = 'photos');

-- Starter products (the owner can edit or delete these in /admin)
insert into products (name, category, note, icon, in_stock, featured) values
  ('Betta (Fighter) Fish', 'Fish', 'Single-tank fish in many colours', 'Fish', true, true),
  ('Goldfish', 'Fish', 'Hardy and good for first tanks', 'Fish', true, true),
  ('Guppies & Mollies', 'Fish', 'Lively community fish', 'Fish', true, false),
  ('Angelfish & Discus', 'Fish', 'Ask what is in stock this week', 'Fish', true, false),
  ('Glass Aquariums', 'Tanks', 'Desk to floor sizes, made to order', 'Box', true, true),
  ('Filters & Air Pumps', 'Tanks', 'Keep the water clear and oxygenated', 'Wind', true, false),
  ('Lights & Heaters', 'Tanks', 'For plants, colour and tropical fish', 'Lightbulb', true, false),
  ('Plants, Rocks & Decor', 'Tanks', 'Set up your tank scape', 'Leaf', true, false),
  ('Lovebirds & Budgies', 'Pets', 'Colourful, social pet birds', 'Bird', true, true),
  ('Dogs & Cats Supplies', 'Pets', 'Collars, leashes, bones, beds and toys', 'PawPrint', true, false),
  ('Bird Cages', 'Pets', 'Cages and stands for budgies, lovebirds and more', 'Bird', true, false),
  ('Hamsters & Small Pets', 'Pets', 'With cages, wheels and bedding', 'PawPrint', true, false),
  ('Fish Food', 'Food & Care', 'Flakes, pellets and frozen options', 'Wheat', true, false),
  ('Water Conditioners', 'Food & Care', 'Make tap water safe for fish', 'Droplets', true, false),
  ('Pet Food & Treats', 'Food & Care', 'Dog food, cat food and bird seed', 'Bone', true, false);
