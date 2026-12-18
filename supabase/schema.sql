create extension if not exists pgcrypto;
create table if not exists public.enquiries (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 phone text not null,
 email text,
 event_type text not null check (event_type in ('Wedding','Pre-Wedding','Engagement','Reception','Other')),
 event_date text not null,
 location text not null,
 services text default '',
 message text default '',
 status text not null default 'new' check (status in ('new','contacted','booked','rejected')),
 created_at timestamptz not null default now()
);
alter table public.enquiries enable row level security;
-- Public visitors may submit via server route using service role key only.
-- Authenticated studio admins may read and update enquiries.
create policy "admin read enquiries" on public.enquiries for select to authenticated using (true);
create policy "admin update enquiries" on public.enquiries for update to authenticated using (true) with check (true);
create policy "admin delete enquiries" on public.enquiries for delete to authenticated using (true);
-- Do NOT add an anon insert policy: submissions are handled by the server route.
create table if not exists public.portfolio_items (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 description text default '',
 category text not null,
 media_url text not null,
 media_type text not null check(media_type in ('image','video')),
 published boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.portfolio_items enable row level security;
create policy "public read published portfolio" on public.portfolio_items for select to anon, authenticated using (published = true);
create policy "admin manage portfolio" on public.portfolio_items for all to authenticated using (true) with check (true);

-- Basic page-view tracking. Stores a path and timestamp, not visitor identity.
create table if not exists public.site_visits (
 id uuid primary key default gen_random_uuid(),
 path text not null default '/',
 visited_at timestamptz not null default now()
);
alter table public.site_visits enable row level security;
-- Writes are performed only by the server using the service-role key.
-- No public read or write policy is required.

-- Create the public media bucket used by the admin portfolio uploader.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('portfolio','portfolio',true,12582912,array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do nothing;
create policy "public can view portfolio images" on storage.objects for select using (bucket_id='portfolio');
create policy "server role manages portfolio images" on storage.objects for all using (bucket_id='portfolio' and auth.role()='service_role') with check (bucket_id='portfolio' and auth.role()='service_role');

create table if not exists public.site_pages (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 slug text not null unique,
 content text not null default '',
 published boolean not null default true,
 created_at timestamptz not null default now()
);
alter table public.site_pages enable row level security;
create policy "public read published pages" on public.site_pages for select to anon,authenticated using (published=true);
-- Admin writes are performed by the server using the service-role key.
