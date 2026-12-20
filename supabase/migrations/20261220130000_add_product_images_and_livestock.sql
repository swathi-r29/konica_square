-- Add image_url column to products and populate livestock from Konica Aquarium stock

alter table products add column if not exists image_url text not null default '';

-- Update existing starter rows with matching names, notes, and images
update products
set
  name = 'Halfmoon Betta (Fighter Fish)',
  note = 'Super Red, Mustard Gas, Yellow, Koi & Blue Halfmoon Bettas',
  image_url = '/photos/livestock/betta-halfmoon.jpg',
  featured = true
where name in ('Betta (Fighter) Fish', 'Halfmoon Betta (Fighter Fish)');

update products
set
  name = 'Full Red & Koi Guppies',
  note = 'Albino Full Red, Koi Tuxedo & Dumbo Ear Guppies',
  image_url = '/photos/livestock/guppy-red.jpg'
where name in ('Guppies & Mollies', 'Full Red & Koi Guppies');

update products
set
  name = 'Marble & Koi Angelfish',
  note = 'Freshwater Marble, Silver & Koi Angelfish',
  image_url = '/photos/livestock/angelfish.jpg'
where name in ('Angelfish & Discus', 'Marble & Koi Angelfish');

update products
set image_url = '/photos/birds.jpg'
where name = 'Lovebirds & Budgies';

update products
set image_url = '/photos/taiyo-pack.jpg'
where name = 'Fish Food';

-- Insert newly added fish & bird varieties if not already present
insert into products (name, category, note, icon, image_url, in_stock, featured)
select 'Flowerhorn Cichlid (Red Dragon & Kamfa)', 'Fish', 'Show-quality Red Dragon & Kamfa with bright pearls & kok', 'Fish', '/photos/livestock/flowerhorn.jpg', true, true
where not exists (select 1 from products where name = 'Flowerhorn Cichlid (Red Dragon & Kamfa)');

insert into products (name, category, note, icon, image_url, in_stock, featured)
select 'Bala Shark (Silver Shark)', 'Fish', 'Sleek silver schooling sharks with black-edged fins', 'Fish', '/photos/livestock/bala-shark.jpg', true, false
where not exists (select 1 from products where name = 'Bala Shark (Silver Shark)');

insert into products (name, category, note, icon, image_url, in_stock, featured)
select 'Gold & Orange Swordtail', 'Fish', 'Hardy orange-gold livebearers with long sword tails', 'Fish', '/photos/livestock/swordtail.jpg', true, false
where not exists (select 1 from products where name = 'Gold & Orange Swordtail');

insert into products (name, category, note, icon, image_url, in_stock, featured)
select 'Green-Cheeked Conure', 'Pets', 'Playful, social hand-tamed conure parrots', 'Bird', '/photos/livestock/conure.jpg', true, true
where not exists (select 1 from products where name = 'Green-Cheeked Conure');
