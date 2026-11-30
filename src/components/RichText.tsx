import { Link } from "@/i18n/navigation";
import { ANY_LINK } from "@/content/inline-links";

/**
 * Renders a content string with inline links written as `[anchor text](services/...)`.
 * Targets are registry paths without locale or slashes; the locale-aware Link adds `/en/` or `/ar/`,
 * so an Arabic page always links to the Arabic URL. Targets are checked at build time by validateRegistry().
 * `[anchor text](https://...)` is an outbound link to an official source and opens in a new tab.
 */
export function RichText({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(ANY_LINK)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(
      m[2].startsWith("https://") ? (
        <a key={i} href={m[2]} target="_blank" rel="noopener">
          {m[1]}
        </a>
      ) : (
        <Link key={i} href={`/${m[2]}`}>
          {m[1]}
        </Link>
      ),
    );
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
