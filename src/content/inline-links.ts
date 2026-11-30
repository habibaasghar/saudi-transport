/** Inline link markup used in section paragraphs and list items: `[anchor text](services/some/path)`. */
export const INLINE_LINK = /\[([^\]]+)\]\(([a-z0-9/-]+)\)/g;

/**
 * Outbound link to an official source (government portal, border authority): `[anchor text](https://...)`.
 * Only https URLs are accepted. Rendered with rel="noopener" in a new tab; used for travel-document rules we must
 * not restate ourselves (SEO-RULES.md section 3).
 */
export const OUT_LINK = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g;

/** Either kind of link, in document order (for rendering). */
export const ANY_LINK = /\[([^\]]+)\]\(([a-z0-9/-]+|https:\/\/[^)\s]+)\)/g;

/** The same text with link markup removed (for plain-text uses such as llms.txt or similarity checks). */
export const stripLinks = (s: string) => s.replace(INLINE_LINK, "$1").replace(OUT_LINK, "$1");

/** Every inline (internal) link target in a string. */
export const linkTargets = (s: string) => [...s.matchAll(INLINE_LINK)].map((m) => m[2]);
