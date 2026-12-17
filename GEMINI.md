# Project Memory: Global Guidelines Consultancy Platform

## 1. Client & Business Overview
- **Client**: Global Guidelines Consultancy and Visa Services Pvt. Ltd.
- **Core Operations**: Overseas education counseling, university admissions, student visa processing, and standardized test preparation (IELTS, PTE, TOEFL, SAT, GRE, GMAT).
- **Offices**:
  - **Head Office**: Brihaspati Sadan (3rd Floor), Putalisadak / Bagbazar, Kathmandu, Nepal (`01-4525327`, `+977-970-2709933`)
  - *(Note: Birgunj branch reference was removed per client request; Kathmandu Head Office is the sole active operational location)*
- **Official Government Approvals & Accreditations**:
  - **MOEST Approval No**: 1459 (Ministry of Education, Science and Technology, Government of Nepal)
  - **Company Registration No**: 168812/73/074
- **Official Social Channels**:
  - Instagram: https://www.instagram.com/globalguidelines/
  - Facebook: https://www.facebook.com/globalguidelinesnepal
  - TikTok: @globalguidelines

---

## 2. Technical Stack & Live Production Deployments
- **Framework**: Next.js 14.2 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS with custom brand palette, Lucide React icons
- **3D Graphics Engine**: Three.js with GLTF Loader for procedural runway, commercial airliner, and orbital earth
- **Database & ORM**: PostgreSQL via Prisma ORM (`prisma/schema.prisma`, migrations in `prisma/migrations/`)
  - **Production**: Neon Postgres (Free plan) from the Vercel Marketplace, resource `global-guidelines-db`, region us-east-1. Vercel sets `DATABASE_URL` (pooled) and `DATABASE_URL_UNPOOLED` (direct, used by migrations).
  - **Local development**: Docker container `gg-postgres-dev` (postgres:16-alpine) on `127.0.0.1:5433`, database `globalguidelines`; connection string lives in the gitignored `.env`.
  - `npm run build` runs `prisma generate && prisma migrate deploy && next build`, so schema migrations apply automatically on every Vercel deploy.
  - The old SQLite file `prisma/dev.db` is no longer used (kept only as a historical copy; `scripts/copy-sqlite-to-postgres.mjs` copied it into Postgres).
- **File Uploads (Vercel Blob)** via `lib/storage/files.ts`:
  - `gg-media` (public store, `BLOB_READ_WRITE_TOKEN`): team photos and media library files.
  - `gg-student-docs` (private store, `DOCS_STORE_ID`, OIDC): student documents. Staff open them through `/api/admin/documents?path=...` (NextAuth login required).
  - Without those env vars (local dev) files are written to `public/uploads/` as before.
  - Vercel caps one request body at 4.5 MB, so the `/upload` page limits a submission to 4 MB in total. Larger files need direct browser-to-Blob uploads (not built yet).
- **Authentication**: NextAuth.js (Credentials Provider with bcrypt passwords, JWT session) for staff. Students have a separate login (`/student/login`, HMAC-signed httpOnly cookie `gg_student`, signed with `NEXTAUTH_SECRET`).
- **Default CMS Admin**:
  - Email: `admin@globalguidelines.com`
  - Password: `admin123`
- **Git Repository**:
  - Remote: `https://github.com/manjul10/global-guidelines-consultancy.git`
  - Vercel production branch: `master` (a push to `master` deploys production automatically)
  - Latest deploy commit (2026-12-17): `fddae49` - `feat: Postgres + Vercel Blob, student accounts, simpler homepage, faster hero`
- **Live Vercel Production Deployments** (project `global-guidelines-consultancy`):
  - Primary Production URL: [https://global-guidelines.vercel.app/](https://global-guidelines.vercel.app/)
  - Secondary Production URL: [https://global-guidelines-consultancy.vercel.app/](https://global-guidelines-consultancy.vercel.app/)
  - Auto-updating URL: `https://consultancy-platform-three.vercel.app`
  - The two main URLs are manual aliases: after each deploy, re-point them (see section 7) or they keep serving the previous deployment.
- **Local Server**:
  - Start the database: `docker start gg-postgres-dev`
  - `http://localhost:3000` via `npm run dev`, or a production preview with `npm run build && npx next start -p 3005`

---

## 3. Brand Identity & Design System
- **Color Palette**:
  - **Signature Royal Navy**: `#0F2C59` (Authority, Trust, Prestige, Table headers, Featured cards)
  - **Authentic Nepal Red**: `#E53935` / `#DC2626` (Primary action CTA buttons, key kickers, accents)
  - **Warm Gold / Amber**: `#F59E0B` (Accreditations, verified ratings, badges)
  - **Clean Backgrounds**: Clean White (`#FFFFFF`) and Light Slate (`#F8FAFC` / `slate-50`) with subtle borders (`border-slate-200/90`)
  - **Dark Navy Accents**: Strictly Deep Royal Navy (`#0F2C59` / `bg-brand-navy-950`). **No pitch-black `#0b1320` or `#000000` or terminal cyberpunk monospace styles with neon colors.**
- **Logos**:
  - Light Backgrounds (Navbar, Login card): `/logo-emblem.png` with crisp Royal Navy & Nepal Red typography (no blurry duplicate subtext underneath).
  - Dark Navy Backgrounds (Footer, Admin Sidebar): Elevated white brand badge (`bg-white px-4 py-2.5 rounded-2xl border border-slate-200/90 shadow-sm`) with the authentic `/logo-emblem.png` (Deep Royal Navy `#0F2C59` cap & Nepal Red `#E53935` chevron).
  - The duplicate `#1459` tag next to the header title was explicitly removed per client preference.
- **Document Upload Placement**:
  - Dedicated full-featured portal at [`/upload`](/upload) with 25MB file validation, magic-byte security, and unique reference codes (`GG-DOC-XXXXX`).
  - Homepage featured CTA (Section 8): *"Ready to Apply? Upload Your Documents Online"* with direct *"Upload Documents Now"* button.
  - Header Utility Strip: *"Upload Documents"* link alongside student and partner logins.
  - Services Navigation Dropdown: Direct entry *"Upload Student Documents - Fast-track transcript & passport evaluation"*.
  - Footer Quick Links: Direct entry *"Upload Documents Portal"*.

---

## 4. 3D Hero Takeoff Experience (`components/3d/HeroTakeoffExperience.tsx`)
- **Tribhuvan International Airport (KTM / VNKT) Runway**:
  - Procedural high-resolution asphalt surface with tire rubber touchdown skid marks.
  - PAPI 4-light array, green threshold light bar, elevated blue taxiway stanchions, and amber centerline beacons.
  - Realistic ground contact shadow beneath aircraft wheels to eliminate floating look.
- **Authentic Nepal Airlines Jetliner Livery**:
  - High-poly commercial airliner mapped with Nepal Airlines livery:
    - Pure white fuselage with authentic red and blue cheating lines.
    - Nepal Red vertical stabilizer with the white sun & moon emblem.
    - Blue engine cowlings.
- **Orbital Flight Dynamics & Globe**:
  - Unified single-canvas takeoff that autoplays once on load like a video (no scroll control). The plane is already rolling when it appears (no runway hold); full intro is about 4.3 s, then the orbit keeps moving. Timing constants (`ROLL_S`, `CRUISE_SPEED`, `RUNWAY_HOLD_MS`) are near the animation loop. `prefers-reduced-motion` jumps straight to the orbit.
  - **Loading (2026-12-17)**: the hero is server-rendered (no `ssr: false`), so the headline arrives with the page instead of after the 3D code. The homepage preloads `/models/airplane.glb` and the three Nepal Airlines textures with `ReactDOM.preload` in `app/(public)/page.tsx`.
  - **Smooth start**: the canvas starts hidden; once the plane model and textures are in, `renderer.compileAsync` + `renderer.initTexture` run, then the canvas fades in (450 ms) and the takeoff starts. The takeoff clock adds at most 70 ms per frame, so a slow frame pauses the plane instead of making it jump. Fallback start after 2.5 s.
  - **Globe textures** load at once with `ImageBitmapLoader` (decoded off the main thread; plain `TextureLoader` on old Safari/Firefox) and swap into 1x1 stand-in textures, so the shader never recompiles mid-flight.
    - **Stage 1 (0 -> 25%)**: Runway roll and acceleration.
    - **Stage 2 (25 -> 60%)**: Aerodynamic rotation, wheel lift-off, and climbing turn with golden contrail ribbons.
    - **Stage 3 (60 -> 100%)**: Seamless transition into satellite orbit around the NASA Blue Marble Earth.
  - **Anti-Penetration Guard**: Distance clamp calculation strictly enforces minimum clearance altitude above atmosphere (4.55 units) and clouds (4.25 units), eliminating any clipping inside the globe.
  - **Clean Earth**: Realistic Rayleigh atmospheric scattering shader; zero flight arrows, dotted arcs, or clutter on the globe surface.
- **User Prompts**:
  - Top Radar: Clean bold sans text (`IN ORBIT: KATHMANDU (KTM) ➔ {DEST}`).
  - Bottom Prompt: Frosted Brand Royal Navy pill (`bg-brand-navy-950/85`) with red airplane icon.

---

## 5. Security & Defensive Engineering Hardening
1. **HTTP Response Security Headers** ([next.config.mjs](next.config.mjs)):
   - `X-Frame-Options: SAMEORIGIN` (prevents clickjacking attacks)
   - `X-Content-Type-Options: nosniff` (mitigates MIME-confusion attacks)
   - `X-XSS-Protection: 1; mode=block`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
2. **Access Control & Server Actions**:
   - All server actions in `app/actions/*.ts` verify `const session = await getServerSession(authOptions)` before executing database mutations.
   - All `/dashboard/:path*` routes protected via JWT inspection in [`middleware.ts`](middleware.ts).
3. **Student Document Upload Security** ([app/api/student-documents/route.ts](app/api/student-documents/route.ts)):
   - In-memory sliding-window IP rate limiting (max 8 submissions per 10 minutes).
   - Strict extension whitelist (`.pdf`, `.jpg`, `.jpeg`, `.png`, `.webp`, `.doc`, `.docx`).
   - Magic byte signature verification (`%PDF-`, `0xFF 0xD8 0xFF`, `0x89 P N G`, `RIFF WEBP`, `PK\x03\x04`, `0xD0 0xCF 0x11 0xE0`).
   - Cryptographic random token filenames (`crypto.randomBytes`) preventing directory traversal or file overwrites.
4. **Input Sanitization**:
   - Public inquiry submissions validated with strict Zod schemas; database operations parameterized via Prisma ORM (zero SQL injection surface).

---

## 6. Page Inventory & Theme Status
- `/` - Homepage, kept short (Alfa Beta-style). Order: 3D hero -> Services ("Everything You Need, Under One Roof") -> Popular Destinations -> Student Visa Grants (testimonials) -> Why Choose Us -> Meet Your Counselors -> 6-Stage Journey -> FAQ -> Talk to a counselor. New section components live in `components/home/HomeSections.tsx`.
  - Switched-off sections (not deleted) are controlled by the `HOME_SECTIONS` object at the top of `app/(public)/page.tsx`: course finder, upcoming intakes, test-prep highlight, student life gallery, latest insights, upload banner, and the Govt Approved / stats strip. Set a flag to `true` to show it again.
- **MOEST approval badge**: shown in the footer only (removed elsewhere at the client's request).
- `/study-abroad` - Comparison tables with Royal Navy `#0F2C59` headers, clean sans cost cells, 6-step visa roadmap, bottom counseling banner.
- `/contact` - Comprehensive head office & branch directory, consultation booking form.
- `/upload` - Student document portal with tracking reference IDs (`GG-DOC-XXXXX`); files go to the private Blob store; 4 MB per submission.
- `/test-registration` and `/mock-test` - Booking forms that create inquiries (prefilled when a student is logged in).
- `/student/signup`, `/student/login`, `/student/account` - Student accounts; "My Requests" lists their bookings and uploads.
- `/coming-soon/[feature]` - Placeholder pages for `careers` and `partner-portal` (linked from the top bar with "Soon" badges).
- `/insights` & `/insights/[slug]` - Visa policy changes and education blogs with Brand Royal Navy CTA cards.
- `/services` & `/services/[slug]` - Program catalogs and test preparation curriculum.
- `/case-studies` & `/case-studies/[slug]` - Real student visa success stories.
- `/team` - Leadership and certified counselor profiles.
- `/about` - About Us (built 2026-12-17): intro, Who We Are + quick facts, Mission & Vision, four values, then the homepage's Why Choose Us, Meet Your Counselors and Talk to a Counselor sections. Mission/vision wording is a draft awaiting client approval; no founding year or director message yet (client to supply). MOEST number deliberately not shown here (footer only).
- `/login` - Staff login (clean white authentication card over Royal Navy gradient backdrop).
- `/dashboard/*` - Responsive CMS studio. Working: articles, services, case studies, testimonials, team, resources, inquiries. Shown as "Coming soon" (`lib/admin/comingSoon.ts`, Sidebar "Soon" badges): media library, intakes, celebrations.
- **Navigation (2026-12-17)**: "Services" opens `/services` (was a dead button); "About Us" and "Who We Are & Mission" open `/about`; "Certified Counselors Team" opens `/team`. The Services dropdown's first two items open `/services/abroad-study-university-admissions` and `/services/visa-documentation-interview-prep` (they break if those slugs are renamed in the CMS). Footer "Study in ..." links go to `/study-abroad?country=...` (the page ignores `?country` for now).
- **Missing pages (404)**: Privacy Policy and Terms of Service (linked from the footer).

### SEO & Mobile (2026-12-17)
- `lib/seo/site.ts`: `SITE_URL` (env `NEXT_PUBLIC_SITE_URL`, default `https://global-guidelines.vercel.app`), `pageMetadata({ title, description, path, noIndex })` for every page (title, description, canonical, Open Graph, Twitter card, share image), and `ORGANIZATION_SCHEMA` (EducationalOrganization + LocalBusiness JSON-LD, rendered in `app/(public)/layout.tsx`).
- Title template is `%s | Global Guidelines`; the homepage uses an absolute title. Keep titles under about 60 characters and descriptions under 160.
- `app/sitemap.ts` (static pages + services, published articles and case studies, refreshed hourly), `app/robots.ts` (blocks `/dashboard`, `/api/`, `/login`, `/student/account`), `app/opengraph-image.tsx` (branded 1200x630 share picture).
- Articles get `Article` JSON-LD and use their cover image as the share picture. Student login/signup/account and coming-soon pages are `noindex`.
- `/study-abroad` and `/upload` are client pages, so their metadata lives in a sibling `layout.tsx`.
- Mobile: form fields are forced to 16px under 768px (stops iPhone zoom on tap, `app/globals.css`); footer links have 32px tap height. Audit (360/390/768px, all public pages): no horizontal overflow, no page errors.

---

## 7. Developer Guidelines & Important Commands
- **Never run `next build` concurrently while `next dev` is running** (prevents `.next` build manifest conflicts).
- **Restarting Dev Server**:
  ```bash
  cd /home/crazzy/projects/consultancy-platform
  npm run dev
  ```
- **Typecheck & Production Build**:
  ```bash
  cd /home/crazzy/projects/consultancy-platform
  npx tsc --noEmit
  npm run build
  ```
- **Deploying to Vercel Production** (Git-based):
  ```bash
  cd /home/crazzy/projects/consultancy-platform
  git push origin master          # Vercel builds and deploys production automatically
  npx vercel ls --environment production   # wait for "Ready", note the new deployment URL
  npx vercel alias set <deployment-url> global-guidelines.vercel.app
  npx vercel alias set <deployment-url> global-guidelines-consultancy.vercel.app
  ```
- **Database changes**: edit `prisma/schema.prisma`, run `npx prisma migrate dev --name <change>` locally (Docker Postgres), commit the new migration folder; the Vercel build applies it to Neon with `prisma migrate deploy`.
- **Pulling Vercel env vars**: `vercel env pull` writes `.env.local`, which overrides `.env` and would point local dev at the production Neon database. Pull to a different file instead (e.g. `vercel env pull /tmp/vercel.env`).

---

## 8. Decisions & Open Items (updated 2026-12-17, evening)
- **Decided: document storage** = Vercel Blob. Public store for site media, private store for student documents with staff-only access (section 2). Resolved the earlier "cloud vs local/database" agenda item.
- **Decided: database** = Neon Postgres in production, Docker Postgres locally.
- **Open items**:
  - Direct browser-to-Blob uploads so students can send files larger than 4 MB in one go.
  - Team member photos in the CMS include placeholder images (e.g. a brain illustration and a manga drawing); replace with real photos in Dashboard -> Team Members.
  - Only 2 articles are published.
  - Build Privacy Policy and Terms pages (currently 404).
  - SEO next steps (need the client): verify the site in Google Search Console and submit `/sitemap.xml`; create/claim the Google Business Profile for the Putalisadak office; consider a custom domain (then set `NEXT_PUBLIC_SITE_URL`).
  - `public/social/` holds scraped Facebook/Instagram data and screenshots that are publicly served; remove if not needed.
  - Team member "Manoj Jha" still says "Branch Director - Birgunj" although the Birgunj branch was removed.
  - Remaining small tap targets: inline arrow links such as "View USA Universities" and the footer bottom-bar links.
  - No login rate limiting on staff or student login.
  - `NEXTAUTH_SECRET` is set for Production only; Preview deployments have no secret, so student login fails there.
  - Admin features deferred to "coming soon": media library, intakes, celebrations, partner portal, careers, course & university matcher.
