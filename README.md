# Dabrily — AI Automation Website

Production website for **Dabrily**, an AI automation company serving Ontario & Québec small businesses.

**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · next-intl (EN/FR) · Netlify

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy env file and fill in your Zoho URLs
cp .env.local.example .env.local

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it auto-redirects to `/en`.

---

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values.

| Variable | Where to find it |
|---|---|
| `ZOHO_BOOKINGS_URL` | Zoho Bookings → Embed → iframe src |
| `ZOHO_SIGNUP_FORM_URL` | Zoho Forms (sign-up form) → Share → Embed |
| `ZOHO_CONTACT_FORM_URL` | Zoho Forms (contact form) → Share → Embed |
| `ZOHO_BLOG_CAPTURE_URL` | Zoho Forms (blog capture) → Share → Embed |
| `ZOHO_DEMO_QUALIFIER_URL` | Zoho Forms (demo qualifier) → Share → Embed |
| `NEXT_PUBLIC_SALES_IQ_CODE` | Zoho SalesIQ → Settings → Installation |
| `NEXT_PUBLIC_PAYMENTS_ENABLED` | Set `true` when ready to take payments |
| `ZOHO_SUBSCRIPTIONS_URL` | Zoho Subscriptions → Embed (activate with flag above) |

**All env vars must also be added in Netlify UI:** Site Settings → Environment Variables.

---

## Activating Payments

The payment section on `/sign-up` is hidden behind a feature flag. To activate:

1. Set `NEXT_PUBLIC_PAYMENTS_ENABLED=true` in Netlify environment variables
2. Set `ZOHO_SUBSCRIPTIONS_URL` to your Zoho Subscriptions embed URL
3. Redeploy — no code changes needed

---

## Language / i18n

The site is fully bilingual:

- English: `/en/*`
- French: `/fr/*`

All strings live in `messages/en.json` and `messages/fr.json`. The language toggle in the Navbar and Footer switches between locales instantly.

French browser visitors are auto-redirected to `/fr` via a Netlify Edge Function (`netlify/edge-functions/detect-language.ts`).

---

## Adding Blog Posts

1. Create a new `.mdx` file in `content/blog/`
2. Add frontmatter:

```mdx
---
title: "Your Post Title"
excerpt: "Short description for the blog list."
date: "2025-02-01"
category: "AI Receptionist"
locale: "en"
readTime: "4 min read"
---

Your MDX content here...
```

3. Set `locale: "fr"` for French posts. The blog page filters by locale automatically.

---

## Deploying to Netlify

1. **Push to GitHub** — create a new repo and push this project
2. **Connect to Netlify** — New site → Import from Git → select your repo
3. **Add environment variables** in Netlify UI (Site Settings → Environment Variables)
4. **Connect domain** — dabrily.com → Site Settings → Domain Management
5. **Deploy** — Netlify auto-deploys on every push to `main`

The `netlify.toml` in this repo configures:
- Build command and publish directory
- Security headers (PIPEDA / Law 25 compliant)
- Language detection edge function
- Root-level locale redirects

---

## Zoho Integration Checklist

Before launch, configure these in Zoho:

- [ ] **CRM**: Create custom fields (Province, Language, Industry, CASL consent, etc.)
- [ ] **CRM**: Set pipeline stages (New Lead → Demo Booked → … → Closed Won)
- [ ] **Bookings**: Create "20-min Discovery Call" and "45-min Full Demo" appointment types
- [ ] **Bookings**: Set up EN + FR confirmation email templates
- [ ] **Forms**: Build and test all 4 forms (sign-up, contact, blog capture, demo qualifier)
- [ ] **Campaigns**: Build 5 email sequences (Sign-Up Welcome, Demo Booked, Post-Demo, Contact Form, Re-engagement)
- [ ] **SalesIQ**: Enable chat widget and assign to your inbox

---

## Project Structure

```
app/[locale]/           Pages (EN + FR via next-intl routing)
components/
  layout/               Navbar, Footer, CookieBanner
  home/                 Hero, ProofStrip, ProblemSolution, ServicesGrid, …
  services/             ServiceSection, FAQAccordion
  shared/               Button, AnimateIn, CountUp, LanguageToggle, ComplianceBadges
  zoho/                 ZohoEmbed, ZohoSalesIQ, PaymentSection (stub)
  blog/                 PostCard, CategoryFilter
content/blog/           MDX blog posts
messages/               en.json + fr.json (all UI strings)
netlify/edge-functions/ Language detection (Deno/Edge runtime)
```

---

## Compliance Notes

- **PIPEDA + Law 25**: Privacy Policy covers both. 72-hour breach notification for QC.
- **Bill 96**: French toggle on every page. All legal pages exist in both languages.
- **CASL**: Consent checkbox on every form. Double opt-in managed by Zoho Campaigns.
- **PHIPA**: Separate data-handling agreement required for medical/dental clients.
- **Cookies**: Consent banner with 3 categories (Necessary / Analytics / Marketing). Preferences in localStorage.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Development server (http://localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Start production server locally |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | TypeScript type check |

---

© 2025 Dabrily · Ontario & Québec, Canada · dabrily.com
