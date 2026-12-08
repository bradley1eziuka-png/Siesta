// Centralized image map. All photos are authentic Siesta Key Junkers photos
// (from the business's Google Business Profile), optimized to WebP and served
// from /public/images. Source resolution is small (≤ 680px), so images are
// never displayed much larger than ~1.5–2× their natural size except for the
// darkened hero background.
//
// Do NOT present these as completed hoarding/demolition/landscaping projects —
// the alt text and captions below describe only what each photo actually shows.

import type { ServiceSlug } from "./service-slugs";

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

const dir = "/images";

export const photos = {
  loadedTrailerSunset: {
    src: `${dir}/loaded-utility-trailer-cabinets-furniture-sunset.webp`,
    alt: "Pickup truck and utility trailer loaded with cabinets and furniture in a residential driveway at sunset",
    width: 558,
    height: 510,
    caption: "Furniture and cabinet removal",
  },
  brandedTrailerStreet: {
    src: `${dir}/branded-hauling-trailer-palm-trees-street.webp`,
    alt: "Siesta Key Junkers black hauling trailer attached to a pickup truck on a Florida street lined with palm trees",
    width: 309,
    height: 510,
    caption: "Siesta Key Junkers hauling equipment",
  },
  brandedTrailerCloseUp: {
    src: `${dir}/branded-hauling-trailer-close-up.webp`,
    alt: "Close-up of the Siesta Key Junkers branded hauling trailer parked beside buildings in an urban Florida setting",
    width: 302,
    height: 510,
    caption: "Siesta Key Junkers hauling trailer, close-up",
  },
  salonChairsPickup: {
    src: `${dir}/pickup-truck-loaded-salon-chairs.webp`,
    alt: "Pickup truck bed loaded with salon chairs and furniture",
    width: 401,
    height: 510,
    caption: "Salon furniture removal",
  },
  dumpTrailer: {
    src: `${dir}/raised-dump-trailer-disposal-facility.webp`,
    alt: "Dump trailer raised at a material disposal facility",
    width: 381,
    height: 510,
    caption: "Dump trailer at a disposal facility",
  },
  debrisPile: {
    src: `${dir}/cardboard-drywall-debris-pile.webp`,
    alt: "Pile of cardboard, drywall, and miscellaneous debris under a covered facility",
    width: 332,
    height: 510,
    caption: "Cardboard and drywall debris at a disposal facility",
  },
  yardDebrisTrailer: {
    src: `${dir}/trailer-loaded-branches-yard-debris.webp`,
    alt: "Pickup truck and utility trailer loaded with branches, vegetation, and miscellaneous yard debris",
    width: 385,
    height: 510,
    caption: "Brush and yard debris hauling",
  },
} satisfies Record<string, Photo>;

// Hero-only asset: the higher-resolution (1448x1086) version of the sunset
// trailer photo supplied by the owner, encoded to WebP at native size (no
// upscaling). Card/gallery uses keep the original 558x510 photo above.
export const heroPhoto = {
  src: `${dir}/loaded-utility-trailer-cabinets-furniture-sunset-hero.webp`,
  alt: photos.loadedTrailerSunset.alt,
  width: 1448,
  height: 1086,
} satisfies Omit<Photo, "caption">;

export const brand = {
  logo: {
    src: `${dir}/siesta-key-junkers-logo.webp`,
    alt: "Siesta Key Junkers — junk removal, landscaping, small demolition",
    width: 720,
    height: 265,
  },
  // Relative to site root; made absolute in lib/seo.ts only when a production
  // domain is configured.
  ogImage: { path: "/og-image.jpg", width: 1200, height: 630 },
};

// Service cards use an authentic photo where one genuinely represents the
// service. Services without an authentic photo render an icon panel instead
// (see components/service-visual.tsx) — never stock or other-brand imagery.
export const servicePhotos: Partial<Record<ServiceSlug, { photo: Photo; position: string }>> = {
  "junk-removal": { photo: photos.loadedTrailerSunset, position: "object-center" },
  "house-property-cleanouts": {
    photo: photos.brandedTrailerStreet,
    position: "object-[50%_70%]",
  },
  "furniture-appliance-removal": { photo: photos.salonChairsPickup, position: "object-[50%_60%]" },
  "yard-debris-removal": { photo: photos.yardDebrisTrailer, position: "object-[50%_70%]" },
  "scrap-metal-hauling": { photo: photos.dumpTrailer, position: "object-[50%_60%]" },
};
