# Homepage redirect chain: investigation and recommendation

Measured 2026-12-10 with `curl` (from a network in India; times are indicative).

| Start URL | Hop | Status | Location | Who does it | Time |
|---|---|---|---|---|---|
| http://ridesaudi.com/ | 1 | 308 | https://ridesaudi.com/ | Vercel edge (HTTP to HTTPS) | 0.35 s |
| https://ridesaudi.com/ | 2 | 308 | https://www.ridesaudi.com/ | Vercel Domains setting (apex to www) | 0.74 s |
| http://www.ridesaudi.com/ | 1 | 308 | https://www.ridesaudi.com/ | Vercel edge (HTTP to HTTPS) | 0.37 s |
| https://www.ridesaudi.com/ | next | 308 | /en/ | App: `redirects()` in `next.config.ts` (`/` to `/en/`, permanent) | 0.81 s |
| https://www.ridesaudi.com/en | next | 308 | /en/ | App: trailing-slash rule (`trailingSlash: true`) | 0.78 s |
| https://www.ridesaudi.com/en/ | final | 200 | | | 1.9 s page load |

Worst case (`http://ridesaudi.com/`): 3 redirects, then the page. Final URL in every case: **https://www.ridesaudi.com/en/**, status 200, canonical `https://www.ridesaudi.com/en/`, hreflang en/ar/x-default consistent.

## Is it an SEO problem?
- No ranking penalty: 308 is permanent, passes signals, and Google follows chains of up to 10 hops. Every variant resolves to one canonical URL.
- It is a speed cost for visitors who type the bare domain or follow old links. Search Console shows the bare-domain homepage with 14 clicks of the site's 49 in 3 months, so some real visitors do take the longest path.
- Priority: **P2**, not P0 (the roadmap listed it as P0; corrected here because the evidence shows no indexing or ranking harm).

## Recommended configuration
1. **Vercel, Project, Settings, Domains.** Keep `www.ridesaudi.com` as the primary (production) domain. Keep `ridesaudi.com` set to "Redirect to www.ridesaudi.com" with status **308**. This is the current state and it is correct. Do not add a second redirect rule on top.
2. Leave the HTTP to HTTPS hop alone. Vercel does it automatically and it cannot be removed.
3. **Do not change `/` to `/en/` from a redirect to a rewrite yet.** Reasons:
   - The root URL would then return 200 with the English page, so `/` and `/en/` would be two URLs with the same content. The canonical tag would handle it, but it is a duplicate-content risk for a gain of about 0.8 s on one path.
   - GSC currently reports the homepage under four URL variants. Changing the root behaviour would reshuffle that reporting during a period when only 49 clicks of data exist.
   - If the owner wants it later, test it on a preview deployment first and compare the canonical, the sitemap and the Search Console URL Inspection result.
4. Optional one-hop saving for bare-domain visitors (not recommended now, needs a dashboard change plus code): attach the apex in Vercel without the domain redirect, and add a host-based redirect in `next.config.ts` from `ridesaudi.com` straight to `https://www.ridesaudi.com/en/` for the root and to `https://www.ridesaudi.com/:path*` otherwise. Saves one hop for `/` only. Risk: a loop if both rules are active. Rollback: re-enable the Vercel domain redirect and remove the rule.

## Expected result after any change
`curl -sIL http://ridesaudi.com/` must end at `https://www.ridesaudi.com/en/` with `200`, and the final page must keep `<link rel="canonical" href="https://www.ridesaudi.com/en/">`. Re-run the table above; the hop count is the only thing that should change.

## Verified now
- All six start URLs end at https://www.ridesaudi.com/en/ with 200.
- Canonical and hreflang on the final page are consistent.
- No redirect loops.
