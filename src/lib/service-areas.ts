// Dedicated location pages (/service-areas/<slug>).
//
// PUBLISHING GATE — read before changing `indexable`:
//   Every page is written from general, public geography only. It contains no
//   local project claims, travel times, neighborhood "experience", community-rule
//   knowledge, or testimonials. The owner confirmed coverage for all eight
//   communities below, and each page was reviewed for standalone value.
//   `indexable: false`  -> page renders, is `noindex, follow`, has no canonical,
//                          and is excluded from /sitemap.xml.
//   `indexable: true`   -> canonical + sitemap entry are emitted automatically.
//
// Link markup inside text (rendered by <RichText>):
//   [[service-slug|anchor]]  [[area:area-slug|anchor]]  [[/service-areas|anchor]]  [[/contact|anchor]]
//
// The homepage stays the primary landing page for "junk removal Sarasota, FL";
// there is intentionally no /service-areas/sarasota page.

import type { ServiceSlug } from "./service-slugs";
import { photos } from "./images";

export interface AreaPage {
  slug: string;
  /** Matches the entry in `serviceAreas` (business.ts). */
  name: string;
  /** Short geographic descriptor used in overview cards. */
  descriptor: string;
  /** Primary search intent this page targets (documentation only). */
  keyword: string;
  /** Hero paragraph under the H1. */
  heroText: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string[];
  sections: { heading: string; paragraphs: string[] }[];
  /** "Service in the area at a glance" bullets (page-specific wording). */
  glance: string[];
  /** Services most relevant to this community, with the reason. */
  focusServices: { slug: ServiceSlug; why: string }[];
  faqs: { q: string; a: string }[];
  /** Neighboring pages to cross-link. */
  nearby: string[];
  /** Generic business photo (never presented as a project in this community). */
  photo: keyof typeof photos;
  indexable: boolean;
}

export const areaPages: AreaPage[] = [
  {
    slug: "siesta-key",
    name: "Siesta Key",
    descriptor: "the barrier island just west of Sarasota",
    keyword: "junk removal Siesta Key FL",
    heroText:
      "Furniture hauling, cleanouts and junk removal for island homes, condos and vacation rentals. Locally owned, with free estimates and no obligation.",
    seoTitle: "Junk Removal Siesta Key, FL | Siesta Key Junkers",
    seoDescription:
      "Siesta Key Junkers provides junk removal, furniture hauling and property cleanouts on Siesta Key, FL. Call (941) 914-1729 for a free estimate.",
    h1: "Junk Removal & Furniture Hauling on Siesta Key, FL",
    intro: [
      "Siesta Key is part of our name, and the island is one of the communities we serve from our base in Sarasota. We haul away unwanted furniture, household clutter and cleanout leftovers for homeowners, condo owners and people who manage rental properties.",
      "Siesta Key is a barrier island west of Sarasota, reached by bridge. Homes, condominiums and vacation rentals sit close together, and that shapes how a pickup is planned: where the items are, how we get to them, and where a trailer can safely stop.",
    ],
    sections: [
      {
        heading: "Condos, rentals and building access",
        paragraphs: [
          "Many island properties are condominiums or rentals with shared hallways, elevators and limited parking. Check with your association or property manager about moving-item rules and any approval or loading-time requirements, then tell us what you learn when you request your estimate. We haven't assumed any particular building's rules, so the more you share, the better we can plan.",
        ],
      },
      {
        heading: "Turnover, replacement and cleanout projects",
        paragraphs: [
          "Typical requests are replaced sofas, beds and mattresses, [[furniture-appliance-removal|furniture and appliance removal]] after an upgrade, and clearing what's left after a guest season or a move-out. Owners of vacation rentals can also ask us to quote a one-time [[house-property-cleanouts|property cleanout]] between occupants.",
        ],
      },
      {
        heading: "How to request service on Siesta Key",
        paragraphs: [
          "Call (941) 914-1729 or use the form below. Tell us the building or street, what needs to go, which floor it's on, and whether there's an elevator or stairs. If you're not on the island, you can still [[/contact|contact us]] to confirm service for your address.",
        ],
      },
    ],
    glance: [
      "Free estimates, with no obligation to book.",
      "Residential junk removal for houses, condos and rentals.",
      "Partial cleanouts (a few items) or full property cleanouts.",
      "Locally owned and operated; you deal with the owner's business directly.",
      "Open Monday–Saturday, 8:00 AM–7:00 PM. Closed Sundays. Scheduling depends on availability.",
      "Tell us about elevators, stairs, parking and building rules so we can plan access.",
    ],
    focusServices: [
      { slug: "furniture-appliance-removal", why: "Replaced furniture, mattresses and appliances" },
      { slug: "junk-removal", why: "General hauling for homes and condos" },
      { slug: "house-property-cleanouts", why: "Move-outs and rental turnovers" },
      { slug: "garage-cleanouts", why: "Garage and storage-room clutter" },
    ],
    faqs: [
      {
        q: "Do you provide junk removal on Siesta Key?",
        a: "Yes. Siesta Key is one of the communities we serve. Availability depends on our schedule, so call (941) 914-1729 or send the form with your address and we'll confirm.",
      },
      {
        q: "Can you remove items from a condo or vacation rental?",
        a: "We can quote removal from condos and rental properties. Check your association's or manager's rules on moving items and elevator use first, and tell us about them in your request.",
      },
      {
        q: "What should I tell you about my building?",
        a: "Share which floor the items are on, whether there's an elevator, where we can park, and any approval or time-window rules. That helps us plan the visit and quote accurately.",
      },
    ],
    nearby: ["longboat-key", "venice", "osprey"],
    photo: "appliancesTrailer",
    indexable: true,
  },
  {
    slug: "bradenton",
    name: "Bradenton",
    descriptor: "the Manatee County city north of Sarasota",
    keyword: "junk removal Bradenton FL",
    heroText:
      "Junk hauling, furniture removal and property cleanouts for Bradenton homes, rentals and yards. Locally owned, with free estimates.",
    seoTitle: "Junk Removal Bradenton, FL | Siesta Key Junkers",
    seoDescription:
      "Siesta Key Junkers provides junk removal, furniture hauling and property cleanouts in Bradenton, FL. Contact us for a free estimate.",
    h1: "Professional Junk Removal & Property Cleanouts in Bradenton, FL",
    intro: [
      "Bradenton is the Manatee County city just north of Sarasota, and we serve homeowners, landlords and property owners there. If you have furniture, clutter or debris you want gone, we haul it away.",
      "Bradenton includes single-family neighborhoods, townhomes, apartments and rental properties, so projects range from one old couch to a full house. Because we're based across the county line in Sarasota, giving us your full address up front lets us confirm service and plan the visit.",
    ],
    sections: [
      {
        heading: "Rental turnovers and landlord projects",
        paragraphs: [
          "When a tenant moves out and leaves furniture, boxes or bulky items behind, a single visit can clear the unit. Tell us how many rooms or areas are involved and whether anything is in a garage or storage space. For a larger [[house-property-cleanouts|property cleanout]], a few photos in your request help us scope it.",
        ],
      },
      {
        heading: "Yards, garages and everyday clutter",
        paragraphs: [
          "Homes with larger yards often have branches, fencing scraps or old outdoor items to clear, which we can pair with [[yard-debris-removal|yard debris removal]]. Garages and storage areas are another frequent project; see [[garage-cleanouts|garage cleanouts]] for how those are handled.",
        ],
      },
      {
        heading: "Planning around your property",
        paragraphs: [
          "Mention stairs, narrow doorways, gates and where a trailer can park. For apartments and townhomes, check whether your complex has rules for moving items, and let us know. If your project involves a larger cleanup, our [[junk-removal|junk removal]] page explains how estimates are determined.",
        ],
      },
    ],
    glance: [
      "Free estimates for homeowners, landlords and property managers.",
      "Residential junk removal, furniture and appliance pickup, and yard debris hauling.",
      "Partial cleanouts or full property cleanouts, including rentals between tenants.",
      "Owner-operated: the person you talk to is part of the business.",
      "Open Monday–Saturday, 8:00 AM–7:00 PM; scheduling depends on availability.",
      "Send your full address and any gate, stairs or parking details when you ask for an estimate.",
    ],
    focusServices: [
      { slug: "junk-removal", why: "Furniture, clutter and bulky items" },
      { slug: "house-property-cleanouts", why: "Full or partial cleanouts and rentals" },
      { slug: "yard-debris-removal", why: "Brush, branches and yard waste" },
      { slug: "furniture-appliance-removal", why: "Old furniture and appliances" },
    ],
    faqs: [
      {
        q: "Do you serve Bradenton?",
        a: "Yes, Bradenton is one of the communities we serve. Send the form with your address or call (941) 914-1729 so we can confirm availability for your location.",
      },
      {
        q: "Can you clear out a rental property in Bradenton?",
        a: "Yes, we can quote cleanouts and hauling for rental units. Tell us how many rooms are involved, what needs to go, and how we get access.",
      },
      {
        q: "How is a Bradenton job priced?",
        a: "Pricing depends on the amount and type of material, how accessible it is, and the overall scope. We provide a free estimate so you know what to expect before scheduling.",
      },
    ],
    nearby: ["lakewood-ranch", "longboat-key", "osprey"],
    photo: "mixedYardWaste",
    indexable: true,
  },
  {
    slug: "lakewood-ranch",
    name: "Lakewood Ranch",
    descriptor: "the master-planned community spanning Manatee and Sarasota counties",
    keyword: "junk removal Lakewood Ranch FL",
    heroText:
      "Garage cleanouts, furniture removal and junk hauling for Lakewood Ranch homes. Locally owned, with free estimates.",
    seoTitle: "Junk Removal Lakewood Ranch, FL | Siesta Key Junkers",
    seoDescription:
      "Siesta Key Junkers provides junk removal, garage cleanouts and furniture hauling in Lakewood Ranch, FL. Call (941) 914-1729 for a free estimate.",
    h1: "Junk Removal & Garage Cleanouts in Lakewood Ranch, FL",
    intro: [
      "Lakewood Ranch is a master-planned community that spans parts of Manatee and Sarasota counties, and it's one of the areas we serve. We help homeowners clear out garages, spare rooms and storage areas, and haul away furniture they no longer need.",
      "Neighborhoods here are organized into many separate communities, and a lot of them are managed by homeowners associations. That makes planning a little more important than it might be elsewhere.",
    ],
    sections: [
      {
        heading: "HOAs, gates and trailer parking",
        paragraphs: [
          "Some communities have gated entrances, and associations may have guidelines about service vehicles, trailers or items left outside. We don't know the rules of any specific neighborhood, so check yours, and when you request an estimate tell us how gate access works and where we can park.",
        ],
      },
      {
        heading: "Garages, moves and new-home projects",
        paragraphs: [
          "Garages are the most common place for stored items to build up, and a [[garage-cleanouts|garage cleanout]] can clear boxes, old equipment and things you've outgrown. If you're moving or downsizing, ask about a partial or full [[house-property-cleanouts|property cleanout]] for what you're not taking with you. Leftover packing materials and furniture are also easy to include.",
        ],
      },
      {
        heading: "Outdoor and patio items",
        paragraphs: [
          "Homes with lanais and yards can have worn patio furniture, planters and trimmings to clear. These can often be combined with [[furniture-appliance-removal|furniture and appliance removal]] in one visit, so list everything when you ask for a quote.",
        ],
      },
      {
        heading: "Before we arrive",
        paragraphs: [
          "Clear a path to the items if you can, and let us know about anything blocking the way, such as a car in the garage or stacked boxes. If your garage door needs a code or opener, make sure someone can open it. Set aside anything you're keeping so it doesn't get hauled by mistake. If you're not sure how big the job is, describe it as best you can and we'll refine the estimate with you.",
        ],
      },
    ],
    glance: [
      "Free estimates, with no obligation.",
      "Residential junk removal, garage cleanouts and furniture hauling.",
      "Partial or full cleanouts, including pre-move and downsizing projects.",
      "Owner-operated service: you deal with the local business directly.",
      "Open Monday–Saturday, 8:00 AM–7:00 PM. Availability depends on our schedule.",
      "Tell us about gate codes, guest-access steps and HOA vehicle rules in your request.",
    ],
    focusServices: [
      { slug: "garage-cleanouts", why: "Garage clutter and stored items" },
      { slug: "furniture-appliance-removal", why: "Replaced furniture and appliances" },
      { slug: "house-property-cleanouts", why: "Move-outs and downsizing" },
      { slug: "yard-debris-removal", why: "Yard trimmings and outdoor clutter" },
    ],
    faqs: [
      {
        q: "Do you serve Lakewood Ranch?",
        a: "Yes. Lakewood Ranch is one of the communities we serve. Call (941) 914-1729 or send the form with your neighborhood so we can confirm availability.",
      },
      {
        q: "What if my community has an HOA or a gated entrance?",
        a: "Let us know when you request your estimate. Check your association's rules for service vehicles and trailers, and share any gate codes or visitor steps so we can arrive prepared.",
      },
      {
        q: "Can you clear a garage in one visit?",
        a: "Often, depending on how much is there and how easy it is to reach. We'll look at your description and give you a free estimate before booking.",
      },
    ],
    nearby: ["bradenton", "osprey", "venice"],
    photo: "loadedTrailerSunset",
    indexable: true,
  },
  {
    slug: "venice",
    name: "Venice",
    descriptor: "the Gulf Coast city south of Sarasota",
    keyword: "junk removal Venice FL",
    heroText:
      "Downsizing help, furniture removal and property cleanouts for Venice homeowners and families. Locally owned, with free estimates.",
    seoTitle: "Junk Removal Venice, FL | Siesta Key Junkers",
    seoDescription:
      "Siesta Key Junkers provides junk removal, furniture hauling and property cleanouts in Venice, FL. Contact us for a free estimate.",
    h1: "Junk Removal, Downsizing & Property Cleanouts in Venice, FL",
    intro: [
      "Venice is a Gulf Coast city in Sarasota County, south of Sarasota, and it's one of the communities we serve. We haul away unwanted furniture, clutter and debris for homeowners, families and people managing a property from afar.",
      "Moving, downsizing and settling an estate all involve deciding what stays and what goes. That's often where our help starts: you point to the items, and we do the lifting and hauling.",
    ],
    sections: [
      {
        heading: "Moving and downsizing",
        paragraphs: [
          "If you're moving to a smaller home or clearing a house after a family transition, a partial or full [[house-property-cleanouts|property cleanout]] can remove what you're not keeping. Furniture is usually the bulk of it. See [[furniture-appliance-removal|furniture and appliance removal]] for what we can take.",
        ],
      },
      {
        heading: "Second homes and managed communities",
        paragraphs: [
          "If you own a seasonal home or live in a community with its own rules, check those rules about service vehicles and moving items. Tell us about gates, timing limits or anything else when you request an estimate. If you're out of town, tell us who can let us in and whether items need to be located first.",
        ],
      },
      {
        heading: "Lanais, sheds and small structures",
        paragraphs: [
          "Many Florida homes have lanais and storage sheds that fill up over time. For a small, non-structural job like removing a shed or hot tub, see [[light-demolition|light demolition]]. Describe the project and we'll tell you whether it's a fit.",
        ],
      },
      {
        heading: "Before the cleanout",
        paragraphs: [
          "Walk through and decide what stays, then set aside valuables, important papers and keepsakes. You or a family member decides what goes; we handle the lifting and hauling. If more than one person is involved in the decisions, a quick call to agree on the list beforehand keeps the day simple.",
        ],
      },
    ],
    glance: [
      "Free estimates, no obligation to book.",
      "Residential junk removal, furniture hauling and property cleanouts.",
      "Partial cleanouts for a room or two, or full-house cleanouts.",
      "Owner-operated, based in nearby Sarasota.",
      "Open Monday–Saturday, 8:00 AM–7:00 PM; closed Sundays. Scheduling depends on availability.",
      "Out-of-town owners can send the form and arrange access details by phone.",
    ],
    focusServices: [
      { slug: "house-property-cleanouts", why: "Downsizing, moves and estate cleanouts" },
      { slug: "furniture-appliance-removal", why: "Furniture, mattresses and appliances" },
      { slug: "light-demolition", why: "Shed and hot tub removal" },
      { slug: "junk-removal", why: "General hauling and household clutter" },
    ],
    faqs: [
      {
        q: "Do you provide junk removal in Venice, FL?",
        a: "Yes. Venice is one of the communities we serve. Send the form with your address or call (941) 914-1729 so we can confirm availability.",
      },
      {
        q: "Can you help when I'm downsizing or moving?",
        a: "Yes. Tell us which rooms or items are involved and we'll quote a partial or full cleanout. You decide what goes; we handle the hauling.",
      },
      {
        q: "Can you remove a shed or hot tub in Venice?",
        a: "We handle small, non-structural removal projects such as sheds and hot tubs. Describe the size and access and we'll let you know whether it's something we can do.",
      },
    ],
    nearby: ["nokomis", "osprey", "north-port"],
    photo: "drywallDebris",
    indexable: true,
  },
  {
    slug: "osprey",
    name: "Osprey",
    descriptor: "the Sarasota County community between Sarasota and Venice",
    keyword: "junk removal Osprey FL",
    heroText:
      "Yard debris hauling, shed removal and property cleanouts for Osprey homes and larger lots. Locally owned, with free estimates.",
    seoTitle: "Junk Removal Osprey, FL | Siesta Key Junkers",
    seoDescription:
      "Siesta Key Junkers provides junk removal, yard debris hauling and property cleanouts in Osprey, FL. Call (941) 914-1729 for a free estimate.",
    h1: "Junk Removal, Yard Debris & Cleanouts in Osprey, FL",
    intro: [
      "Osprey is an unincorporated community in Sarasota County between Sarasota and Venice, and we serve homeowners there. We haul away unwanted items, clutter and outdoor debris.",
      "Properties in and around Osprey can include larger lots and more outdoor space than a typical in-town home. That means cleanups often involve the yard, a shed or an outbuilding as well as what's inside the house.",
    ],
    sections: [
      {
        heading: "Yards, brush and outbuildings",
        paragraphs: [
          "If your property has a big yard, list everything you want cleared when you request an estimate. [[yard-debris-removal|Yard debris and brush removal]] can often be combined with old fencing, scrap or an outbuilding in a single project. We haul debris away but don't remove trees.",
        ],
      },
      {
        heading: "Sheds, scrap metal and leftovers",
        paragraphs: [
          "Small structures like sheds fall under [[light-demolition|light demolition]], and old metal items can be handled through [[scrap-metal-hauling|scrap metal hauling]]. We don't promise payment for scrap, so ask about it when you get your estimate.",
        ],
      },
      {
        heading: "Driveways, gates and access",
        paragraphs: [
          "Longer driveways, gates and soft ground can affect how a trailer reaches your items. Tell us what to expect, and send photos if the pile is far from the road. We'll plan from there.",
        ],
      },
      {
        heading: "Preparing for the visit",
        paragraphs: [
          "If it's convenient, group items by type, such as brush in one place and household items in another. Mark anything you want to keep, and tell us about soft or uneven ground, low gates or overhanging branches. Pets and livestock should be kept clear of the work area.",
        ],
      },
    ],
    glance: [
      "Free estimates; no obligation.",
      "Residential junk removal, yard debris, scrap metal and shed removal.",
      "Full or partial cleanouts, indoors and out.",
      "Owner-operated service from nearby Sarasota.",
      "Open Monday–Saturday, 8:00 AM–7:00 PM. Scheduling depends on availability.",
      "Describe driveway length, gates and where the material sits so we can plan access.",
    ],
    focusServices: [
      { slug: "yard-debris-removal", why: "Brush, branches and outdoor debris" },
      { slug: "light-demolition", why: "Shed removal and small demolition" },
      { slug: "scrap-metal-hauling", why: "Scrap metal pickup and hauling" },
      { slug: "junk-removal", why: "Household items and clutter" },
    ],
    faqs: [
      {
        q: "Do you serve Osprey, FL?",
        a: "Yes, Osprey is one of the communities we serve. Call (941) 914-1729 or send the form with your address so we can confirm availability.",
      },
      {
        q: "Can you handle a large yard cleanup in Osprey?",
        a: "We haul away yard debris and brush, though we don't remove trees. Describe the area and the amount of material and we'll give you a free estimate.",
      },
      {
        q: "Can I combine a yard cleanup with a shed removal?",
        a: "Often yes. Include both in your estimate request so we can price them as one project.",
      },
    ],
    nearby: ["nokomis", "venice", "siesta-key"],
    photo: "palmDebrisTrailer",
    indexable: true,
  },
  {
    slug: "north-port",
    name: "North Port",
    descriptor: "the large Sarasota County city southeast of Venice",
    keyword: "junk removal North Port FL",
    heroText:
      "Junk hauling, yard cleanups and property cleanouts for North Port homeowners and landowners. Locally owned, with free estimates.",
    seoTitle: "Junk Removal North Port, FL | Siesta Key Junkers",
    seoDescription:
      "Siesta Key Junkers provides junk removal, property cleanouts and yard debris hauling in North Port, FL. Call (941) 914-1729 for a free estimate.",
    h1: "Junk Removal & Property Cleanouts in North Port, FL",
    intro: [
      "North Port is a large Sarasota County city southeast of Venice, and we serve homeowners and property owners there. We haul away unwanted furniture, household clutter and yard debris.",
      "The city covers a lot of ground, with neighborhoods spread over a wide area. Because of that, we ask for the full address up front so we can confirm service, and so we can plan your visit around our schedule.",
    ],
    sections: [
      {
        heading: "Single-family homes and larger lots",
        paragraphs: [
          "Many North Port properties are single-family homes with garages and yards, so common requests include [[garage-cleanouts|garage cleanouts]], old furniture and appliance pickups, and [[yard-debris-removal|yard debris removal]] after a cleanup. If you've cleared land or an overgrown lot, describe what's there.",
        ],
      },
      {
        heading: "Move-ins, move-outs and investment properties",
        paragraphs: [
          "New owners and sellers often have leftover items to clear. If you own a home you rent out, or one you're preparing to sell, ask about a partial or full [[house-property-cleanouts|property cleanout]]. Tell us how to get in, and whether anyone will be on site.",
        ],
      },
      {
        heading: "Getting an estimate",
        paragraphs: [
          "Call (941) 914-1729 or use the form. Include your address, what needs to be removed and any access notes. For other questions, [[/contact|contact us]] and we'll respond during business hours.",
        ],
      },
      {
        heading: "Estimating from a distance",
        paragraphs: [
          "Send photos of the garage, yard or rooms in your request, along with a rough idea of quantity. That lets us give a realistic estimate and tell you what to expect before scheduling. The final price is confirmed once we understand the scope, and you're under no obligation to book.",
        ],
      },
    ],
    glance: [
      "Free estimates, no obligation.",
      "Residential junk removal, garage cleanouts, furniture and yard debris.",
      "Partial or full cleanouts for homes, rentals and sale prep.",
      "Owner-operated, with a Sarasota base.",
      "Open Monday–Saturday, 8:00 AM–7:00 PM; closed Sundays. Scheduling depends on availability.",
      "Provide your full address early so we can confirm service and plan the visit.",
    ],
    focusServices: [
      { slug: "junk-removal", why: "Furniture, clutter and bulky items" },
      { slug: "garage-cleanouts", why: "Garage and storage clutter" },
      { slug: "yard-debris-removal", why: "Cleanup debris and brush" },
      { slug: "house-property-cleanouts", why: "Move-outs, rentals and sale prep" },
    ],
    faqs: [
      {
        q: "Do you serve North Port?",
        a: "Yes, North Port is one of the communities we serve. Call (941) 914-1729 or send the form with your address so we can confirm availability for your location.",
      },
      {
        q: "Why do you need my full address?",
        a: "North Port covers a wide area, and availability depends on our schedule. Your address helps us confirm service and plan the visit.",
      },
      {
        q: "Can you remove debris from a cleared lot?",
        a: "We can haul away yard debris and brush. Describe how much there is and how we reach it, and we'll give you a free estimate. We don't remove trees.",
      },
    ],
    nearby: ["venice", "nokomis", "osprey"],
    photo: "metalPanelsTrailer",
    indexable: true,
  },
  {
    slug: "nokomis",
    name: "Nokomis",
    descriptor: "the small Gulf Coast community between Osprey and Venice",
    keyword: "junk removal Nokomis FL",
    heroText:
      "Single-room cleanouts, furniture removal and light hauling for Nokomis homes. Locally owned, with free estimates.",
    seoTitle: "Junk Removal Nokomis, FL | Siesta Key Junkers",
    seoDescription:
      "Siesta Key Junkers provides junk removal, furniture hauling and property cleanouts in Nokomis, FL. Call (941) 914-1729 for a free estimate.",
    h1: "Local Junk Removal & Cleanouts in Nokomis, FL",
    intro: [
      "Nokomis is a small Gulf Coast community in Sarasota County, between Osprey and Venice, and we serve homeowners there. Not every job is a full-house cleanout. Often it's a garage, a spare room, a lanai or a few large items.",
      "We're happy to take on smaller projects. If you're not sure how to describe yours, here's what helps.",
    ],
    sections: [
      {
        heading: "Describing a small job",
        paragraphs: [
          "Tell us the type of items, roughly how many, and where they are: garage, driveway, lanai or inside. A couple of photos can help, but aren't required. We'll let you know whether it's a partial cleanout or something larger, and give a free estimate before anything is booked.",
        ],
      },
      {
        heading: "What people commonly clear",
        paragraphs: [
          "Common requests are old couches and mattresses, appliances you've replaced, items stored in a [[garage-cleanouts|garage]], and worn outdoor furniture. Browse [[junk-removal|junk removal]] and [[furniture-appliance-removal|furniture and appliance removal]] to see what each covers.",
        ],
      },
      {
        heading: "Second homes and seasonal properties",
        paragraphs: [
          "If you own a second home or a property you don't visit often, tell us who can provide access and when. For yards and outdoor debris, see [[yard-debris-removal|yard debris removal]]. If your property has narrow access or limited parking, mention that too.",
        ],
      },
      {
        heading: "Partial versus full cleanouts",
        paragraphs: [
          "A partial cleanout removes specific items or a single area, such as a garage corner or one bedroom. A full cleanout clears an entire space or property. If you're between the two, describe your goal, and we'll recommend the simplest scope that gets the job done.",
        ],
      },
    ],
    glance: [
      "Free estimates, and small jobs are welcome.",
      "Residential junk removal, furniture and appliance hauling, garage clutter.",
      "Partial cleanouts of a room, garage or lanai, or a larger project.",
      "Owner-operated by a local business in nearby Sarasota.",
      "Open Monday–Saturday, 8:00 AM–7:00 PM. Scheduling depends on availability.",
      "Send what, where and how many; photos are optional but helpful.",
    ],
    focusServices: [
      { slug: "junk-removal", why: "Household items and bulky pickups" },
      { slug: "furniture-appliance-removal", why: "Couches, mattresses and appliances" },
      { slug: "garage-cleanouts", why: "Garages and storage rooms" },
      { slug: "yard-debris-removal", why: "Outdoor and yard debris" },
    ],
    faqs: [
      {
        q: "Do you serve Nokomis, FL?",
        a: "Yes, Nokomis is one of the communities we serve. Call (941) 914-1729 or send the form with your address and we'll confirm availability.",
      },
      {
        q: "Do you take small jobs?",
        a: "Yes. Send us what you have, even if it's a few items, and we'll quote a free estimate. Scope and access determine pricing.",
      },
      {
        q: "What items can you haul away?",
        a: "Furniture, mattresses, appliances, household clutter, yard debris and similar items. If you're unsure about a specific item, ask when you request an estimate.",
      },
    ],
    nearby: ["osprey", "venice", "north-port"],
    photo: "salonChairsInterior",
    indexable: true,
  },
  {
    slug: "longboat-key",
    name: "Longboat Key",
    descriptor: "the barrier island spanning Manatee and Sarasota counties",
    keyword: "junk removal Longboat Key FL",
    heroText:
      "Furniture removal, renovation cleanup and property cleanouts for Longboat Key condos and homes. Locally owned, with free estimates.",
    seoTitle: "Junk Removal Longboat Key, FL | Siesta Key Junkers",
    seoDescription:
      "Siesta Key Junkers provides junk removal, furniture hauling and property cleanouts on Longboat Key, FL. Call (941) 914-1729 for a free estimate.",
    h1: "Junk Removal & Cleanouts on Longboat Key, FL",
    intro: [
      "Longboat Key is a barrier island that spans Manatee and Sarasota counties, and it's one of the communities we serve. We haul away unwanted furniture, clutter and project leftovers for homeowners, condo owners and property managers.",
      "Many properties on the island are condominiums, seasonal residences or rentals. Owners aren't always on-site, and buildings often have their own access arrangements, so a bit of coordination up front goes a long way.",
    ],
    sections: [
      {
        heading: "Condos, gates and property managers",
        paragraphs: [
          "Condo buildings and gated communities may require approval, scheduled windows or elevator reservations for moving items. We don't know the rules of any particular building, so ask your association or manager, and give us the details when you request an estimate.",
        ],
      },
      {
        heading: "Seasonal owners and remote coordination",
        paragraphs: [
          "If you're away, we can work out access by phone with you or your manager. Tell us who can let us in, which unit or room has the items, and the best days. A partial or full [[house-property-cleanouts|property cleanout]] can fit an end-of-season or sale-prep schedule.",
        ],
      },
      {
        heading: "Furniture replacement and renovation leftovers",
        paragraphs: [
          "People refresh furnishings often, so [[furniture-appliance-removal|furniture and appliance removal]] is a common request. If a remodel leaves behind a small non-structural teardown, ask about [[light-demolition|light demolition]]. We don't handle structural work.",
        ],
      },
      {
        heading: "What to expect from a condo pickup",
        paragraphs: [
          "Furniture, mattresses, appliances and boxes are the most common items. Large pieces take longer if they must go through stairs or a lobby, so tell us the route. Ask your building whether floor or elevator protection is required, and let us know so we arrive prepared.",
        ],
      },
    ],
    glance: [
      "Free estimates with no obligation.",
      "Residential junk removal, furniture hauling and property cleanouts.",
      "Partial cleanouts of a unit or room, or a full property cleanout.",
      "Owner-operated, based in Sarasota.",
      "Open Monday–Saturday, 8:00 AM–7:00 PM. Scheduling depends on availability.",
      "Share elevator, gate, parking and approval requirements so we can plan access.",
    ],
    focusServices: [
      { slug: "furniture-appliance-removal", why: "Replaced furniture and appliances" },
      { slug: "house-property-cleanouts", why: "End-of-season and sale-prep cleanouts" },
      { slug: "light-demolition", why: "Small non-structural teardown" },
      { slug: "junk-removal", why: "General hauling for condos and homes" },
    ],
    faqs: [
      {
        q: "Do you provide junk removal on Longboat Key?",
        a: "Yes. Longboat Key is one of the communities we serve. Call (941) 914-1729 or send the form with your address to confirm availability.",
      },
      {
        q: "Can you coordinate with my condo association or manager?",
        a: "We can work around the access details you give us, such as elevator windows or gate procedures. Get any approval your building requires, and share it with us.",
      },
      {
        q: "Can you handle items if I'm not on the island?",
        a: "Often. Arrange access with us by phone, tell us who will meet us, and we'll confirm the time before the visit.",
      },
    ],
    nearby: ["siesta-key", "bradenton", "lakewood-ranch"],
    photo: "salonChairsPickup",
    indexable: true,
  },
];

export function getAreaPage(slug: string) {
  return areaPages.find((a) => a.slug === slug);
}

/** Dedicated page for a community name from `serviceAreas`, if one exists. */
export function areaPageForName(name: string) {
  return areaPages.find((a) => a.name === name && a.indexable);
}
