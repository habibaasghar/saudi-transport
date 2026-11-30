# Transport Partner Registration System (2026-11-30)

Branch `claude/ridesaudi-partner-registration-511f37`. **LIVE since 2026-11-30**: feature commit f18684f, merged with main and pushed to `vercel-repo/main` as fce6af9 (Vercel deployed in about 80 seconds).

## 1. What already existed (audit)

- Next.js 16 + next-intl (EN/AR, `/en/...`, `/ar/...`, trailing slash), content registry in `src/content/*` rendered by `[...slug]`.
- Heavy transport cluster under `/services/recovery-heavy-transport/`: hub, satha, hydraulic satha, truck recovery, car transport between cities, lowbed, flatbed trailer, heavy equipment, excavator, wheel loader, forklift, crane, oversized load, industrial machinery relocation, plus city pages (Riyadh, Jeddah, Dammam). **No bulldozer page exists**; none was created (bulldozer is a form category only).
- Customer forms: passenger enquiry (`/api/enquiry`), heavy quote (`/api/heavy-quote`), both writing to Supabase Postgres (`inquiries`) via Drizzle, with Resend/SMTP alerts.
- CRM at `/admin` (Supabase Auth + `admin_users` allow-list): dashboard, inquiries, quotations PDF. Audit log table, DB rate limiter, counters.
- GSC exports (2026-11-24, `seo/`): no heavy-transport or partner queries yet; the site has few impressions overall (see memory notes). No Semrush/Ahrefs keyword access, so **no search volumes are claimed** anywhere.
- CLAUDE.md banned driver-job pages. The new pages are a different intent (vehicle owners/fleets); the rule now records this exception and its limits.

Nothing existing was deleted, renamed or redirected.

## 2. New URLs

| URL | Track |
|---|---|
| `/en/heavy-transport-partner-registration/` · `/ar/heavy-transport-partner-registration/` | Lowbed, flatbed, equipment carrier, machinery, car carrier, recovery (priority page) |
| `/en/transport-partner-registration/` · `/ar/transport-partner-registration/` | GMC/premium SUV, Staria/Hiace, sedans, fleets |
| `/admin/partners/`, `/admin/partners/{id}/` | CRM (noindex, auth) |
| `POST /api/partner-application`, `POST /api/partner-application/upload` | public API |
| `GET /api/admin/partners/documents/{id}`, `GET /api/admin/partners/export` | admin-only API |

Top-level slugs follow the existing `/contact/`, `/privacy-policy/` convention for non-service pages.

## 3. Keyword intent map (seed terms, no volumes claimed)

| Page | English targets | Arabic targets |
|---|---|---|
| Heavy | lowbed owner partnership Saudi Arabia, register lowbed truck, heavy equipment transport subcontractor, flatbed truck owners Saudi, machinery transport contractors, recovery truck partner | تسجيل لوبد للعمل مع شركة، شراكة نقل ثقيل، مقاول باطن نقل معدات، ملاك لوبدات وسطحات، تريلا سطحة للتعاقد، ونش سحب شريك |
| Passenger | transport partner registration Saudi Arabia, vehicle owner partnership, GMC Yukon owner, private transfer operator registration, transport company partnership | تسجيل شركاء النقل، ملاك السيارات والأساطيل، شراكة شركة نقل، مالك جمس يوكن، ستاريا |

Excluded on purpose: "driver job", "salary", "guaranteed jobs", "مطلوب سائق". Customer heavy pages keep the customer keywords (lowbed transport, نقل معدات); the partner pages use owner/partner/register/subcontract modifiers, so they do not compete. Research note: Saudi road freight requires a licensed establishment, public-transport registration and a TGA operating card for many carriers, so the form asks for registration type and operating card (self-declared, verified by staff) without making legal claims.

## 4. Form (7 steps, `src/components/PartnerForm.tsx`)

1. Applicant: partner type (5), name, company (required for company types), CR (optional), WhatsApp (normalised to E.164, Saudi landlines refused), alt phone, email, city, language, TGA operating card.
2. Categories: 12 heavy + 10 passenger, multi-select; each becomes a vehicle entry. "Add another of this type" for multiple units/models (max 10 entries, quantity up to 500 each).
3. Vehicle details, conditional: all get make, model, year, quantity, condition, ownership, registration type/expiry, plate (restricted). Trailers (lowbed/flatbed/equipment/excavator/bulldozer/loader/crane/machinery): payload t (required), deck L/W, axles, hydraulic (where relevant), loading equipment, attachments. Car carrier: cars per load. Recovery: satha/sliding/wheel-lift/heavy wrecker. Passenger: seats.
4. Coverage: 13 cities or nationwide, other places, routes, intercity, one-way/return, availability, urgent jobs.
5. Commercial (private): rate model, SAR/km, minimum, city-to-city, return, loading, waiting, VAT, invoice, lowest quote, conditions.
6. Photos and documents: at least one photo required; JPG/PNG/WebP/PDF, max 15 files, 4 MB each; photos resized to 1920 px JPEG in the browser (strips EXIF/GPS); each file tagged by type and vehicle.
7. Five declarations (owner/authorised, accurate, verification, privacy, contact), summary, "Submit Partner Application".

Success: PA-YYMM-NNNN reference, honest confirmation, upload progress, WhatsApp fallback for failed uploads. Repeat number → existing reference, no second record.

## 5. Database (migration `drizzle/0002_partners.sql`, additive only)

`transport_partners`, `partner_vehicles`, `partner_operating_areas`, `partner_pricing`, `partner_documents`, `partner_file_blobs` (DB storage fallback), `partner_activities`, enum `partner_status`. RLS on, no policies (server role only), like every CRM table. Unique reference, unique idempotency key, unique upload token hash, `(partner_id, sha256)` document dedupe, indexes on WhatsApp, status/date, category, city. Existing `audit_logs` and `counters` are reused.

## 6. Admin (`/admin/partners`)

List with tabs per status (counts), search (name, company, phone digits, PA- reference, email), filters (vehicle category, operating city incl. nationwide, partner type, track), "Compare rates" view sorted by SAR/km, CSV export of any status (admin role, audit-logged, CSV-injection safe, never exports plate/CR/documents). Detail: applicant, each vehicle, coverage, commercial terms, photo grid + documents (private route, accept/reject per file), three verification ticks, status with reason, private notes, WhatsApp button (logged), history incl. repeat submissions and other applications from the same number, owner-only permanent delete for test records. Dashboard shows partner counts and newest applications.

## 7. Security and verification

- Statuses: New, Pending review, Documents required, Under verification, Approved, Rejected, Suspended. Separate checkpoints: contact verified, documents reviewed, vehicle verified. **Approval is refused until all three are ticked**; unticking one moves an approved partner back to verification. Nothing is verified by submitting or uploading.
- Spam/abuse: honeypot, 20 s minimum fill time, origin check, JSON-only, body size cap, in-memory + DB rate limits (per IP 6/h, per WhatsApp 4/day, uploads per application), idempotency key, duplicate-number merge (90 days).
- Uploads: one-time 6 h token (only its hash stored), content sniffing (JPEG/PNG/WebP/PDF only; HTML/SVG/executables refused), 4 MB cap, 15 files, random storage keys, private bucket or DB, admin-only route with `no-store`, `nosniff`, sandbox CSP; opening a file is audit-logged.
- Server actions each re-check the admin session; export needs admin role; delete needs owner role and typed confirmation.
- Not built (blockers): OTP and CAPTCHA (no SMS/WhatsApp API or Turnstile keys). Contact verification is a manual staff step.

## 8. SEO

Unique titles/descriptions (tested lengths), one H1, H2 sections, breadcrumbs, self-canonical, hreflang en/ar/x-default, index/follow, sitemap (pages group, both languages, hero image), llms.txt section, WebPage + BreadcrumbList + FAQPage schema mirroring visible FAQs. No JobPosting, no Service/Offer, no reviews or counts. Internal links: footer (all pages), a small CTA after the customer quote form on heavy service pages (wording per service) and fleet/vehicle pages; partner pages link to 10 (heavy) / 7 (passenger) real service pages and to each other. Images reuse existing WebP heavy/fleet photos with descriptive alts.

## 9. Analytics (no personal data)

Client: `partner_page_view`, `partner_cta_click`, `partner_form_start`, `partner_form_step_complete` (step), `partner_category_select` (category), `partner_document_upload` (doc type, after server OK), `partner_form_submit` + `{lowbed|flatbed|heavy_machinery|recovery|gmc|van|sedan}_partner_submission` (only after the server committed; not on duplicates), `partner_form_duplicate`, `partner_form_error` (status code), `partner_whatsapp_click` / `partner_phone_click` (partner pages only, so they never count as customer leads). Server: `partner_application_approved` via GA4 Measurement Protocol when `GA4_API_SECRET` is set. `?rs_test=1` disables all events. In GA4/GTM: mark `partner_form_submit` as a key event separately from `generate_lead`.

## 10. Testing

- `tests/partner.test.ts`: 28/28 pass (phone normalisation incl. Arabic digits, conditional validation per category, sanitising, file sniffing refuses HTML/SVG/EXE, every internal link resolves, title/description lengths, sitemap + hreflang, CTA placement, analytics buckets).
- **Migration 0002 applied to Supabase on 2026-11-30** with `drizzle-kit migrate` (recorded as migration 3). Checked: 7 tables, 19 indexes, 23 constraints, RLS on every table, 0 policies.
- Full suite against the live database: **129/129 pass** (16 files), including `tests/partners-db.test.ts` (persistence, idempotency, duplicate number, uploads, search/filters, approval refused until all three checks, un-tick sends back to verification, delete).
- End-to-end through the production build + real API: TEST application PA-2611-0005 (fleet owner, 2 lowbeds + recovery truck, 3 cities, per-km rates) stored correctly; a 4.87 MB 3000×2000 photo was resized in the browser to 1.2 MB 1920×1280 with no EXIF and linked to the lowbed; PDF stored; same number again returned the same reference with `duplicate: true`; the alert email was accepted by SMTP (arrival in the inbox to be confirmed by the owner). API checks: foreign origin 403, honeypot 400, too-fast 400, invalid 422 with field codes, forged upload token 401, admin export/document routes 401 and `/admin/partners` redirects to login when signed out.
- All test data deleted afterwards (partner tables empty, test rate-limit rows removed). (PA-2611-0006 was used by a later automated test run, which also cleaned up after itself.)
- `tsc` clean, `eslint` 0 errors, `next build` OK (both pages prerendered in EN and AR).
- Browser (production build, 1024 px and 375 px, EN + AR): 200, one H1, self-canonical, hreflang en/ar/x-default, index/follow, WebPage/BreadcrumbList/FAQPage, RTL, no horizontal scroll; step validation blocks empty steps and a missing conditional field; correct conditional fields for lowbed / recovery / car carrier; photo required on step 6; wrong file types refused; declarations required; submit without a database returns 503 and the form shows the WhatsApp fallback (no fake success). CTA appears on heavy service and fleet pages, not on route pages; footer links on every page.
- Merge check before pushing: main had moved twice (cross-border work, conversion fixes). One conflict in `FloatingWhatsApp.tsx` was resolved by keeping both selectors (`data-wa-route` from main and `data-partner-wa`). After the merge: `tsc` clean, `eslint` 0 errors, build OK; 138/139 tests passed, and the one CRM test that timed out (slow local database link) passed on rerun (7/7).

### Live checks (www.ridesaudi.com, 2026-11-30, after fce6af9)

- All four URLs return 200 with a self-canonical, `index, follow`, hreflang en/ar/x-default and one H1. They are in `/sitemaps/pages-en.xml`, `/sitemaps/pages-ar.xml` and `/llms.txt`.
- The lowbed service page shows the partner CTA; the intercity route page (Riyadh to Dammam) does not.
- Live API: a bad payload returns 422 with field codes, and the admin export returns 401 when signed out.
- Live TEST application **PA-2611-0007** was saved in 2.4 s and its photo uploaded in 0.9 s. An SVG sent as `image/jpeg` was refused with 415. The record and its file were then deleted, so the partner tables are empty.
- References PA-2611-0001 to 0007 were all tests, so **the first real application will be PA-2611-0008**.
- `/admin/login` loads but shows the "Supabase settings missing" notice, and `/admin/partners` redirects to it, so the admin cannot be used live yet (blocker 3).
- Not tested: signed-in `/admin/partners` screens (needs an owner login), Supabase Storage mode (no service key locally; the database fallback was used), applicant acknowledgement email (no applicant email used), GA4 receipt.

## 11. Remaining blockers

1. ~~Apply the migration~~ Done 2026-11-30.
2. Supabase Storage: create a **private** bucket `partner-documents` and set `SUPABASE_SERVICE_ROLE_KEY` (+ `SUPABASE_URL`) in Vercel. Without it files are stored in Postgres (works, but uses database space).
3. `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` still missing in Vercel (pre-existing). Live `/admin/login` shows a config notice, so nobody can sign in to review applications until these are added and the site is redeployed. **This is the most urgent item**: applications are being saved, but they can only be read in the database until then.
4. OTP / CAPTCHA need a provider (WhatsApp Business API or SMS; Cloudflare Turnstile keys).
5. `GA4_API_SECRET` for the server-side approval event; mark partner events as key events in GA4.
6. Owner to confirm that the TEST alert emails for PA-2611-0005 and PA-2611-0007 arrived (accepted by the mail server; inbox not visible to Claude).
7. Mark `partner_form_submit` as a GA4 key event, separate from `generate_lead`.
8. Owner to confirm: commission model wording, whether to show the CR/VAT of RideSaudi on these pages (not shown now), and real partner-network photos if available.

## 12. Deployment

Done on 2026-11-30:

1. Migration 0002 applied to Supabase.
2. Code merged and pushed to `vercel-repo/main` (fce6af9), deployed by Vercel.
3. Live TEST application submitted, checked and deleted (PA-2611-0007).

Still to do:

1. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel and redeploy, then sign in and open `/admin/partners`.
2. Optional: create the private `partner-documents` bucket and set `SUPABASE_SERVICE_ROLE_KEY` (+ `SUPABASE_URL`).
3. Request indexing for the four URLs in Search Console and add them to the IndexNow submission.
