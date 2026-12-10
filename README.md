# GoldenBrush by Sumita

A responsive makeup artist portfolio and booking website built with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Supabase admin dashboard

The profile, contact details, and portfolio are managed through the protected `/admin` dashboard. Supabase provides authentication, the database, and image storage.

1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the Supabase project. Do not use a `service_role` or secret key in this app.
2. Confirm the Supabase Storage bucket named `portfolio_images` exists.
3. Run `supabase/migrations/20261207143000_admin_dashboard.sql` in the Supabase SQL Editor. It creates the tables and Row Level Security policies, makes the portfolio bucket publicly readable, and seeds the current profile and portfolio records.
4. In Supabase Auth, disable public sign-ups, invite `makeupbysumita@gmail.com`, and complete the password setup. Set the Auth Site URL and allowed redirect URLs for localhost and the production domain. The SQL policies only grant dashboard write access to this email.
5. Start the app and sign in at `/admin/login`. Use **Move existing images to Storage** and **Move current portrait to Supabase Storage** to migrate the seeded local images.
6. Add the same public environment variables to Vercel. Configure Supabase Auth’s site URL and redirect URLs for both local development and the production domain.

Public pages continue to use the existing local content as a logged server-side fallback until the migration is applied. Newly uploaded and migrated portfolio images are stored in Supabase Storage; the original assets in `public/images/` are retained.

## Production

```bash
npm run build
npm start
```
