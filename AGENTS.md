# Project Memory: Global Guidelines Consultancy Platform

## 1. Client & Business Overview
- **Client**: Global Guidelines Consultancy and Visa Services Pvt. Ltd.
- **Core Operations**: Overseas education counseling, university admissions, student visa processing, and standardized test preparation (IELTS, PTE, TOEFL, SAT, GRE, GMAT).
- **Offices**:
  - **Head Office**: Putalisadak / Bagbazar, Kathmandu, Nepal (`01-4525327`, `+977-970-2709933`)
  - **Branch Office**: Link Road, Birgunj, Nepal
- **Official Government Approvals & Accreditations**:
  - **MOEST Approval No**: 1459 (Ministry of Education, Science and Technology, Government of Nepal)
  - **Company Registration No**: 168812/73/074
- **Official Social Channels**:
  - Instagram: https://www.instagram.com/globalguidelines/
  - Facebook: https://www.facebook.com/globalguidelinesnepal
  - TikTok: @globalguidelines

---

## 2. Technical Stack & Environment
- **Framework**: Next.js 14.2 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS with custom brand palette, Lucide React icons
- **Database & ORM**: PostgreSQL via Prisma ORM (`prisma/schema.prisma`). Production: Neon (Vercel Marketplace, `DATABASE_URL` + `DATABASE_URL_UNPOOLED`). Local: Docker container `gg-postgres-dev` on port 5433 (`docker start gg-postgres-dev`). The build runs `prisma migrate deploy`.
- **Authentication**: NextAuth.js (Credentials Provider with bcrypt passwords) for staff; separate student accounts at `/student/login` (signed `gg_student` cookie)
- **Default CMS Admin**:
  - Email: `admin@globalguidelines.com`
  - Password: `admin123`
- **Server Ports**:
  - Local Port: `http://localhost:3000` (`npm run dev`)
- **File Uploads**: `lib/storage/files.ts`. On Vercel: public Blob store `gg-media` (team photos, media) and private Blob store `gg-student-docs` (student documents, opened by staff via `/api/admin/documents`). Locally (no Blob env vars): `public/uploads/`. Vercel limits a request to 4.5 MB, so `/upload` allows 4 MB per submission.
- **Deployment**: Vercel project `global-guidelines-consultancy`; pushing to `master` deploys production. Re-point the manual aliases `global-guidelines.vercel.app` and `global-guidelines-consultancy.vercel.app` to the new deployment afterwards (see GEMINI.md section 7).

---

## 3. Brand Identity & Design System
- **Color Palette**:
  - Primary Navy: `#0F2C59` (Trust, Authority, Institutional standard)
  - Brand Red: `#E53935` / `#DC2626` (Action, Urgency, National flag accent)
  - Warm Gold: `#F59E0B` (Excellence, Accreditations, Ratings)
  - Clean Background: `#F8FAFC`
- **Navigation Rules**:
  - Brand logo links to `/`.
  - "Home" link was explicitly removed from the public navbar.
- **Google Stitch Workflow**:
  - The client will perform final visual polish using **Google Stitch** at the very end. Keep layouts clean, semantic, dynamic, and compatible.

---

## 4. Platform Architecture & Key Routes
### Public Pages:
- `/` - Short homepage: 3D hero (autoplay takeoff), Services, Destinations, Testimonials, Why Choose Us, Counselors, 6-Stage Journey, FAQ, Talk to a counselor. Hidden sections are toggled with `HOME_SECTIONS` in `app/(public)/page.tsx`. MOEST badge appears in the footer only.
- `/upload`, `/test-registration`, `/mock-test`, `/student/*`, `/coming-soon/[feature]` - Student document portal, test bookings, student accounts, and "coming soon" placeholders (careers, partner portal).
- `/about` - About Us page (who we are, mission & vision, values, counselors). Menu: Services -> `/services`, About Us / Who We Are -> `/about`, Certified Counselors Team -> `/team`.
- `/universities/[country]` - University list per destination (usa, uk, australia, new-zealand, canada, europe). All lists live in `lib/data/universities.ts`; the names there are placeholders until the client sends the real partner list.
- `/services` & `/services/[slug]` - Study destinations (UK, USA, Australia, New Zealand, Canada, Europe) and test preparation services.
- `/case-studies` & `/case-studies/[slug]` - Visa grant stories and student admission milestones.
- `/resources` - Downloadable visa document checklists, toolkits, and university guides.
- `/insights` & `/insights/[slug]` - Dynamic visa updates, embassy policy changes, and educational blogs.
- `/contact` - Interactive consultation booking form routing to CMS Inquiries.

### CMS Studio (`/dashboard/*`):
- `/dashboard` - Executive stats (inquiries, articles, services, case studies) and recent lead feeds.
- `/dashboard/articles` - Mobile card view + desktop table, rich TipTap editor with image support.
- `/dashboard/services` - Study track and service manager with CRUD operations.
- `/dashboard/case-studies` - Visa success story manager with outcome metrics.
- `/dashboard/resources` - Student downloadables and guide manager.
- `/dashboard/testimonials` - Student review and rating manager.
- `/dashboard/team` - Counselor directory with direct one-click image upload.
- `/dashboard/inquiries` - Master-detail student leads manager with responsive mobile drill-down.
- `/dashboard/media`, `/dashboard/intakes`, `/dashboard/celebrations` - Shown as "Coming soon" for now (`lib/admin/comingSoon.ts`).

---

## 5. Mobile & Responsive Design Rules
- All CMS dashboards are wrapped in `components/admin/DashboardShell.tsx` which provides:
  - Slide-over off-canvas navigation drawer with backdrop blur on `<1024px` screens.
  - Hamburger toggle header with user profile badge.
  - Automatic drawer close on route selection.
- All modals must include `max-h-[90vh] overflow-y-auto` and use `grid-cols-1 sm:grid-cols-2` to prevent modal boundary clipping on mobile.
- Inquiries CRM uses responsive master-detail navigation (`mobileView: "list" | "detail"`) with a clear back button on small screens.
- Tables have responsive mobile card views (`md:hidden`) for optimal touch usability.

---

## 6. Development Precautions
- **Never run `next build` concurrently while `next dev` is running**, as it overwrites `.next` webpack manifests and causes temporary chunk 404s.
- Always use `revalidatePath` inside server actions when mutating data.
- Never write uploads straight to disk: use `lib/storage/files.ts` so they go to Vercel Blob in production.
- Do not run `vercel env pull` into `.env.local` (it would point local dev at the production database); pull to another file.
- **SEO**: every new public page must export `metadata = pageMetadata({ title, description, path })` from `lib/seo/site.ts` (client pages: put it in a sibling `layout.tsx`) and be added to `app/sitemap.ts` if it should be indexed. Do not repeat the brand in the title; the template adds "| Global Guidelines".
- **Hero performance**: keep `HeroTakeoffExperience` server-rendered (no `ssr: false`) and keep the warm-up before the takeoff clock starts (see GEMINI.md section 4).
- Deploy and audit steps: `.claude/skills/global-guidelines-release/SKILL.md`.
