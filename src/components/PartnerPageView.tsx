import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { whatsappHref } from "@/config/contact";
import { getImage, vehicles } from "@/content/images";
import { PARTNER_PATHS, partnerPages, PARTNERS_UPDATED } from "@/content/partners";
import { localeUrl, pageUrl, SITE_URL } from "@/lib/site";
import { organizationSchema } from "@/lib/schema";
import { ogImage } from "@/lib/og";
import type { Track } from "@/lib/partner";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { JsonLd } from "./JsonLd";
import { SectionHead } from "./SectionHead";
import { PartnerForm } from "./PartnerForm";
import { PartnerCtaButtons, PartnerTracker } from "./PartnerTracker";

const heroFor = (track: Track) => (track === "heavy" ? getImage("services/recovery-heavy-transport/lowbed-transport") : vehicles.yukon);

/** Indexable, self-canonical, reciprocal hreflang + x-default (SEO-RULES.md 7A). */
export function partnerMetadata(track: Track, locale: Locale): Metadata {
  const c = partnerPages[track][locale];
  const path = PARTNER_PATHS[track];
  const url = pageUrl(locale, path);
  const og = ogImage(heroFor(track), locale);
  return {
    title: { absolute: `${c.title} | RideSaudi` },
    description: c.description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(routing.locales.map((x) => [x, pageUrl(x, path)])), "x-default": pageUrl(routing.defaultLocale, path) },
    },
    openGraph: { type: "website", siteName: "RideSaudi", url, title: c.title, description: c.description, locale: locale === "ar" ? "ar_SA" : "en_US", alternateLocale: locale === "ar" ? ["en_US"] : ["ar_SA"], images: [og] },
    twitter: { card: "summary_large_image", title: c.title, description: c.description, images: [og.url] },
    robots: { index: true, follow: true },
  };
}

/**
 * Structured data: WebPage + BreadcrumbList + FAQPage (mirrors the visible FAQ). Deliberately NO JobPosting
 * (this is not employment) and no Service/Offer (the page sells nothing to customers).
 */
function schema(track: Track, locale: Locale, home: string) {
  const c = partnerPages[track][locale];
  const url = pageUrl(locale, PARTNER_PATHS[track]);
  const img = heroFor(track);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "RideSaudi", publisher: { "@id": `${SITE_URL}/#organization` }, inLanguage: ["en", "ar"] },
      {
        "@type": "WebPage", "@id": `${url}#webpage`, url, name: c.title, description: c.description, inLanguage: locale, dateModified: PARTNERS_UPDATED,
        isPartOf: { "@id": `${SITE_URL}/#website` }, breadcrumb: { "@id": `${url}#breadcrumb` }, about: { "@id": `${SITE_URL}/#organization` },
        ...(img ? { primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${img.src}`, width: img.width, height: img.height, caption: img.alt[locale] } } : {}),
      },
      {
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: home, item: localeUrl(locale) },
          { "@type": "ListItem", position: 2, name: c.nav, item: url },
        ],
      },
      { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: locale, mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
}

export async function PartnerPageView({ track, locale }: { track: Track; locale: Locale }) {
  const c = partnerPages[track][locale];
  const t = await getTranslations({ locale, namespace: "svc" });
  const path = PARTNER_PATHS[track];
  const other: Track = track === "heavy" ? "passenger" : "heavy";
  const hero = heroFor(track);
  const wa = whatsappHref(c.waMessage);

  return (
    <>
      <JsonLd data={schema(track, locale, t("home"))} />
      <PartnerTracker track={track} />
      <Header locale={locale} quoteHref="#apply" switchHref={`/${path}`} />
      <main id="main" className={`svc svc--${track === "heavy" ? "industrial" : "default"} partner`}>
        <section className={`svc-hero${hero ? " svc-hero--img" : ""}`} aria-labelledby="p-h1">
          {hero && (
            <Image className="svc-hero__bg" src={hero.src} alt={c.heroAlt} fill priority fetchPriority="high" sizes="100vw"
              style={{ objectFit: "cover", objectPosition: hero.focus ?? "50% 50%" }} />
          )}
          <div className="wrap svc-hero__grid partner-hero">
            <div className="svc-hero__copy">
              <nav aria-label={t("breadcrumb")} className="crumbs">
                <ol>
                  <li><Link href="/">{t("home")}</Link></li>
                  <li><span aria-current="page">{c.nav}</span></li>
                </ol>
              </nav>
              <p className="eyebrow eyebrow--light">{c.eyebrow}</p>
              <h1 id="p-h1">{c.h1}</h1>
              <p className="svc-hero__sub">{c.intro}</p>
              <PartnerCtaButtons primary={c.ctaPrimary} secondary={c.ctaSecondary} />
              <ul className="partner-facts">{c.facts.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="section section--white svc-answer" aria-labelledby="p-answer">
          <div className="wrap">
            <div className="answer">
              <h2 id="p-answer" className="answer__label">{c.answerLabel}</h2>
              <p>{c.answer}</p>
            </div>
          </div>
        </section>

        <section className="section section--sand" aria-labelledby="p-who">
          <div className="wrap">
            <SectionHead id="p-who" eyebrow={c.eyebrow} title={c.whoH} intro={c.whoIntro} />
            <ul className="cards partner-cards">
              {c.who.map((w) => {
                const img = w.image ? getImage(w.image) : undefined;
                return (
                  <li key={w.h} className="card">
                    {img && <Image src={img.src} alt={img.alt[locale]} width={img.width} height={img.height} sizes="(min-width: 1000px) 380px, (min-width: 700px) 50vw, 100vw" className="partner-card__img" style={{ objectPosition: img.focus ?? "50% 50%" }} />}
                    <h3>{w.h}</h3>
                    <p>{w.p}</p>
                    {w.href && <Link className="card__link" href={w.href}>{w.href.includes("partner-registration") ? partnerPages[other][locale].nav : locale === "ar" ? "الخدمة التي يطلبها العملاء" : "The service customers book"} <span className="arrow" aria-hidden>→</span></Link>}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="section section--night" aria-labelledby="p-model">
          <div className="wrap">
            <SectionHead id="p-model" eyebrow={c.eyebrow} title={c.modelH} />
            <ol className="steps partner-steps">
              {c.model.map((m) => <li key={m.h}><h3>{m.h}</h3><p>{m.p}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="section section--white prose-section" aria-labelledby="p-need">
          <div className="wrap prose">
            <h2 id="p-need">{c.needH}</h2>
            <div className="prose__body">
              <ul className="ticks">{c.need.map((n) => <li key={n}>{n}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="section section--sand" aria-labelledby="p-steps">
          <div className="wrap">
            <SectionHead id="p-steps" eyebrow={c.eyebrow} title={c.stepsH} />
            <ol className="partner-numbered">{c.steps.map((s) => <li key={s.h}><h3>{s.h}</h3><p>{s.p}</p></li>)}</ol>
          </div>
        </section>

        <section className="section section--white" aria-labelledby="p-verify">
          <div className="wrap partner-two">
            <div>
              <h2 id="p-verify" className="table-title">{c.verifyH}</h2>
              <p className="lede">{c.verifyIntro}</p>
              <ol className="partner-verify">{c.verify.map((v) => <li key={v.h}><b>{v.h}</b> {v.p}</li>)}</ol>
            </div>
            <div className="partner-promise" aria-labelledby="p-promise">
              <h2 id="p-promise" className="table-title">{c.promiseH}</h2>
              <ul>{c.promise.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="section section--sand" aria-labelledby="p-apply-h" id="apply">
          <div className="wrap partner-apply">
            <div className="partner-apply__intro">
              <h2 id="p-apply-h">{c.formH}</h2>
              <p className="lede">{c.formIntro}</p>
              <p className="partner-apply__wa"><a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--dark btn--sm" data-partner-wa>WhatsApp</a></p>
            </div>
            <PartnerForm trackKey={track} locale={locale} waHref={wa} privacyHref={`/${locale}/privacy-policy/`} />
          </div>
        </section>

        <section className="section section--white" aria-labelledby="p-faq">
          <div className="wrap faq">
            <SectionHead id="p-faq" eyebrow={c.eyebrow} title={c.faqH} />
            <div className="faq__list">
              {c.faqs.map((f) => (
                <details key={f.q} name="faq">
                  <summary><h3>{f.q}</h3></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--sand" aria-labelledby="p-services">
          <div className="wrap">
            <SectionHead id="p-services" eyebrow={c.eyebrow} title={c.servicesH} intro={c.servicesIntro} />
            <ul className="partner-links">{c.services.map((s) => <li key={s.href}><Link href={s.href}>{s.label}</Link></li>)}</ul>
            <p className="partner-other">{c.otherPage.text} <Link href={`/${PARTNER_PATHS[other]}`}>{c.otherPage.label}</Link></p>
          </div>
        </section>
        <p className="wrap svc-reviewed">{t("reviewed")}: <time dateTime={PARTNERS_UPDATED}>{PARTNERS_UPDATED}</time></p>
      </main>
      <Footer locale={locale} switchHref={`/${path}`} />
    </>
  );
}
