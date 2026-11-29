# Architecture

```mermaid
flowchart LR
  V[Visitor browser] -->|HTML, JS, images| VER[Vercel: Next.js 15 app router]
  V -->|video streams| ST[(Supabase Storage<br/>public bucket)]
  VER -->|server-side fetch, cached 1h| GH[(GitHub REST API<br/>repos, stars, last push)]
  V -->|POST /api/contact, /api/guestbook| API[Next route handlers<br/>zod validation, IP hash, honeypot]
  API -->|anon key + RLS insert| DB[(Supabase Postgres)]
  DB --- TR{{rate-limit trigger<br/>5 msgs / hour / IP hash}}
  OWNER[Owner] -->|Table editor| DB
  V -->|iframe| PAGES[GitHub Pages demos<br/>one per project repo]
```

## Who can do what (the part that matters for security)

| Actor | Contact messages | Guestbook | Storage |
|---|---|---|---|
| Visitor (anon key) | insert only, never read | insert (pending), read approved | read public files |
| Owner (dashboard login) | read and triage | approve / delete | upload with service key from own laptop |
| Vercel deployment | has only the anon key | same | nothing secret stored |

Why this is safe even though the anon key is public: Row Level Security is enabled **and forced** on both tables, table privileges are revoked for `anon` and re-granted only for the operations above, and the database itself rejects floods through a trigger. Calling the API directly cannot bypass any of it.

## Data flow decisions

- **Server Components first.** The page is a Server Component; GitHub data is fetched on the server with `revalidate: 3600`, so visitors never hit GitHub's rate limit and no token reaches the browser.
- **Small client islands.** Only the interactive parts (voice toggle, hero timeline, work bin, project filters, forms) are client components. Everything else ships as HTML.
- **No secrets in the client.** The only public variables are the Supabase URL, the anon key (RLS-protected) and the media base URL.
- **IPs are never stored.** `sha256(salt + ip)` is stored for rate limiting only.
- **Graceful degradation.** Without Supabase configured the form shows a clear fallback with a mailto link in production; in development an in-memory store makes the whole flow testable.

## Demos

Every project repo publishes its own live demo on GitHub Pages (`https://<user>.github.io/<repo>/`). They all run in a **demo mode** with mock data and need no keys. The portfolio opens them in a sandboxed iframe and offers an "open in a new tab" link.

## Testing

- `npm test`: unit tests (validation, sanitising, IP hashing, copy completeness).
- `python e2e/test_site.py`: 16 browser checks (video playback, confidential watermark, filters, forms, rate limit, 404, headers, mobile overflow) using Playwright with headless Edge.
