# Armory Intel — Marketing Site

Standalone Next.js marketing/landing site for **armoryintel.co**. Kept separate
from the application repo so it deploys independently (the app lives on Railway;
this lives on Vercel).

- **Marketing:** `armoryintel.co` + `www.armoryintel.co` → this project (Vercel)
- **App:** `app.armoryintel.co` → the application (Railway, unchanged)

## Develop

```bash
npm install
npm run dev   # http://localhost:3000
```

## Edit content

Most copy lives in the section components under `src/app/components/`. Key links
(sign-in URL, demo/contact) are centralized in `src/app/site.ts` — update the
`demoUrl` to your real scheduling link or keep the mailto fallback.

## Deploy to Vercel

1. Push this folder to its own GitHub repo.
2. In Vercel: **Add New → Project → import the repo** (framework auto-detected
   as Next.js, no config needed).
3. **Project → Settings → Domains:** add `armoryintel.co` and `www.armoryintel.co`.
4. Vercel shows the exact DNS records. In **Namecheap → Advanced DNS**, add:

   | Type  | Host | Value                  |
   | ----- | ---- | ---------------------- |
   | A     | @    | 76.76.21.21            |
   | CNAME | www  | cname.vercel-dns.com   |

   Leave the existing `CNAME app → *.up.railway.app` record untouched.
   Delete any default Namecheap "URL Redirect"/parking record on `@` or `www`.

SSL is provisioned automatically once DNS propagates.

## Branding

Colors (violet primary `oklch(0.5 0.24 275)`, navy `oklch(0.19 0.04 275)`) and
the Geist font are ported from the app so the two stay visually consistent.
Logo: `public/logo.png` (from the app's `gun.png`).
