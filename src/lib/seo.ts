import { business, launch, serviceAreas } from "./business";
import { brand } from "./images";
import { services } from "./services";

export const HOME_TITLE = "Junk Removal Sarasota, FL | Siesta Key Junkers";

export const SITE_DESCRIPTION =
  "Local junk removal, furniture hauling, property cleanouts and light demolition in Sarasota, FL. Call Siesta Key Junkers for a free estimate.";

/** Absolute URL for a path, or undefined while no production domain is set. */
export function absoluteUrl(path: string) {
  return launch.siteUrl ? `${launch.siteUrl}${path}` : undefined;
}

interface SeoInput {
  title: string;
  description: string;
  /** Route path, e.g. "/about". Used for canonical / og:url. */
  path: string;
  /**
   * Set to false to keep a page out of search results. The page then emits
   * `noindex, follow`, no canonical, and is left out of the XML sitemap.
   */
  indexable?: boolean;
}

/** Per-page head tags. Canonical/og:url/og:image are emitted only when
 *  `launch.siteUrl` is configured and the page is indexable. */
export function seo({ title, description, path, indexable = true }: SeoInput) {
  const url = absoluteUrl(path === "/" ? "/" : path);
  const image = absoluteUrl(brand.ogImage.path);
  const canonical = indexable && launch.indexable ? url : undefined;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      // The site-wide noindex (root route) applies while `launch.indexable` is
      // false; this adds a page-level noindex for pages that opt out.
      ...(launch.indexable && !indexable ? [{ name: "robots", content: "noindex, follow" }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(url ? [{ property: "og:url", content: url }] : []),
      ...(image
        ? [
            { property: "og:image", content: image },
            { property: "og:image:width", content: String(brand.ogImage.width) },
            { property: "og:image:height", content: String(brand.ogImage.height) },
            { property: "og:image:alt", content: brand.logo.alt },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
    links: canonical ? [{ rel: "canonical", href: canonical }] : [],
  };
}

const businessId = () => (launch.siteUrl ? `${launch.siteUrl}/#business` : undefined);

export function localBusinessJsonLd() {
  const logo = absoluteUrl(brand.logo.src);
  const image = absoluteUrl(brand.ogImage.path);
  const id = businessId();
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    ...(id ? { "@id": id } : {}),
    name: business.name,
    legalName: business.legalName,
    description:
      "Locally owned and operated junk removal, property cleanout, garage cleanout, hoarding cleanout, and light demolition service in Sarasota, FL, with landscaping services available.",
    telephone: business.phoneE164,
    email: business.email,
    ...(launch.siteUrl ? { url: `${launch.siteUrl}/` } : {}),
    ...(logo ? { logo } : {}),
    ...(image ? { image } : {}),
    // Service-area business: city/region only. No street address is published.
    address: {
      "@type": "PostalAddress",
      addressLocality: business.city,
      addressRegion: business.region,
      addressCountry: business.country,
    },
    areaServed: serviceAreas.map((name) => ({
      "@type": "City",
      name: `${name}, ${business.region}`,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: business.openingHours.days,
        opens: business.openingHours.opens,
        closes: business.openingHours.closes,
      },
    ],
    founder: { "@type": "Person", name: business.owner },
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.short },
    })),
    ...(launch.socialLinks.length ? { sameAs: launch.socialLinks } : {}),
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: business.name,
    ...(launch.siteUrl ? { url: `${launch.siteUrl}/` } : {}),
    ...(businessId() ? { publisher: { "@id": businessId() } } : {}),
  };
}

/** Service page structured data. Provider links back to the LocalBusiness node. */
export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  /** Limit areaServed to specific communities (defaults to every listed area). */
  areas?: string[];
}) {
  const id = businessId();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.name,
    description: input.description,
    ...(absoluteUrl(input.path) ? { url: absoluteUrl(input.path) } : {}),
    provider: id
      ? { "@type": "LocalBusiness", "@id": id, name: business.name }
      : { "@type": "LocalBusiness", name: business.name, telephone: business.phoneE164 },
    areaServed: (input.areas ?? [...serviceAreas]).map((name) => ({
      "@type": "City",
      name: `${name}, ${business.region}`,
    })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      ...(absoluteUrl(t.path) ? { item: absoluteUrl(t.path) } : {}),
    })),
  };
}

export function jsonLdScript(data: unknown) {
  // Escape "<" so the JSON can never terminate its <script> tag.
  return {
    type: "application/ld+json",
    children: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}
