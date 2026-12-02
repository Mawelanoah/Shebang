-- Nails by Shebang – Supabase schema (run in Supabase SQL Editor)
-- Phase 2: enables permanent bookings + reviews + owner access

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null,
  phone text not null,
  service text not null,
  service_option text not null,
  price_zar integer not null,
  preferred_date date not null,
  preferred_time time not null,
  notes text,
  status text not null default 'pending'
    check (status in ('pending','confirmed','rejected','completed','cancelled'))
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null,
  rating integer not null check (rating between 1 and 5),
  review_text text not null,
  is_public boolean not null default true
);

alter table public.bookings enable row level security;
alter table public.reviews enable row level security;

create policy "Anyone can create booking"
  on public.bookings for insert
  with check (true);

create policy "Owners read bookings"
  on public.bookings for select
  to authenticated
  using (true);

create policy "Owners update bookings"
  on public.bookings for update
  to authenticated
  using (true);

create policy "Anyone can submit review"
  on public.reviews for insert
  with check (true);

create policy "Public read public reviews"
  on public.reviews for select
  using (is_public = true);

create policy "Owners manage reviews"
  on public.reviews for all
  to authenticated
  using (true);

-- Never put the service_role key in frontend code. Use anon key + RLS only.
