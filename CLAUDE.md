# RideSaudi

Before creating or editing ANY page, content, metadata, sitemap or schema, read and follow [SEO-RULES.md](SEO-RULES.md).

Key non-negotiables (details in SEO-RULES.md):
- No thin or duplicate content; no template/find-replace pages.
- Every page ships in English AND Arabic (own URL, hreflang, native-quality Arabic SEO, RTL).
- No invented facts (fleet, prices, capacities, reviews, availability).
- AIO/GEO/LLM: answer-first content, consistent entities, accurate schema, updated sitemap and `/llms.txt`.
- **Every page must be indexable** (200 at its final URL, index/follow, self-canonical, one consistent hreflang set, in the sitemap, 3+ contextual internal links) and highly optimised, unique content. See SEO-RULES.md section 7A.

## Deploy / push rule
- Every deploy or push goes to the **saudi-transport** repo: remote `vercel-repo` (https://github.com/habibaasghar/saudi-transport.git). Vercel builds ridesaudi.com from its `main` branch.
- Do not push to `origin` (saudi-ride-) for deploys.
- Production = `vercel-repo/main`. Use a non-main branch on `vercel-repo` for previews.
- Only deploy when the user explicitly asks.

## No driver job pages
- No driver job, driver recruitment, "become a driver", or driver inquiry pages will be built. No job-seeker content, forms, nav links, sitemap entries or database tables for driver applications.
- Customer-facing "private car with driver" pages are fine; job-seeker intent (e.g. "مطلوب سائق خاص") is excluded.
- Exception approved by the owner on 2026-11-30: the two **transport partner registration** pages (`/{en,ar}/heavy-transport-partner-registration/`, `/{en,ar}/transport-partner-registration/`) for vehicle owners, operators and fleets (B2B subcontractors). Every application must declare at least one vehicle the applicant owns or is authorised to operate. Never promise jobs, salary or income, never use JobPosting schema, and do not target "driver job" keywords. Details: docs/partners/PARTNER_SYSTEM_REPORT.md.
