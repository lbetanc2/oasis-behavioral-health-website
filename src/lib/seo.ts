import { counterparts, practice } from "./site";

/**
 * The address the finished site is served from. Canonical addresses, the sitemap, language
 * pairing and the business data all use it, so search engines credit the production domain
 * and not a preview or lovable.app address.
 */
export const SITE_ORIGIN = "https://example.invalid";

export function absoluteUrl(path: string) {
  return `${SITE_ORIGIN}${path}`;
}

/** Per-route head metadata: every content route passes its own path, title and description. */
export function pageHead(path: string, title: string, description: string) {
  const url = absoluteUrl(path);
  const pair = counterparts.find(([en, es]) => en === path || es === path);
  const isSpanish = pair?.[1] === path;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: practice.name },
      { property: "og:locale", content: isSpanish ? "es_US" : "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(pair
        ? [
            { rel: "alternate", hrefLang: "en", href: absoluteUrl(pair[0]) },
            { rel: "alternate", hrefLang: "es", href: absoluteUrl(pair[1]) },
            { rel: "alternate", hrefLang: "x-default", href: absoluteUrl(pair[0]) },
          ]
        : []),
    ],
  };
}

/**
 * Structured business information for search engines. Only facts the practice confirmed and
 * already shows on the site: name, address, phone, fax, email, regular hours and languages.
 */
export const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_ORIGIN}/#clinic`,
  name: practice.name,
  url: `${SITE_ORIGIN}/`,
  telephone: "Removed for demo",
  faxNumber: "Removed for demo",
  email: practice.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: practice.street,
    addressLocality: "Monroe",
    addressRegion: "NC",
    postalCode: "Removed for demo",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  availableLanguage: ["English", "Spanish"],
} as const;

/**
 * An address typed with a trailing slash ("/contact-us/") gets one permanent redirect to the
 * address without it, keeping any query. Returns null when nothing needs to change, and for
 * anything that would point away from this site ("//elsewhere.example/").
 */
export function trailingSlashRedirect(requestUrl: string): string | null {
  const { pathname, search } = new URL(requestUrl);
  if (pathname.length < 2 || !pathname.endsWith("/")) return null;
  const trimmed = pathname.replace(/\/+$/, "");
  if (trimmed === "" || !trimmed.startsWith("/") || trimmed.startsWith("//")) return null;
  if (trimmed.includes("\\")) return null;
  return `${trimmed}${search}`;
}
