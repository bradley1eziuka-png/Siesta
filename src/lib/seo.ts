import { business, launch, serviceAreas } from "./business";
import { brand } from "./images";
import { services } from "./services";

export const HOME_TITLE = "Junk Removal & Cleanouts in Sarasota, FL | Siesta Key Junkers";

export const SITE_DESCRIPTION =
  "Professional junk removal, property cleanouts, garage cleanouts, and light demolition in Sarasota, FL. Get a free estimate from Siesta Key Junkers.";

/** Absolute URL for a path, or undefined while no production domain is set. */
export function absoluteUrl(path: string) {
  return launch.siteUrl ? `${launch.siteUrl}${path}` : undefined;
}

interface SeoInput {
  title: string;
  description: string;
  /** Route path, e.g. "/about". Used for canonical / og:url once a domain exists. */
  path: string;
}

/** Per-page head tags. Canonical/og:url/og:image are emitted only when
 *  `launch.siteUrl` is configured (never with an invented domain). */
export function seo({ title, description, path }: SeoInput) {
  const url = absoluteUrl(path === "/" ? "/" : path);
  const image = absoluteUrl(brand.ogImage.path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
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
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}

export function localBusinessJsonLd() {
  const logo = absoluteUrl(brand.logo.src);
  const image = absoluteUrl(brand.ogImage.path);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    legalName: business.legalName,
    description:
      "Locally owned and operated junk removal, property cleanout, garage cleanout, hoarding cleanout, and light demolition service in Sarasota, FL, with landscaping services available.",
    telephone: business.phoneE164,
    email: business.email,
    ...(launch.siteUrl ? { url: launch.siteUrl } : {}),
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

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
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
