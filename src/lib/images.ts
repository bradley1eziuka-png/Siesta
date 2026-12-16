// Centralized image map. All photos are authentic Siesta Key Junkers photos
// (from the business's Google Business Profile), served as WebP from
// /public/images with 480w/800w variants for srcset. License plates and
// third-party branding were removed (blurred/cropped) before publishing.
// Alt text and captions describe only what is visible; none claims a project
// location.
//
// Do NOT present these as completed hoarding/demolition/landscaping projects —
// the alt text and captions below describe only what each photo actually shows.

import type { ServiceSlug } from "./service-slugs";

export interface Photo {
  src: string;
  /** Responsive candidates (`url Ww, ...`); pair with a `sizes` attribute. */
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

const dir = "/images";

/** Builds a Photo whose responsive variants are `<name>-480.webp` / `<name>-800.webp`. */
function photo(
  name: string,
  width: number,
  height: number,
  alt: string,
  caption: string,
  variants: number[] = [480, 800],
): Photo {
  const srcSet = [
    ...variants.map((w) => `${dir}/${name}-${w}.webp ${w}w`),
    `${dir}/${name}.webp ${width}w`,
  ].join(", ");
  return { src: `${dir}/${name}.webp`, srcSet, alt, width, height, caption };
}

export const photos = {
  loadedTrailerSunset: photo(
    "trailer-loaded-cabinets-furniture-sunset",
    1448,
    1086,
    "Pickup truck and utility trailer loaded with cabinets and furniture in a residential driveway at sunset",
    "Furniture and cabinet removal",
  ),
  appliancesTrailer: photo(
    "appliances-loaded-on-trailer-apartment-garage",
    1034,
    1425,
    "Utility trailer loaded with washers and dryers outside an apartment building garage",
    "Appliance removal",
  ),
  salonChairsPickup: photo(
    "pickup-bed-loaded-salon-chairs",
    1170,
    1488,
    "Cream salon chairs with chrome bases loaded in the bed of a pickup truck behind a commercial building",
    "Salon furniture removal",
  ),
  salonChairsInterior: photo(
    "salon-chairs-commercial-space",
    1170,
    824,
    "Row of cream salon chairs lined up along the wall of a tiled commercial space",
    "Commercial furniture removal",
  ),
  palmDebrisTrailer: photo(
    "palm-debris-trailer-coastal-street",
    1170,
    759,
    "Pickup truck and trailer piled with palm fronds and yard debris beside a mini excavator on a coastal street",
    "Palm and yard debris hauling",
  ),
  mixedYardWaste: photo(
    "mixed-yard-waste-junk-trailer-parking-lot",
    1031,
    1546,
    "Pickup truck pulling a mesh trailer filled with palm fronds, yard tools and household junk in a parking lot",
    "Mixed junk and yard waste load",
  ),
  metalPanelsTrailer: photo(
    "trailer-loaded-metal-panels-debris",
    946,
    766,
    "Trailer hauling damaged metal panels and building debris beside a shed",
    "Metal and building debris hauling",
  ),
  // Illustrative (AI-generated) images: shown only as service visuals, labeled
  // "Illustrative image", and never used in the project gallery.
  garageIllustration: photo(
    "garage-cleanout-illustration",
    1536,
    1024,
    "Illustrative image of a cluttered two-car garage with a recliner, boxes, a mattress and furniture waiting to be cleared out",
    "Garage cleanout (illustrative image)",
  ),
  hoardingIllustration: photo(
    "hoarding-cleanout-illustration",
    1536,
    1024,
    "Illustrative image of a living room filled with boxes, furniture and belongings that need to be sorted and cleared",
    "Hoarding and heavy-clutter cleanout (illustrative image)",
  ),
  landscapingIllustration: photo(
    "residential-landscaping-illustration",
    1536,
    1024,
    "Illustrative image of a landscaped Florida front yard with palms, mulch beds, white rock edging and green sod",
    "Residential landscaping (illustrative image)",
  ),
  drywallDebris: photo(
    "drywall-cardboard-debris-disposal-facility",
    1042,
    1600,
    "Stacks of drywall sheets and cardboard piled under a covered disposal facility",
    "Drywall and cardboard at a disposal facility",
  ),
} satisfies Record<string, Photo>;

// Hero: the full-resolution (1448x1086) sunset trailer photo, served as-is.
// `srcSet` offers a 1200w file for phones (the hero is shown under a dark overlay
// and is cover-cropped), and the full 1448w file everywhere else.
export const heroPhoto = {
  src: photos.loadedTrailerSunset.src,
  srcSet: `${dir}/trailer-loaded-cabinets-furniture-sunset-1200.webp 1200w, ${dir}/trailer-loaded-cabinets-furniture-sunset.webp 1448w`,
  alt: photos.loadedTrailerSunset.alt,
  width: 1448,
  height: 1086,
} satisfies Omit<Photo, "caption">;

export const brand = {
  logo: {
    src: `${dir}/siesta-key-junkers-logo.webp`,
    srcSet: `${dir}/siesta-key-junkers-logo-320.webp 320w, ${dir}/siesta-key-junkers-logo-480.webp 480w, ${dir}/siesta-key-junkers-logo.webp 720w`,
    alt: "Siesta Key Junkers — junk removal, landscaping, small demolition",
    width: 720,
    height: 265,
  },
  // Relative to site root; made absolute in lib/seo.ts only when a production
  // domain is configured.
  ogImage: { path: "/og-image.jpg", width: 1200, height: 630 },
};

// Service cards use an authentic photo where one genuinely represents the
// service, or a clearly labeled illustrative image (`illustrative: true`).
// Services with neither render an icon panel (see components/service-visual.tsx)
// — never stock or other-brand imagery.
export const servicePhotos: Partial<
  Record<ServiceSlug, { photo: Photo; position: string; illustrative?: boolean }>
> = {
  "junk-removal": { photo: photos.loadedTrailerSunset, position: "object-center" },
  "house-property-cleanouts": {
    photo: photos.mixedYardWaste,
    position: "object-[50%_62%]",
  },
  "furniture-appliance-removal": {
    photo: photos.appliancesTrailer,
    position: "object-[50%_62%]",
  },
  "light-demolition": { photo: photos.drywallDebris, position: "object-[50%_62%]" },
  "yard-debris-removal": { photo: photos.palmDebrisTrailer, position: "object-center" },
  "scrap-metal-hauling": { photo: photos.metalPanelsTrailer, position: "object-[50%_60%]" },
  // Illustrative (AI-generated) visuals — flagged so the UI shows an "Illustrative image" label.
  "garage-cleanouts": {
    photo: photos.garageIllustration,
    position: "object-[50%_55%]",
    illustrative: true,
  },
  "hoarding-cleanouts": {
    photo: photos.hoardingIllustration,
    position: "object-[30%_50%]",
    illustrative: true,
  },
  "landscaping-services": {
    photo: photos.landscapingIllustration,
    position: "object-[45%_50%]",
    illustrative: true,
  },
};
