-- Add generated photos for Plants, Bird Cages, Hamsters, and Pet Food & Treats
update products set image_url = '/photos/shop/plants-decor.jpg' where name = 'Plants, Rocks & Decor';
update products set image_url = '/photos/shop/bird-cages.jpg' where name = 'Bird Cages';
update products set image_url = '/photos/shop/hamsters.jpg' where name = 'Hamsters & Small Pets';
update products set image_url = '/photos/shop/pet-food-treats.jpg' where name = 'Pet Food & Treats';
