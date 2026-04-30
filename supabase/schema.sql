create table if not exists public.site_content (
  id text primary key default 'main',
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

drop policy if exists "Public can read published site content" on public.site_content;
create policy "Public can read published site content"
on public.site_content for select
to anon, authenticated
using (true);

-- Server writes use SUPABASE_SERVICE_ROLE_KEY through Next.js API routes.
insert into public.site_content (id, content)
values ('main', '{}'::jsonb)
on conflict (id) do nothing;

create table if not exists public.submissions (
  id uuid primary key,
  type text not null check (type in ('donation', 'volunteer', 'partner', 'contact')),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  amount text,
  created_at timestamptz not null default now()
);

alter table public.submissions enable row level security;

-- Submissions are written and read by server-side route handlers with SUPABASE_SERVICE_ROLE_KEY.
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can read site media" on storage.objects;
create policy "Public can read site media"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'site-media');
