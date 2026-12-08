// Service catalog — single source of truth used by the homepage services
// grid, the header dropdown, the footer, and the nine service pages.
import type { ServiceSlug } from "./service-slugs";
import type { EstimateOption } from "./estimate-options";

export interface Service {
  slug: ServiceSlug;
  title: string;
  /** Card / meta blurb. */
  short: string;
  description: string;
  /** Value preselected in the estimate form's "Service Needed" dropdown. */
  estimateValue: EstimateOption;
  /** Highest-priority services get a "Most requested focus" emphasis in nav. */
  priority: boolean;
  seoTitle: string;
  seoDescription: string;
  items: string[];
  benefits: string[];
  faqs: { q: string; a: string }[];
}

// Order matters: the four highest-priority services come first.
export const services: Service[] = [
  {
    slug: "junk-removal",
    title: "Junk Removal",
    short:
      "Professional removal of unwanted household items, furniture, clutter, and miscellaneous debris. We handle the loading and hauling to make clearing your property straightforward and efficient.",
    description:
      "Siesta Key Junkers handles the loading and hauling so you don't have to. Whether you have a few unwanted items or a full load of clutter, we'll help you clear it out and reclaim your space in Sarasota and the surrounding communities.",
    estimateValue: "General Junk Removal",
    priority: true,
    seoTitle: "Junk Removal in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Junk removal in Sarasota and Siesta Key, FL. Siesta Key Junkers hauls away unwanted items and clutter so you don't have to. Get a free estimate today.",
    items: ["Household junk", "Clutter & miscellaneous items", "Bulky items", "Full haul-away"],
    benefits: ["No heavy lifting on your end", "Free estimates", "Fair, honest pricing"],
    faqs: [
      {
        q: "What kinds of junk can you remove?",
        a: "We remove unwanted furniture, appliances, household clutter, scrap metal, yard debris, and many other items. Tell us what you have when you call or request an estimate and we'll confirm what we can take.",
      },
      {
        q: "Do I need to move the items outside first?",
        a: "Not necessarily. Describe where the items are located when you request your estimate and we'll go over the details with you.",
      },
    ],
  },
  {
    slug: "house-property-cleanouts",
    title: "House & Property Cleanouts",
    short:
      "Full and partial property cleanouts for homeowners and property owners. We remove unwanted belongings, furniture, and accumulated debris to help prepare properties for their next use.",
    description:
      "Clearing out a house or property can feel like a huge project. We help homeowners and property owners remove unwanted belongings — one room at a time or the whole property — so the space is ready for whatever comes next.",
    estimateValue: "House & Property Cleanout",
    priority: true,
    seoTitle: "Property Cleanouts in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "House and property cleanouts in Sarasota, FL and nearby communities. Full or partial cleanouts from Siesta Key Junkers — request a free estimate.",
    items: ["Full property cleanouts", "Partial cleanouts", "Unwanted belongings", "Haul-away"],
    benefits: ["Full or partial cleanouts", "We handle the heavy lifting", "Free estimates"],
    faqs: [
      {
        q: "Can you clear out just part of a property?",
        a: "Yes. We provide full and partial property cleanouts — a few rooms, a single area, or everything. Share the scope of your project and we'll help you plan the next steps.",
      },
      {
        q: "How do I get a price for a cleanout?",
        a: "Pricing depends on the amount and type of material, accessibility, and the scope of the project. Request a free estimate with details about your property and we'll go from there.",
      },
    ],
  },
  {
    slug: "hoarding-cleanouts",
    title: "Hoarding Cleanouts",
    short:
      "Respectful and discreet removal of accumulated belongings and clutter from heavily occupied spaces. We approach each cleanout with care, professionalism, and consideration for the customer's circumstances.",
    description:
      "Heavily cluttered homes are more common than people think, and asking for help takes courage. We approach every hoarding cleanout with respect and without judgment, working with you or your family to clear the space with care and understanding.",
    estimateValue: "Hoarding Cleanout",
    priority: true,
    seoTitle: "Hoarding Cleanouts in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Respectful, judgment-free hoarding cleanouts in Sarasota, FL. Siesta Key Junkers helps clear heavily cluttered spaces with care. Free estimates.",
    items: [
      "Heavily cluttered homes",
      "Whole-house or room-by-room cleanouts",
      "Respectful, discreet service",
      "Haul-away",
    ],
    benefits: ["Judgment-free, respectful service", "Owner-operated care", "Free estimates"],
    faqs: [
      {
        q: "Will you judge the condition of my home?",
        a: "No. Our approach is respectful and judgment-free. We're here to help you clear the space, not to criticize it.",
      },
      {
        q: "Can a family member request the cleanout for a loved one?",
        a: "Yes. Call us or request an estimate and tell us about the situation. We'll talk through the project and the next steps with you.",
      },
    ],
  },
  {
    slug: "garage-cleanouts",
    title: "Garage Cleanouts",
    short:
      "Comprehensive garage cleanout services for unwanted furniture, boxes, equipment, and accumulated household items. Restore usable space without handling the heavy lifting yourself.",
    description:
      "Garages collect years of clutter. Our garage cleanouts clear out boxes, old furniture, equipment, and accumulated junk so you can get your space back — whether you want to park in it again, set up a workshop, or simply breathe easier.",
    estimateValue: "Garage Cleanout",
    priority: true,
    seoTitle: "Garage Cleanouts in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Garage cleanouts in Sarasota, FL. Siesta Key Junkers removes old furniture, boxes, equipment, and clutter. Get a free estimate today.",
    items: ["Boxes & clutter", "Old furniture", "Old equipment", "Full garage cleanout"],
    benefits: ["Reclaim your garage", "Full or partial cleanouts", "Free estimates"],
    faqs: [
      {
        q: "Do I need to sort everything first?",
        a: "Not necessarily. Show us what stays and what goes and we'll take care of the hauling.",
      },
      {
        q: "Can you clear an entire garage?",
        a: "Yes. We can clear a full garage or just remove the items you no longer want. Tell us about your garage when you request an estimate.",
      },
    ],
  },
  {
    slug: "furniture-appliance-removal",
    title: "Furniture & Appliance Removal",
    short:
      "Removal and hauling of unwanted couches, mattresses, cabinets, appliances, and other bulky household items that are difficult to dispose of independently.",
    description:
      "Bulky furniture and old appliances are hard to move and harder to get rid of. We carry them out and haul them away — couches, mattresses, appliances, cabinets, and other large household items.",
    estimateValue: "Furniture & Appliance Removal",
    priority: false,
    seoTitle: "Furniture Removal in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Furniture and appliance removal in Sarasota, FL. Siesta Key Junkers hauls away couches, mattresses, cabinets, and bulky items. Free estimates.",
    items: ["Couches & sofas", "Mattresses & beds", "Appliances", "Cabinets & bulky items"],
    benefits: ["No lifting or carrying for you", "Single item or full set", "Free estimates"],
    faqs: [
      {
        q: "Can you remove a single piece of furniture?",
        a: "Yes. Whether it's one couch or a houseful of furniture, tell us what you need removed and we'll provide a free estimate.",
      },
      {
        q: "Can you remove old appliances?",
        a: "Yes, we remove unwanted appliances. Let us know what you have when you request an estimate so we can confirm the details.",
      },
    ],
  },
  {
    slug: "light-demolition",
    title: "Light Demolition",
    short:
      "Small-scale demolition and removal services for unwanted sheds, hot tubs, jacuzzis, and similar structures, including hauling away resulting debris.",
    description:
      "Need an old shed, jacuzzi, or similar structure taken down and hauled away? We handle small demolition and removal projects so you can clear the space and move forward.",
    estimateValue: "Light Demolition",
    priority: false,
    seoTitle: "Light Demolition in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Light demolition in Sarasota, FL, including shed and jacuzzi removal. Siesta Key Junkers handles small demolition projects. Free estimates.",
    items: ["Shed removal", "Jacuzzi removal", "Small demolition projects", "Debris haul-away"],
    benefits: ["Demolition and haul-away in one visit", "Owner-operated service", "Free estimates"],
    faqs: [
      {
        q: "What counts as light demolition?",
        a: "Small demolition and removal projects such as unwanted sheds, jacuzzis, and similar structures. Describe your project and we'll let you know if it's a fit.",
      },
      {
        q: "Do you haul away the debris?",
        a: "Yes. Removal and hauling go hand in hand — we'll talk through the details when we provide your estimate.",
      },
    ],
  },
  {
    slug: "yard-debris-removal",
    title: "Yard Debris Removal",
    short:
      "Removal and hauling of branches, brush, vegetation, and accumulated yard debris from residential properties and outdoor spaces.",
    description:
      "Yard cleanup creates piles fast. We haul away branches, brush, yard waste, and other outdoor debris so your property stays tidy without the dump runs.",
    estimateValue: "Yard Debris Removal",
    priority: false,
    seoTitle: "Yard Debris Removal in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Yard debris and brush removal in Sarasota, FL. Siesta Key Junkers hauls away branches, brush, and yard waste. Request a free estimate.",
    items: ["Branches & brush", "Yard waste", "Unwanted outdoor debris", "Haul-away"],
    benefits: ["No dump runs", "A cleaner, more manageable yard", "Free estimates"],
    faqs: [
      {
        q: "What yard debris can you remove?",
        a: "We remove branches, brush, yard waste, and other unwanted outdoor debris. Contact us with the details of your project and we'll confirm what we can take.",
      },
      {
        q: "Can you combine yard debris removal with other services?",
        a: "Yes. Many property cleanups involve both. Tell us everything you need done and we'll include it in your estimate.",
      },
    ],
  },
  {
    slug: "scrap-metal-hauling",
    title: "Scrap Metal & Hauling",
    short:
      "Pickup and hauling of unwanted scrap metal, miscellaneous materials, and property debris, with general hauling services available for a variety of cleanup projects.",
    description:
      "From scrap metal pickup to general hauling and property cleanup, we take care of the loading and hauling so you can check it off your list.",
    estimateValue: "Scrap Metal Pickup",
    priority: false,
    seoTitle: "Scrap Metal Pickup & Hauling in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Scrap metal pickup, hauling, and property cleanup in Sarasota, FL. Siesta Key Junkers is locally owned and operated. Free estimates.",
    items: ["Scrap metal pickup", "General hauling", "Property cleanup", "Haul-away"],
    benefits: ["Locally owned and operated", "Flexible hauling jobs", "Free estimates"],
    faqs: [
      {
        q: "Do you pick up scrap metal?",
        a: "Yes. Contact us with details about what you have and we'll go over the next steps.",
      },
      {
        q: "What does general hauling include?",
        a: "General hauling and property cleanup covers moving unwanted items off your property. Tell us about your project and we'll provide a free estimate.",
      },
    ],
  },
  {
    slug: "landscaping-services",
    title: "Landscaping Services",
    short:
      "Residential landscaping and property improvement services, including mulch installation, shell rock installation, and general outdoor property maintenance assistance.",
    description:
      "In addition to junk removal and cleanouts, Siesta Key Junkers offers landscaping help to freshen up your property — including mulch installation, shell rock installation, and general landscaping assistance.",
    estimateValue: "Landscaping Services",
    priority: false,
    seoTitle: "Landscaping, Mulch & Shell Rock in Sarasota, FL | Siesta Key Junkers",
    seoDescription:
      "Landscaping services in Sarasota, FL, including mulch and shell rock installation. Siesta Key Junkers offers free estimates.",
    items: [
      "Mulch installation",
      "Shell rock installation",
      "General landscaping help",
      "Brush cleanup",
    ],
    benefits: ["Cleanup and landscaping in one place", "Owner-operated service", "Free estimates"],
    faqs: [
      {
        q: "What landscaping services do you offer?",
        a: "We offer mulch installation, shell rock installation, and general landscaping assistance. Contact us with details about your property for a free estimate.",
      },
      {
        q: "Can you clear the area before installing mulch or shell rock?",
        a: "We also remove brush and yard debris. Tell us what the area needs and we'll include it in your estimate.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
