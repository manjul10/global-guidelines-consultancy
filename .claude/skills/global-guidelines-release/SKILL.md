---
name: global-guidelines-release
description: Release checklist for the Global Guidelines consultancy site - mobile/SEO audit, build, push to master, re-point the two manual Vercel aliases, live checks. Use when deploying this project to Vercel or auditing it before a release.
---

# Global Guidelines release

Project: `/home/crazzy/projects/consultancy-platform` (Next.js 14, Prisma, Neon, Vercel Blob).
Vercel project `global-guidelines-consultancy`, team scope `manjulg11gmailcoms-projects`, production branch `master`.

## 1. Before deploying
1. Ask the user before committing, pushing or deploying.
2. `npx tsc --noEmit -p .` and `npm run build` (never while `next dev` runs).
3. Local check: `npx next start -p 3005`, open http://localhost:3005.
4. Mobile/SEO audit with Playwright (bundled chromium) on every public page at 360, 390 and 768 px:
   - `document.documentElement.scrollWidth` must equal the viewport width (no sideways scroll).
   - Form fields under 16px font cause iPhone zoom; `app/globals.css` forces 16px under 768px.
   - Each page: one `<h1>`, title <= ~60 chars, description <= 160, `link[rel=canonical]`, `og:image`.
   - `/robots.txt` and `/sitemap.xml` return 200.
   - Headless WebGL is software-rendered, so 3D timings there are much slower than real devices.
5. Secret scan the diff (no Neon URLs, Blob tokens, passwords).

## 2. Deploy
```bash
cd /home/crazzy/projects/consultancy-platform
git push origin master                       # Vercel builds production (runs prisma migrate deploy)
npx vercel ls global-guidelines-consultancy --scope manjulg11gmailcoms-projects   # wait for Ready
npx vercel alias set <new-deployment-url> global-guidelines.vercel.app --scope manjulg11gmailcoms-projects
npx vercel alias set <new-deployment-url> global-guidelines-consultancy.vercel.app --scope manjulg11gmailcoms-projects
```
The two main addresses are manual aliases and do NOT follow new deployments on their own;
`consultancy-platform-three.vercel.app` updates automatically.

## 3. After deploying
- curl the main pages on https://global-guidelines.vercel.app (expect 200), `/dashboard` -> 307 to `/login`,
  `/api/admin/documents` -> 401 without login.
- Check the homepage headline is in the HTML (`From Nepal to`) and the canonical points at `https://global-guidelines.vercel.app`.
- Update `GEMINI.md` section 8 and `AGENTS.md` if anything changed.

## Gotchas
- Never `vercel env pull` into `.env.local` (points local dev at production Neon). Pull to /tmp.
- New public pages: use `pageMetadata()` from `lib/seo/site.ts` and add them to `app/sitemap.ts`.
- The user dislikes loaders and slow intros; keep the hero quick and server-rendered.
