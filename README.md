# Mahmoud Khalaf — Portfolio (`Next.js 15` + `Supabase` + `GitHub ISR`)

Personal engineering & AI video production portfolio built with **Next.js 15 (App Router, Server Components)**, **TypeScript**, **Supabase Postgres (Row-Level Security + DB-enforced rate limiting)**, **Supabase Storage**, and **server-cached GitHub REST metadata**.

- **Live site:** `https://github.com/khalaf780/mahmoud-khalaf-portfolio`
- **Architecture notes:** [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

## Highlights

- **NLE Showreel Hero & Clip Bin:** Interactive three-track timeline (`V1 Video`, `C1 Code`, `M1 ML`) synced to the reel playhead, paired with a filterable program monitor supporting both `16:9` studio commercials, `9:16` vertical UGC hook variations, and watermarked view-only institutional previews.
- **Bilingual Voice Switch (`Formal` / `مصري`):** Instant switch between recruiter-ready English and Egyptian Arabic microcopy with automatic `RTL` directionality (`IBM Plex Sans Arabic`).
- **Live Engineering Showcase:** Server-rendered repository cards enriched hourly via GitHub REST API (`revalidate: 3600`) with embedded sandboxed `GitHub Pages` live demos and screenshot galleries.
- **Zero-Trust Visitor Backend (`Supabase` + `Zod`):**
  - `POST /api/contact` & `GET/POST /api/guestbook` validate inputs with `Zod`, strip control characters, silently drop honeypot bots, and hash visitor IPs (`SHA-256` + server-only salt — raw IPs are never stored).
  - Postgres enforces **Row-Level Security (`ENABLE` + `FORCE`)**, revokes default privileges, and runs a `SECURITY DEFINER` rate-limit trigger (`5` contact messages / `3` guestbook entries per hashed IP per hour).

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling & Type | Custom token CSS, `Bricolage Grotesque`, `IBM Plex Sans`, `IBM Plex Sans Arabic`, `JetBrains Mono` |
| Database & Media | Supabase Postgres (RLS + triggers) & Supabase Storage (`portfolio-media` public bucket) |
| Validation & Tests | `Zod`, `Vitest` (15 unit tests), `Playwright` (16 headless browser E2E checks) |

## Local Development

```bash
npm install
npm run dev
# open http://localhost:3100
```

Without `.env.local`, the app runs cleanly out of the box using local `/public` assets and an in-memory development store for the contact and guestbook endpoints.

## Tests

```bash
npm test                  # Vitest unit suite (validation, IP hashing, bilingual copy)
npm run typecheck         # TypeScript strict check
python e2e/test_site.py   # 16 Playwright end-to-end checks against localhost:3100
```

## Production Setup (Free Tier: Vercel + Supabase)

1. Create a free Supabase project and run [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql) in the SQL Editor.
2. Copy `.env.example` to `.env.local`, fill `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` (local upload only), then upload the video reel files once:
   ```bash
   npm run media:upload
   ```
3. Import this repository into **Vercel** and set:
   - `NEXT_PUBLIC_SITE_URL`
   - `GITHUB_USERNAME`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_MEDIA_BASE_URL`
   - `IP_HASH_SALT`

## License

MIT © 2026 [Mahmoud Ahmed Khalaf](https://www.linkedin.com/in/mahmoudakhalaf)

