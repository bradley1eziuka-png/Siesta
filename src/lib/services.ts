// Service catalog — single source of truth used by the homepage services
// grid, the header dropdown, the footer, and the nine service pages.
import type { ServiceSlug } from "./service-slugs";
import type { EstimateOption } from "./estimate-options";

export interface Service {
  slug: ServiceSlug;
  title: string;
  /** Card / meta blurb. */
  short: string;
  /** Value preselected in the estimate form's "Service Needed" dropdown. */
  estimateValue: EstimateOption;
  /** Highest-priority services get a "Most requested focus" emphasis in nav. */
  priority: boolean;
  seoTitle: string;
  seoDescription: string;
  items: string[];
  benefits: string[];
}

// Order matters: the four highest-priority services come first.
export const services: Service[] = [
  {
    slug: "junk-removal",
    title: "Junk Removal",
    short:
      "Professional removal of unwanted household items, furniture, clutter, and miscellaneous debris. We handle the loading and hauling to make clearing your property straightforward and efficient.",
    estimateValue: "General Junk Removal",
    priority: true,
    seoTitle: "Residential Junk Hauling in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Residential junk hauling in Sarasota, FL: furniture, appliances, clutter, and bulky items. See how estimates work and request a free quote.",
    items: ["Household junk", "Clutter & miscellaneous items", "Bulky items", "Full haul-away"],
    benefits: ["No heavy lifting on your end", "Free estimates", "Fair, honest pricing"],
  },
  {
    slug: "house-property-cleanouts",
    title: "House & Property Cleanouts",
    short:
      "Full and partial property cleanouts for homeowners and property owners. We remove unwanted belongings, furniture, and accumulated debris to help prepare properties for their next use.",
    estimateValue: "House & Property Cleanout",
    priority: true,
    seoTitle: "House Cleanouts in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Full and partial house and property cleanouts in Sarasota, FL. Learn how estimates work and request a free quote from Siesta Key Junkers.",
    items: ["Full property cleanouts", "Partial cleanouts", "Unwanted belongings", "Haul-away"],
    benefits: ["Full or partial cleanouts", "We handle the heavy lifting", "Free estimates"],
  },
  {
    slug: "hoarding-cleanouts",
    title: "Hoarding Cleanouts",
    short:
      "Respectful and discreet removal of accumulated belongings and clutter from heavily occupied spaces. We approach each cleanout with care, professionalism, and consideration for the customer's circumstances.",
    estimateValue: "Hoarding Cleanout",
    priority: true,
    seoTitle: "Hoarding Cleanout Services in Sarasota | Siesta Key Junkers",
    seoDescription:
      "Respectful, judgment-free hoarding cleanout help in Sarasota, FL. Owner-operated removal and hauling at your pace. Free estimates.",
    items: [
      "Heavily cluttered homes",
      "Whole-house or room-by-room cleanouts",
      "Respectful, discreet service",
      "Haul-away",
    ],
    benefits: ["Judgment-free, respectful service", "Owner-operated care", "Free estimates"],
  },
  {
    slug: "garage-cleanouts",
    title: "Garage Cleanouts",
    short:
      "Garage cleanout services for unwanted furniture, boxes, equipment, and accumulated household items. Get your garage usable again without handling the heavy lifting yourself.",
    estimateValue: "Garage Cleanout",
    priority: true,
    seoTitle: "Garage Cleanout in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Garage cleanouts in Sarasota, FL: old furniture, boxes, and equipment hauled away. Full or partial cleanouts. Free estimates.",
    items: ["Boxes & clutter", "Old furniture", "Old equipment", "Full garage cleanout"],
    benefits: [
      "Full or partial garage cleanouts",
      "Boxes, furniture, and equipment",
      "Free estimates",
    ],
  },
  {
    slug: "furniture-appliance-removal",
    title: "Furniture & Appliance Removal",
    short:
      "Removal and hauling of unwanted couches, mattresses, cabinets, appliances, and other bulky household items that are difficult to dispose of independently.",
    estimateValue: "Furniture & Appliance Removal",
    priority: false,
    seoTitle: "Furniture Removal in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Furniture and appliance removal in Sarasota, FL: couches, mattresses, cabinets, and more hauled away. Single items welcome. Free estimates.",
    items: ["Couches & sofas", "Mattresses & beds", "Appliances", "Cabinets & bulky items"],
    benefits: ["No lifting or carrying for you", "Single item or full set", "Free estimates"],
  },
  {
    slug: "light-demolition",
    title: "Light Demolition",
    short:
      "Small-scale demolition and removal services for unwanted sheds, hot tubs, jacuzzis, and similar structures, including hauling away resulting debris.",
    estimateValue: "Light Demolition",
    priority: false,
    seoTitle: "Shed Removal & Light Demolition in Sarasota | Siesta Key Junkers",
    seoDescription:
      "Shed, hot tub, and jacuzzi removal and other light, non-structural demolition in Sarasota, FL, with debris hauled away. Free estimates.",
    items: ["Shed removal", "Jacuzzi removal", "Small demolition projects", "Debris haul-away"],
    benefits: [
      "Demolition and hauling handled together",
      "Owner-operated service",
      "Free estimates",
    ],
  },
  {
    slug: "yard-debris-removal",
    title: "Yard Debris Removal",
    short:
      "Removal and hauling of branches, brush, vegetation, and accumulated yard debris from residential properties and outdoor spaces.",
    estimateValue: "Yard Debris Removal",
    priority: false,
    seoTitle: "Yard Waste & Debris Removal in Sarasota | Siesta Key Junkers",
    seoDescription:
      "Yard waste, brush, and branch removal in Sarasota, FL. We haul away outdoor debris so you don't have to. Request a free estimate.",
    items: ["Branches & brush", "Yard waste", "Unwanted outdoor debris", "Haul-away"],
    benefits: ["No dump runs", "A cleaner, more manageable yard", "Free estimates"],
  },
  {
    slug: "scrap-metal-hauling",
    title: "Scrap Metal & Hauling",
    short:
      "Pickup and hauling of unwanted scrap metal, miscellaneous materials, and property debris, with general hauling services available for a variety of cleanup projects.",
    estimateValue: "Scrap Metal Pickup",
    priority: false,
    seoTitle: "Scrap Metal Pickup in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Scrap metal pickup and general hauling in Sarasota, FL. Locally owned and operated by Siesta Key Junkers. Free estimates.",
    items: ["Scrap metal pickup", "General hauling", "Property cleanup", "Haul-away"],
    benefits: ["Locally owned and operated", "Flexible hauling jobs", "Free estimates"],
  },
  {
    slug: "landscaping-services",
    title: "Landscaping Services",
    short:
      "Residential landscaping and property improvement services, including mulch installation, shell rock installation, and general outdoor property maintenance assistance.",
    estimateValue: "Landscaping Services",
    priority: false,
    seoTitle: "Mulch & Shell Rock Installation in Sarasota | Siesta Key Junkers",
    seoDescription:
      "Mulch installation, shell rock installation, and general landscaping help in Sarasota, FL. Free estimates from Siesta Key Junkers.",
    items: [
      "Mulch installation",
      "Shell rock installation",
      "General landscaping help",
      "Brush cleanup",
    ],
    benefits: ["Cleanup and landscaping in one place", "Owner-operated service", "Free estimates"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
