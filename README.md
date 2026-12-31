# Greenpasture Homes

Modern real estate web application & PWA for **Greenpasture Homes** (RC: 1138175), showcasing verified land and housing estates across Abuja and Ogun State.

Built with **Vite**, **React**, **React Router**, **Tailwind CSS v4**, **Framer Motion**, and **Supabase**.

---

## Features

### Public Website
- **Estates Catalog & Comparison (`/estates`):** Filter by state (Abuja / Ogun), property type (Plots / Ready units), live search, side-by-side **Compare** table, and **FHA Gateway Estate** video spotlight.
- **Estate Detail Pages (`/estates/:slug`):** Plot/unit pricing with per-option WhatsApp enquiry, embedded Vimeo video tours, site-progress photo gallery with lightbox, nearby landmarks + Google Maps embed, and downloadable HTML **Fact Sheet**.
- **Interactive Payment Plan Calculator:** Estimate initial deposit (20%–70%) and monthly installments (Outright, 3, 6, 12, or 18 months) with one-click WhatsApp submission.
- **Site Inspection & Contact (`/contact`, `/book` & modal):** Supports in-person visits and live virtual tours, saves leads to Supabase `enquiries`, and opens a pre-filled WhatsApp message.
- **Saved Estates Shortlist:** Save/bookmark estates to `localStorage` and send a combined shortlist enquiry on WhatsApp.
- **Investor Launch Alerts:** Email/WhatsApp subscription bar in the footer and News page backed by Supabase `subscribers`.
- **News / Blog & Gallery (`/news`, `/gallery`):** Markdown blog posts and masonry photo gallery with category filtering and lightbox.
- **PWA & SEO:** Installable Progressive Web App (`public/manifest.webmanifest`, `public/sw.js`), dynamic per-route meta/OG tags (`SeoHead.jsx`), JSON-LD structured data (`RealEstateAgent`, `FAQPage`, `Residence`, `Article`), `robots.txt`, and `sitemap.xml`.
- **Analytics:** Optional Google Analytics 4 and Meta Pixel event tracking (`src/lib/analytics.js`).

### Admin Dashboard (`/admin`)
Authenticated via Supabase Auth (`admins` table check):
- **Posts:** Create, edit, and delete Markdown news/blog articles with cover image upload.
- **Estates:** Manage estates, pricing options, amenities, landmarks, cover images, and video embed URLs.
- **Gallery:** Upload WebP-compressed site-progress photos by estate/category.
- **Enquiries:** View, search, filter (Inspections / Messages), reply via WhatsApp/email, and export CSV.
- **Subscribers:** View, filter (Email / WhatsApp), and export investor alert subscribers to CSV.
- **Promos:** Create, preview, schedule, and activate promotional popups with optional banner images.

---

## Getting Started

```bash
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview production build locally |
| `npm test` | Run Vitest unit & component tests |

---

## Environment Variables

Create a `.env` file in the project root (see `.gitignore` — `.env` is ignored):

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional analytics
VITE_GA_ID=G-XXXXXXXXXX
VITE_META_PIXEL_ID=123456789012345
```

> Without Supabase credentials, the site falls back to the static estate data in `src/data/estates.js` and continues to route enquiries via WhatsApp (`src/data/site.js`).

---

## Supabase Setup

- **Tables:** `estates`, `posts`, `gallery_images`, `enquiries`, `subscribers`, `promos`, `admins`
- **Storage Buckets:** `estates`, `blog`, `gallery`, `heroes`

---

## Project Structure

```text
public/
  manifest.webmanifest   # PWA manifest
  sw.js                  # Service worker for app shell & offline fallback
  robots.txt             # Search engine crawl rules
  sitemap.xml            # Sitemap for core pages and estates
  og-cover.jpg           # Default Open Graph social share image
src/
  components/            # Layout, modals, SEO, motion primitives, PWA install button
  data/                  # Fallback estate data (estates.js) & company info (site.js)
  hooks/                 # useEstates, useHero
  lib/                   # supabase.js, whatsapp.js, analytics.js
  pages/                 # Public pages & /admin management tabs
  test/                  # Vitest setup & component tests
```
