// Dedicated location pages (/service-areas/<slug>).
//
// PUBLISHING GATE — read before changing `indexable`:
//   Each page below is written from general, public geography only. It contains
//   no local project claims, travel times, neighborhood "experience", or
//   testimonials. Before a page is allowed into search results the owner must
//   confirm that Siesta Key Junkers actually services that community.
//   `indexable: false`  -> page renders, is `noindex, follow`, has no canonical,
//                          and is excluded from /sitemap.xml.
//   `indexable: true`   -> canonical + sitemap entry are emitted automatically.

import type { ServiceSlug } from "./service-slugs";

export interface AreaPage {
  slug: string;
  name: string;
  /** Short geographic descriptor used in the hero and cards. */
  descriptor: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string[];
  sections: { heading: string; paragraphs: string[] }[];
  /** Services most relevant to this community, with the reason. */
  focusServices: { slug: ServiceSlug; why: string }[];
  faqs: { q: string; a: string }[];
  /** Neighboring pages to cross-link. */
  nearby: string[];
  /** Owner has confirmed coverage; page may be indexed and listed in the sitemap. */
  indexable: boolean;
}

export const areaPages: AreaPage[] = [
  {
    slug: "siesta-key",
    name: "Siesta Key",
    descriptor: "the barrier island just west of Sarasota",
    seoTitle: "Junk Removal on Siesta Key, FL | Siesta Key Junkers",
    seoDescription:
      "Junk removal, furniture hauling, and cleanouts for homes and condos on Siesta Key, FL. Call Siesta Key Junkers for a free estimate.",
    h1: "Junk Removal on Siesta Key, FL",
    intro: [
      "Siesta Key is part of our name and one of the communities we list in our service area. We help homeowners, condo owners, and property owners clear out unwanted items and haul them away.",
      "Siesta Key is a barrier island west of Sarasota that is reached by bridge, and its housing includes single-family homes, condominiums, and vacation rentals. A few practical details can make a pickup go more smoothly there.",
    ],
    sections: [
      {
        heading: "Condos and managed communities",
        paragraphs: [
          "Many residences on the island are in condominiums or managed communities. These often have their own rules about moving items, elevator use, loading areas, and parking for service vehicles. Check with your association or property manager before scheduling, and tell us about any requirements when you request your estimate.",
        ],
      },
      {
        heading: "Common projects",
        paragraphs: [
          "Typical requests include removing replaced furniture and mattresses, clearing a garage or storage area, and hauling away items left after a move-out. If you're managing a property, a one-time cleanout of unwanted items is also something we can quote.",
        ],
      },
      {
        heading: "Requesting service on Siesta Key",
        paragraphs: [
          "Call (941) 914-1729 or send the estimate form. Include your address or neighborhood, what needs to go, where the items are in the building or on the property, and whether there is elevator or stair access. We'll follow up to discuss pricing and scheduling.",
        ],
      },
    ],
    focusServices: [
      {
        slug: "furniture-appliance-removal",
        why: "Replaced furniture, mattresses, and appliances",
      },
      { slug: "junk-removal", why: "General hauling for homes and condos" },
      { slug: "house-property-cleanouts", why: "Move-outs and full property cleanouts" },
    ],
    faqs: [
      {
        q: "Do you provide junk removal on Siesta Key?",
        a: "Siesta Key is one of the communities we list in our service area. Call (941) 914-1729 to confirm availability for your address.",
      },
      {
        q: "Can you remove items from a condo or vacation rental?",
        a: "Yes, we can quote removal from condos and rental properties. Check your building or association rules about moving items and elevator use, and tell us about them when you request your estimate.",
      },
    ],
    nearby: ["venice", "osprey"],
    indexable: false,
  },
  {
    slug: "bradenton",
    name: "Bradenton",
    descriptor: "the Manatee County city north of Sarasota",
    seoTitle: "Junk Removal in Bradenton, FL | Siesta Key Junkers",
    seoDescription:
      "Junk removal, property cleanouts, and hauling in Bradenton, FL. Locally owned Siesta Key Junkers offers free estimates. Call (941) 914-1729.",
    h1: "Junk Removal in Bradenton, FL",
    intro: [
      "Bradenton, in Manatee County, sits just north of Sarasota and is part of the area Siesta Key Junkers serves. We haul away unwanted furniture, clutter, and debris for homeowners and property owners there.",
      "Because Bradenton and Sarasota are close neighbors but in different counties, it's worth giving us your full address when you request an estimate so we can confirm service and plan the visit.",
    ],
    sections: [
      {
        heading: "Common projects",
        paragraphs: [
          "Typical Bradenton requests include furniture and appliance pickups, garage and storage cleanouts, and property cleanouts before a move or a sale. Yard debris and brush hauling are also common for homes with larger yards.",
        ],
      },
      {
        heading: "Plan around your property type",
        paragraphs: [
          "Single-family homes, townhomes, and rental properties each come with different access. Tell us about stairs, gates, and parking near the entrance. If you're a landlord or property manager, mention how many units or rooms are involved so your estimate reflects the scope.",
        ],
      },
      {
        heading: "Requesting service in Bradenton",
        paragraphs: [
          "Call (941) 914-1729 or send the estimate form with your address, what needs to go, and where it is located. We'll confirm availability and talk through pricing and scheduling.",
        ],
      },
    ],
    focusServices: [
      { slug: "junk-removal", why: "Furniture, clutter, and bulky items" },
      { slug: "house-property-cleanouts", why: "Full or partial property cleanouts" },
      { slug: "yard-debris-removal", why: "Brush and yard waste" },
    ],
    faqs: [
      {
        q: "Do you serve Bradenton?",
        a: "Bradenton is one of the communities we list in our service area. Call (941) 914-1729 or send the estimate form with your address so we can confirm availability.",
      },
      {
        q: "Can you help with a rental property cleanout in Bradenton?",
        a: "Yes, we can quote cleanouts and hauling for rental properties. Tell us how many rooms or areas are involved and what needs to be removed.",
      },
    ],
    nearby: ["lakewood-ranch", "osprey"],
    indexable: false,
  },
  {
    slug: "lakewood-ranch",
    name: "Lakewood Ranch",
    descriptor: "the master-planned community that spans Manatee and Sarasota counties",
    seoTitle: "Junk Removal in Lakewood Ranch, FL | Siesta Key Junkers",
    seoDescription:
      "Junk removal, garage cleanouts, and hauling in Lakewood Ranch, FL. Siesta Key Junkers offers free estimates. Call (941) 914-1729.",
    h1: "Junk Removal in Lakewood Ranch, FL",
    intro: [
      "Lakewood Ranch is a master-planned community that spans parts of Manatee and Sarasota counties, and it's one of the areas Siesta Key Junkers lists in its service area. We help homeowners clear out unwanted items and haul them away.",
      "Most Lakewood Ranch neighborhoods have homeowners associations, so a little planning ahead helps.",
    ],
    sections: [
      {
        heading: "HOAs, gates, and scheduling",
        paragraphs: [
          "Many neighborhoods have gated entrances or association guidelines about service vehicles, trailers, and curbside items. Check your community's rules, and when you request an estimate, tell us about the gate or access process so we can plan for it.",
        ],
      },
      {
        heading: "Common projects",
        paragraphs: [
          "Garage cleanouts are a frequent request for homes where storage has built up, along with furniture and appliance removal when replacing items, and yard debris hauling after a cleanup. If you're moving or preparing to list a home, a partial or full property cleanout can clear what you aren't taking with you.",
        ],
      },
      {
        heading: "Requesting service in Lakewood Ranch",
        paragraphs: [
          "Call (941) 914-1729 or send the estimate form. Include your neighborhood, what needs to go, and how to reach it. We'll go over pricing and scheduling with you.",
        ],
      },
    ],
    focusServices: [
      { slug: "garage-cleanouts", why: "Garage clutter and stored items" },
      { slug: "furniture-appliance-removal", why: "Replaced furniture and appliances" },
      { slug: "house-property-cleanouts", why: "Move-outs and pre-sale cleanouts" },
    ],
    faqs: [
      {
        q: "Do you serve Lakewood Ranch?",
        a: "Lakewood Ranch is one of the communities we list in our service area. Call (941) 914-1729 to confirm availability for your address.",
      },
      {
        q: "What if my community has an HOA or gated entrance?",
        a: "Let us know when you request your estimate. Check your association's rules about service vehicles and trailers, and tell us about any gate codes or access procedures.",
      },
    ],
    nearby: ["bradenton", "osprey"],
    indexable: false,
  },
  {
    slug: "venice",
    name: "Venice",
    descriptor: "the Gulf Coast city south of Sarasota",
    seoTitle: "Junk Removal in Venice, FL | Siesta Key Junkers",
    seoDescription:
      "Junk removal, furniture hauling, and cleanouts in Venice, FL. Locally owned Siesta Key Junkers offers free estimates. Call (941) 914-1729.",
    h1: "Junk Removal in Venice, FL",
    intro: [
      "Venice is on the Gulf Coast in Sarasota County, south of Sarasota, and is one of the communities Siesta Key Junkers lists in its service area. We help residents and property owners remove unwanted items and haul them away.",
      "Give us your address when you request an estimate and we'll confirm service and scheduling.",
    ],
    sections: [
      {
        heading: "Common projects",
        paragraphs: [
          "Venice requests often involve furniture and appliance removal, garage and storage cleanouts, and clearing a property before a move or a sale. Many homes in the area also have lanais, sheds, and yard areas that can add to a cleanout.",
        ],
      },
      {
        heading: "Seasonal homes and communities",
        paragraphs: [
          "If you own a second home or manage a property in a community with its own rules, check those rules about service vehicles and moving items. Tell us about any access, gate, or timing requirements when you request an estimate.",
        ],
      },
      {
        heading: "Requesting service in Venice",
        paragraphs: [
          "Call (941) 914-1729 or send the estimate form with your address, what needs to go, and where it is. We'll confirm availability and go over pricing and scheduling.",
        ],
      },
    ],
    focusServices: [
      { slug: "furniture-appliance-removal", why: "Furniture and appliances" },
      { slug: "garage-cleanouts", why: "Garage and storage cleanouts" },
      { slug: "light-demolition", why: "Shed and hot tub removal" },
    ],
    faqs: [
      {
        q: "Do you provide junk removal in Venice, FL?",
        a: "Venice is one of the communities we list in our service area. Call (941) 914-1729 or send the estimate form with your address so we can confirm availability.",
      },
      {
        q: "Can you remove a shed or hot tub in Venice?",
        a: "We handle small, non-structural removal projects such as sheds and hot tubs. Describe the project and we'll let you know whether it's a fit.",
      },
    ],
    nearby: ["osprey", "siesta-key"],
    indexable: false,
  },
  {
    slug: "osprey",
    name: "Osprey",
    descriptor: "the community in Sarasota County between Sarasota and Venice",
    seoTitle: "Junk Removal in Osprey, FL | Siesta Key Junkers",
    seoDescription:
      "Junk removal, yard debris hauling, and cleanouts in Osprey, FL. Siesta Key Junkers offers free estimates. Call (941) 914-1729.",
    h1: "Junk Removal in Osprey, FL",
    intro: [
      "Osprey is an unincorporated community in Sarasota County between Sarasota and Venice, and Siesta Key Junkers lists it in its service area. We help homeowners haul away unwanted items, clutter, and debris.",
      "Properties in and around Osprey can include larger lots and more outdoor space, so outdoor debris and detached structures are common additions to a cleanout.",
    ],
    sections: [
      {
        heading: "Yards, outbuildings, and larger properties",
        paragraphs: [
          "If your property includes a large yard, a shed, or other outbuildings, list everything you want cleared when you request an estimate. Yard debris, brush, old structures, and general hauling can often be combined into a single project.",
        ],
      },
      {
        heading: "Common projects",
        paragraphs: [
          "Typical requests include yard debris and brush removal, shed removal, scrap metal pickup, and cleanouts of garages and storage areas. For properties with long driveways or gated access, tell us what to expect so we can plan.",
        ],
      },
      {
        heading: "Requesting service in Osprey",
        paragraphs: [
          "Call (941) 914-1729 or send the estimate form with your address, what needs to go, and how to reach it. We'll confirm availability and talk through pricing and scheduling.",
        ],
      },
    ],
    focusServices: [
      { slug: "yard-debris-removal", why: "Brush, branches, and outdoor debris" },
      { slug: "light-demolition", why: "Shed removal and small demolition" },
      { slug: "scrap-metal-hauling", why: "Scrap metal pickup and general hauling" },
    ],
    faqs: [
      {
        q: "Do you serve Osprey, FL?",
        a: "Osprey is one of the communities we list in our service area. Call (941) 914-1729 or send the estimate form with your address so we can confirm availability.",
      },
      {
        q: "Can you handle a large yard cleanup in Osprey?",
        a: "We haul away yard debris and brush, though we don't remove trees. Describe the area and the amount of debris and we'll provide a free estimate.",
      },
    ],
    nearby: ["venice", "siesta-key"],
    indexable: false,
  },
];

export function getAreaPage(slug: string) {
  return areaPages.find((a) => a.slug === slug);
}
