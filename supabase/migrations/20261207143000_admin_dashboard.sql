create table if not exists public.site_profile (
  id text primary key default 'main' check (id = 'main'),
  bio text not null,
  portrait_url text not null,
  phone_display text not null,
  phone_raw text not null,
  email text not null,
  hours text not null,
  instagram_handle text not null,
  instagram_url text not null,
  youtube_handle text not null,
  youtube_url text not null,
  facebook_url text not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_items (
  id text primary key default gen_random_uuid()::text,
  title text not null,
  category text not null check (
    category in ('Bridal', 'Party', 'Engagement', 'Traditional', 'Model')
  ),
  image_url text not null,
  caption text not null default '',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists portfolio_items_public_order_idx
  on public.portfolio_items (is_published, sort_order);

alter table public.site_profile enable row level security;
alter table public.portfolio_items enable row level security;

grant select on public.site_profile to anon, authenticated;
grant update on public.site_profile to authenticated;
grant select on public.portfolio_items to anon, authenticated;
grant insert, update, delete on public.portfolio_items to authenticated;

drop policy if exists "Public can read the site profile" on public.site_profile;
create policy "Public can read the site profile"
  on public.site_profile for select
  to anon, authenticated
  using (true);

drop policy if exists "GoldenBrush admin can update the site profile" on public.site_profile;
create policy "GoldenBrush admin can update the site profile"
  on public.site_profile for update
  to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com')
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com');

drop policy if exists "Public can read published portfolio items" on public.portfolio_items;
create policy "Public can read published portfolio items"
  on public.portfolio_items for select
  to anon, authenticated
  using (
    is_published
    or lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com'
  );

drop policy if exists "GoldenBrush admin can manage portfolio items" on public.portfolio_items;
create policy "GoldenBrush admin can manage portfolio items"
  on public.portfolio_items for all
  to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com')
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com');

do $$
begin
  if not exists (
    select 1 from storage.buckets where id = 'portfolio_images'
  ) then
    raise exception 'Supabase Storage bucket "portfolio_images" was not found.';
  end if;
end
$$;

update storage.buckets
set
  public = true,
  file_size_limit = 10485760,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']
where id = 'portfolio_images';

drop policy if exists "Public can view GoldenBrush portfolio images" on storage.objects;
create policy "Public can view GoldenBrush portfolio images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'portfolio_images');

drop policy if exists "GoldenBrush admin can upload portfolio images" on storage.objects;
create policy "GoldenBrush admin can upload portfolio images"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'portfolio_images'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com'
  );

drop policy if exists "Only GoldenBrush admin can upload portfolio images" on storage.objects;
create policy "Only GoldenBrush admin can upload portfolio images"
  on storage.objects as restrictive for insert
  to public
  with check (
    bucket_id <> 'portfolio_images'
    or lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com'
  );

drop policy if exists "GoldenBrush admin can update portfolio images" on storage.objects;
create policy "GoldenBrush admin can update portfolio images"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'portfolio_images'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com'
  )
  with check (
    bucket_id = 'portfolio_images'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com'
  );

drop policy if exists "Only GoldenBrush admin can update portfolio images" on storage.objects;
create policy "Only GoldenBrush admin can update portfolio images"
  on storage.objects as restrictive for update
  to public
  using (
    bucket_id <> 'portfolio_images'
    or lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com'
  )
  with check (
    bucket_id <> 'portfolio_images'
    or lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com'
  );

drop policy if exists "GoldenBrush admin can delete portfolio images" on storage.objects;
create policy "GoldenBrush admin can delete portfolio images"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'portfolio_images'
    and lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com'
  );

drop policy if exists "Only GoldenBrush admin can delete portfolio images" on storage.objects;
create policy "Only GoldenBrush admin can delete portfolio images"
  on storage.objects as restrictive for delete
  to public
  using (
    bucket_id <> 'portfolio_images'
    or lower(coalesce(auth.jwt() ->> 'email', '')) = 'makeupbysumita@gmail.com'
  );

insert into public.site_profile (
  id, bio, portrait_url, phone_display, phone_raw, email, hours,
  instagram_handle, instagram_url, youtube_handle, youtube_url, facebook_url
)
values (
  'main',
  'Welcome to GoldenBrush by Sumita. Trained at UK International London Beauty School, New Delhi, I create bridal and occasion looks across Delhi NCR & Nepal. My focus is on thoughtful, long-wearing makeup, hairstyling, and nail looks that help you feel like yourself.',
  '/images/about-portrait.jpg',
  '+91 8700836541',
  '918700836541',
  'panditsumita9315@gmail.com',
  'Mon – Sun: By Appointment',
  '@goldenbrush.by.sumita',
  'https://www.instagram.com/goldenbrush.by.sumita/',
  '@sumita_makeover',
  'https://www.youtube.com/@sumita_makeover',
  'https://www.facebook.com/share/1GfWiVdH57/?mibextid=wwXIfr'
)
on conflict (id) do nothing;

insert into public.portfolio_items (
  id, title, category, image_url, caption, is_published, sort_order
)
values
  ('portfolio-bridal-1', 'The Crimson Bride', 'Bridal', '/images/portfolio-bridal.jpg', 'Bridal makeup and styling by GoldenBrush by Sumita.', true, 1),
  ('portfolio-bridal-2', 'Bridal Radiance', 'Bridal', '/images/portfolio-bridal-2.jpg', 'A bridal look created for a memorable celebration.', true, 2),
  ('portfolio-bridal-3', 'Classic Bridal Glam', 'Bridal', '/images/portfolio-bridal-3.jpg', 'Bridal makeup and styling by GoldenBrush by Sumita.', true, 3),
  ('portfolio-engagement', 'Engagement Glow', 'Engagement', '/images/portfolio-engagement.jpg', 'An engagement look for a special celebration.', true, 4),
  ('portfolio-engagement-1', 'Celebration in Bloom', 'Engagement', '/images/portfolio-engagement1.jpg', 'Engagement makeup and styling by GoldenBrush by Sumita.', true, 5),
  ('portfolio-model', 'Editorial Model Look', 'Model', '/images/portfolio-model.jpg', 'A camera-ready makeup look by GoldenBrush by Sumita.', true, 6),
  ('portfolio-party', 'Soft Party Glam', 'Party', '/images/portfolio-party.jpg', 'Party makeup and styling by GoldenBrush by Sumita.', true, 7),
  ('portfolio-party-1', 'Evening Celebration', 'Party', '/images/portfolio-party1.jpg', 'A polished look for an evening celebration.', true, 8),
  ('portfolio-party-2', 'Fresh Occasion Glam', 'Party', '/images/portfolio-party2.jpg', 'Party makeup and styling by GoldenBrush by Sumita.', true, 9),
  ('portfolio-traditional', 'Traditional Elegance', 'Traditional', '/images/portfolio-traditional.jpg', 'Traditional makeup and styling by GoldenBrush by Sumita.', true, 10),
  ('portfolio-traditional-1', 'Festive Traditional Look', 'Traditional', '/images/portfolio-traditional1.jpg', 'A traditional look for a festive celebration.', true, 11),
  ('portfolio-traditional-2', 'Classic Cultural Glam', 'Traditional', '/images/portfolio-traditional2.jpg', 'Traditional makeup and styling by GoldenBrush by Sumita.', true, 12),
  ('portfolio-traditional-3', 'Timeless Traditional Style', 'Traditional', '/images/portfolio-traditiona3.jpg', 'A timeless look for a special occasion.', true, 13),
  ('portfolio-original', 'Evening Party Finish', 'Party', '/images/portfolio-1.png', 'A finished occasion look by GoldenBrush by Sumita.', true, 14)
on conflict (id) do nothing;
