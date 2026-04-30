# Who Is My Helper Deployment Guide

This guide is written for beginners. Follow the steps slowly and in order.

## 1. What You Need

- A GitHub account
- A Supabase account
- A Vercel account
- This project folder on your computer
- Node.js installed

## 2. Test The Site Locally

Open a terminal in the project folder and run:

```bash
npm install
npm run build
npm run dev
```

Open the local website URL shown in the terminal, usually:

```text
http://localhost:3000
```

Admin login defaults:

```text
Username: administrator
Password: WIMH@Admin2025
```

## 3. Create A GitHub Repository

1. Go to GitHub.
2. Click **New repository**.
3. Name it something like `who-is-my-helper`.
4. Do not add a README if GitHub asks.
5. Click **Create repository**.

In your project folder terminal, run the commands GitHub shows you. They usually look like this:

```bash
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

## 4. Create Supabase Project

1. Go to Supabase.
2. Click **New project**.
3. Choose an organisation.
4. Enter a project name.
5. Create a strong database password and save it somewhere safe.
6. Wait for Supabase to finish creating the project.

## 5. Run The Supabase SQL

1. In Supabase, open your project.
2. Click **SQL Editor**.
3. Open this file in the project:

```text
supabase/schema.sql
```

4. Copy everything inside it.
5. Paste it into the Supabase SQL Editor.
6. Click **Run**.

This creates:

- `site_content` table for website CMS content
- `submissions` table for forms
- `site-media` storage bucket for images and videos

## 6. Get Supabase Keys

In Supabase:

1. Go to **Project Settings**.
2. Click **API**.
3. Copy these values:

```text
Project URL
anon public key
service_role key
```

Important: never share the `service_role` key publicly.

## 7. Deploy To Vercel

1. Go to Vercel.
2. Click **Add New Project**.
3. Import your GitHub repository.
4. Keep the framework as **Next.js**.
5. Add environment variables before deploying.

Add these variables:

```text
NEXT_PUBLIC_SITE_URL=https://your-vercel-domain.vercel.app
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
ADMIN_USERNAME=administrator
ADMIN_PASSWORD=choose_a_strong_password
```

6. Click **Deploy**.

## 8. After Deployment

Open your live site.

Then open:

```text
https://your-domain.com/login
```

Login with your admin username and password.

Test these things:

- Upload a main hero image.
- Edit a programme.
- Upload a programme image.
- Upload a programme page hero image.
- Add a gallery image.
- Save changes.
- Refresh the public site.
- Submit donation, volunteer, partner, and contact forms.
- Check submissions in the admin dashboard.

## 9. Important Upload Note

On your local computer, uploads can save to local fallback storage.

On Vercel, local file storage does not last. Supabase Storage is required for reliable uploads.

That is why the Supabase environment variables are important.

## 10. Common Problems

### Images upload locally but not on Vercel

Check that these are set in Vercel:

```text
NEXT_PUBLIC_SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
```

Also confirm the `site-media` bucket exists in Supabase.

### Admin says unauthorized

Make sure you are logged in at:

```text
/login
```

### Content saves but does not show

Refresh the public site.

If it still does not show, check the `site_content` table in Supabase.

### Build fails on Vercel

Run this locally:

```bash
npm run build
```

Fix any error shown, then push again to GitHub.

## 11. Safe Admin Password Advice

Change this in Vercel:

```text
ADMIN_PASSWORD
```

Use a strong password. Do not keep the default password for a live public site.
