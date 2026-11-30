import { pages } from "@/content/registry";
import { blogPosts } from "@/content/blog/posts";
import { blogHubs } from "@/content/blog/hubs";
import { legalPages } from "@/content/legal";
import { routing, type Locale } from "@/i18n/routing";
import { localeUrl, pageUrl, SITE_URL } from "@/lib/site";
import { getImage, images, vehicles } from "@/content/images";
import { PARTNER_PATHS, PARTNERS_UPDATED } from "@/content/partners";

/**
 * Single source for every canonical, indexable URL (both languages, with hreflang alternates).
 * Grouped so Search Console can report indexing per cluster: /sitemap.xml is a sitemap index that
 * points to one file per group and language (e.g. /sitemaps/routes-ar.xml).
 * lastmod is each page's own `updated` date from the content files, never the build or request time.
 */
export const SITEMAP_GROUPS = ["pages", "routes", "airports", "cities", "luxury", "heavy", "guides"] as const;
export type SitemapGroup = (typeof SITEMAP_GROUPS)[number];

/** `image` is the absolute URL of the page's main (hero) photo, emitted as <image:image> for Google Images. */
export type SitemapEntry = { group: SitemapGroup; locale: Locale; url: string; lastmod: string; alternates: [string, string][]; image?: string };

const latest = (dates: string[]) => dates.reduce((a, b) => (b > a ? b : a), "");

export function groupOf(path: string): SitemapGroup {
  const p = path.replace(/^\/|\/$/g, "");
  if (p.startsWith("blog")) return "guides";
  if (p.startsWith("services/recovery-heavy-transport")) return "heavy";
  if (p.startsWith("luxury-transportation")) return "luxury";
  if (/^services\/(intercity-transfers|cross-border-transfers)\/.+/.test(p)) return "routes";
  if (/^services\/airport-transfers\/.+/.test(p) || p === "services/umrah-transport/jeddah-airport-to-makkah") return "airports";
  if (/^services\/city-transport\/.+/.test(p)) return "cities";
  return "pages";
}

function alternates(urlFor: (l: Locale) => string): [string, string][] {
  return [...routing.locales.map((x) => [x, urlFor(x)] as [string, string]), ["x-default", urlFor(routing.defaultLocale)]];
}

export function sitemapEntries(): SitemapEntry[] {
  const blogUpdated = latest(blogPosts.map((b) => b.updated));
  const items: { path: string; updated: string; urlFor: (l: Locale) => string; image?: string }[] = [
    { path: "", updated: latest([...pages.map((p) => p.updated), blogUpdated]), urlFor: (l) => localeUrl(l), image: images.riyadh.src },
    ...pages.map((p) => ({ path: p.path, updated: p.updated, urlFor: (l: Locale) => pageUrl(l, p.path), image: getImage(p.path)?.src })),
    { path: "blog", updated: blogUpdated, urlFor: (l: Locale) => pageUrl(l, "blog") },
    ...blogHubs.map((h) => ({ path: `blog/${h.slug}`, updated: latest([h.updated, ...blogPosts.filter((b) => b.cluster === h.slug).map((b) => b.updated)]), urlFor: (l: Locale) => pageUrl(l, `blog/${h.slug}`), image: h.hero?.src })),
    ...blogPosts.map((b) => ({ path: `blog/${b.slug}`, updated: b.updated, urlFor: (l: Locale) => pageUrl(l, `blog/${b.slug}`), image: b.hero?.src })),
    ...legalPages.map((p) => ({ path: p.slug, updated: p.updated, urlFor: (l: Locale) => pageUrl(l, p.slug) })),
    { path: PARTNER_PATHS.heavy, updated: PARTNERS_UPDATED, urlFor: (l: Locale) => pageUrl(l, PARTNER_PATHS.heavy), image: getImage("services/recovery-heavy-transport/lowbed-transport")?.src },
    { path: PARTNER_PATHS.passenger, updated: PARTNERS_UPDATED, urlFor: (l: Locale) => pageUrl(l, PARTNER_PATHS.passenger), image: vehicles.yukon.src },
  ];
  return items.flatMap((it) =>
    routing.locales.map((l) => ({ group: groupOf(it.path), locale: l, url: it.urlFor(l), lastmod: it.updated, alternates: alternates(it.urlFor), ...(it.image ? { image: `${SITE_URL}${it.image}` } : {}) })),
  );
}

export const sitemapFileName = (g: SitemapGroup, l: Locale) => `${g}-${l}.xml`;
export const sitemapFileUrl = (g: SitemapGroup, l: Locale) => `${SITE_URL}/sitemaps/${sitemapFileName(g, l)}`;

const xmlEsc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function urlsetXml(entries: SitemapEntry[]): string {
  const body = entries.map((e) =>
    `<url>\n<loc>${xmlEsc(e.url)}</loc>\n${e.alternates.map(([h, u]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${xmlEsc(u)}" />`).join("\n")}\n<lastmod>${e.lastmod}</lastmod>${e.image ? `\n<image:image><image:loc>${xmlEsc(e.image)}</image:loc></image:image>` : ""}\n</url>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`;
}

export function sitemapIndexXml(): string {
  const all = sitemapEntries();
  const files = SITEMAP_GROUPS.flatMap((g) => routing.locales.map((l) => {
    const es = all.filter((e) => e.group === g && e.locale === l);
    return es.length ? `<sitemap>\n<loc>${sitemapFileUrl(g, l)}</loc>\n<lastmod>${latest(es.map((e) => e.lastmod))}</lastmod>\n</sitemap>` : "";
  })).filter(Boolean);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${files.join("\n")}\n</sitemapindex>\n`;
}
