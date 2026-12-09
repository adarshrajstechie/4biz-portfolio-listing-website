# BizFolio — Business Directory & SEO Web Portfolio Platform

A full-stack **Next.js (TypeScript App Router)** business profile and web portfolio platform built with **Prisma ORM** and Tailwind CSS (`#122048` primary brand color). Business owners can list their business in an SEO-friendly directory and publish a complete, template-driven portfolio website without hiring an agency.

---

## Key Features

- **Project Structure:** `src/app` App Router with `@/*` mapped to `./src/*` in `tsconfig.json`.
- **SEO-Ready Business Portfolios (`/b/[slug]`):** Dynamic `generateMetadata`, OpenGraph tags, Schema.org `LocalBusiness` JSON-LD structured data, `robots.ts`, and dynamic `sitemap.ts`.
- **Authentication & Two-Step OTP:**
  - Customer registration with email, phone, username, profile name, profile photo (URL or upload), password, and **Registration Email OTP**.
  - **Two-Step Login OTP** on every sign-in (works with SMTP via Nodemailer, or in local testing mode via `ENABLE_DEV_OTP_PREVIEW="true"`).
- **Monetization & Preview-vs-Publish Feature Gating:**
  - **Basic (Free):** Classic Directory template, 1 listing, SEO indexing.
  - **Growth Pro (Paid Tier 1):** Public contact details, Modern Showcase & Studio Minimal templates, gallery, testimonials.
  - **Enterprise Elite (Paid Tier 2):** Executive Luxe template, **Floating Fixed Call & WhatsApp Buttons**, priority featured placement.
  - Customers can **preview** any higher-tier template or feature in Draft/Preview mode (`/b/[slug]?preview=true`), while publishing premium features is gated by their active plan.
- **Super Admin Control Center (`/admin`):**
  - Credentials configurable anytime in `.env` (`SUPER_ADMIN_EMAIL`, `SUPER_ADMIN_PASSWORD`).
  - Manage customer profiles, assign/upgrade plans, configure plan pricing & feature flags, and moderate/feature business listings.
- **Provider-Agnostic Prisma ORM:** Zero Supabase SDK calls in application logic. Switch databases by updating `provider` in `prisma/schema.prisma` and `DATABASE_URL` in `.env`.

---

## Quick Setup (VS Code & Windows PowerShell)

Open the project folder in **VS Code**, launch the integrated **PowerShell** terminal (`Ctrl + ~`), and run:

### 1. Install Dependencies
```powershell
npm install
```

### 2. Generate Prisma Client & Push Schema to Database
```powershell
npx prisma generate
npx prisma db push
```
> **Note on Connection String:** `.env` and `.env.local` are pre-configured with the Supabase PostgreSQL pooler URLs. If a local CLI tool or URL parser complains about `@` inside the password (`4bizinternational@123`), URL-encode `@` as `%40` (`4bizinternational%40123`).

### 3. Seed Initial Plans, Super Admin & Sample Portfolios
```powershell
npm run db:seed
```

### 4. Verify TypeScript & Run Development Server
```powershell
npm run typecheck
npm run dev
```
Open **http://localhost:3000** in your browser.

---

## Testing Accounts & OTP Verification

- **Super Admin:** Configured in `.env` / `.env.local` (`superadmin@bizfolio.com` / `SuperAdmin@2026!`).
- **Demo Customer Accounts (from seed):**
  - `arjun.menon@malabarinteriors.in` / `Demo@1234` (Enterprise Elite)
  - `priya.nair@keralaspicecraft.com` / `Demo@1234` (Growth Pro)
  - `rahul.verma@vermadigital.in` / `Demo@1234` (Basic Free)
- **Email OTP:** With `ENABLE_DEV_OTP_PREVIEW="true"` and blank `SMTP_HOST`, the 6-digit OTP is logged in the terminal and displayed in a dev preview banner on the screen. For production, fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS` and set `ENABLE_DEV_OTP_PREVIEW="false"`.

---

## Switching Database Providers (e.g. VPS PostgreSQL, MySQL, SQLite)

1. Open `prisma/schema.prisma` and change `provider = "postgresql"` to `"mysql"` or `"sqlite"` (and remove `directUrl` if not using a separate session pooler).
2. Update `DATABASE_URL` in `.env` and `.env.local`.
3. Run:
```powershell
npx prisma generate
npx prisma db push
npm run db:seed
```
