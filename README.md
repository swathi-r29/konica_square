# Konica Square Aquarium & Pets

React + Vite + Tailwind + React Router + Lucide, with a Supabase-powered owner area at `/admin`.

## Run locally
    npm install
    npm run dev
Without Supabase keys the public site works using built-in demo data and `/admin` shows a setup notice.

## Set up the owner area (about 10 minutes, free tier)
1. Create a project at supabase.com.
2. SQL Editor > New query > paste `supabase/schema.sql` > Run. (Run it once.)
3. Authentication > Providers > Email: keep it on. Authentication > Sign In / Providers > turn **off "Allow new users to sign up"**. This matters: any signed-in user can edit the site.
4. Authentication > Users > Add user > create the owner's email and password (tick "Auto confirm").
5. Project Settings > API: copy the Project URL and the anon public key.
6. Copy `.env.example` to `.env` and paste both values. Run `npm run dev`, open `/admin`, sign in.

## Deploy to Vercel
Import the repo (Vite preset), and add the same two variables under Settings > Environment Variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`), then redeploy. `vercel.json` handles page routing.

## Owner guide (share this with the shop)
- Go to `yourwebsite.com/admin` and sign in.
- Photos: tap "Add photos", choose from your phone. They go live straight away. Add a short description under each photo, or delete ones you do not want.
- Products & stock: tick or untick "In stock" when fish sell out or arrive. "Add item" creates a new product.
- Shop details: change phone, WhatsApp, address and opening hours.
