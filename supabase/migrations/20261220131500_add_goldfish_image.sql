-- Add photo for Goldfish so all Fish cards have matching images
update products
set image_url = '/photos/livestock/goldfish.jpg'
where name = 'Goldfish';
