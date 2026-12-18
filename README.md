# FRAME BY NAIVED — Website & Studio Admin

A mobile-first Next.js website using the supplied Frame By Naived logo and the four wedding photographs uploaded with the project. No stock or AI-generated wedding photographs have been added.

## What's included

- Luxury editorial landing page with mobile navigation.
- Your supplied FN logo in the header, admin login and footer.
- Click-to-preview portfolio using the four supplied wedding photographs.
- Enquiry form with database storage.
- WhatsApp links for both studio numbers: +91 92019 09118 and +91 96914 31971.
- Optional automatic WhatsApp notifications to both numbers through Meta WhatsApp Cloud API.
- Private admin login at `/admin`, passkey read only on the server.
- Admin dashboard at `/admin/dashboard`: enquiry list/status, basic page-view counts, portfolio upload/publish/hide, and create additional pages.
- Additional pages are published at `/pages/<slug>`.

## Important: backend setup is required

This is a full-stack Next.js application. The admin dashboard, enquiry storage, visit tracking, portfolio uploads and custom pages require a Supabase project and a hosting provider that supports Next.js server routes (Vercel is the easiest option; Netlify can also host Next.js with its adapter).

### 1. Create and configure Supabase

1. Create a project at https://supabase.com.
2. Open **SQL Editor** and run the complete contents of `supabase/schema.sql`.
3. In **Project Settings → API**, copy the Project URL, anon/public key and service-role key.
4. In Supabase Storage, confirm the public bucket named `portfolio` exists. The SQL file creates it.

### 2. Set environment variables on your host

Copy `.env.example` values into your hosting provider's Environment Variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` — server-only; never prefix it with `NEXT_PUBLIC_`.
- `ADMIN_PASSKEY=2104` — requested initial passkey. It is short and should be changed to a stronger secret before the site is public.
- `ADMIN_SESSION_SECRET` — set a long, random secret (at least 32 random characters).

Optional automatic WhatsApp delivery:
- `WHATSAPP_CLOUD_API_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`

The WhatsApp Cloud API values must belong to a properly configured Meta WhatsApp Business Platform account. Without them, the enquiry is saved and the visitor sees two WhatsApp buttons to send the enquiry manually to each number. A normal website cannot silently send a WhatsApp message merely by opening a `wa.me` link.

### 3. Deploy

Recommended: import this project into Vercel, set the environment variables, then deploy. For Netlify, connect the GitHub repository, use the Next.js runtime/plugin, set the same environment variables, and deploy. Re-deploy after changing environment variables.

Local development:

```bash
npm install
cp .env.example .env.local
# Fill in the real Supabase values in .env.local
npm run dev
```

Then open `http://localhost:3000`.

## Admin use

- Open `/admin`.
- Enter the configured passkey (initially `2104` if you leave the example value).
- Enquiries can be reviewed and their status changed.
- Portfolio images can be uploaded, then hidden or published.
- New standalone pages can be created from the Pages section; share the resulting `/pages/<slug>` URL.

## Analytics note

The dashboard counts page views recorded by this site, not verified unique people. It intentionally does not collect names, precise locations, device fingerprints or advertising identifiers. A browser session is counted once per tab session.

## Security notes

- Do not commit `.env.local` or expose the Supabase service-role key.
- Change `ADMIN_PASSKEY` from `2104` before sharing the live admin URL publicly; a four-digit passkey is weak.
- Keep `ADMIN_SESSION_SECRET` private and random.
- This dashboard is protected by an HTTP-only, signed session cookie. For a high-traffic commercial deployment, add rate limiting and periodic security review.
