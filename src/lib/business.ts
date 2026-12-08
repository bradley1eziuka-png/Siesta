// Centralized business configuration.
// Change business details here once and the entire website (header, footer,
// hero, services, contact, SEO metadata, structured data, CTAs) updates.

export const business = {
  name: "Siesta Key Junkers",
  legalName: "Siesta Key Junkers LLC",
  owner: "Cameron Hamilton",
  tagline: "Reliable Junk Removal in Sarasota, FL",
  phone: "(941) 914-1729",
  phoneHref: "tel:+19419141729",
  phoneE164: "+19419141729",
  email: "hamiltoncameron347@gmail.com",
  emailHref: "mailto:hamiltoncameron347@gmail.com",
  // Service-area business based in Sarasota, FL. A street address is
  // intentionally NOT published anywhere on the site or in structured data
  // until the owner confirms it is appropriate to show customers.
  city: "Sarasota",
  region: "FL",
  regionName: "Florida",
  country: "US",
  serviceAreaSummary: "Sarasota, Siesta Key & surrounding Florida communities",
  hoursSummary: "Mon–Sat: 8:00 AM–7:00 PM · Sunday: Closed",
  hours: [
    { label: "Monday – Saturday", value: "8:00 AM – 7:00 PM" },
    { label: "Sunday", value: "Closed" },
  ],
  // Schema.org opening hours (24h clock).
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "19:00",
  },
};

// Confirmed service areas (owner onboarding). Do not add cities that are not
// on this list — Tampa in particular is NOT a confirmed service area.
export const serviceAreas = [
  "Sarasota",
  "Siesta Key",
  "Bradenton",
  "Lakewood Ranch",
  "Venice",
  "North Port",
  "Osprey",
  "Nokomis",
  "Englewood",
  "Longboat Key",
  "Palmetto",
  "Parrish",
  "Gulf Gate",
  "Sarasota Springs",
  "Fruitville",
] as const;

/**
 * ─── LAUNCH CONFIGURATION ───────────────────────────────────────────────
 * Everything below depends on information that has not been supplied yet.
 * Leave the defaults until the items are confirmed.
 */
export const launch = {
  // Production origin WITHOUT trailing slash. Canonical URLs, og:url/og:image,
  // sitemap entries and JSON-LD URLs are all built from this value. If it is
  // ever emptied, those absolute URLs are simply omitted.
  siteUrl: "https://www.siestakeyjunkers.com",

  // Site-wide search-engine indexing. Individual pages can still opt out
  // (see `indexable: false` on service-area pages in lib/service-areas.ts).
  // Set to `false` to put the whole site back to noindex (and restore the
  // Disallow-all robots.txt).
  indexable: true,

  // Estimate-form submission endpoint (Formspree form for Siesta Key Junkers).
  // If this is ever emptied the form refuses to submit and never shows success.
  estimateFormEndpoint: "https://formspree.io/f/xqpbalnk",

  // Verified public profile URLs. None supplied — do not invent any.
  socialLinks: [] as string[],
};
