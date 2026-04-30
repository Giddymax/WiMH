# Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Add these Vercel environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD`
4. The app stores the editable CMS payload in `public.site_content` as JSONB.
5. Uploads go to the public Supabase Storage bucket named `site-media`.
6. Donation, volunteer, partner, and contact forms go to `public.submissions`.

The service role key is only used in server-side route handlers. Never expose it to client components.
