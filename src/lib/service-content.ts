// Long-form content for the nine service pages.
//
// Rules for everything in this file:
//  - Only describe services the business actually offers (see services.ts).
//  - No licensing, insurance, pricing, guarantees, recycling/donation outcomes,
//    same-day/emergency availability, or project history.
//  - Where a limit matters (hoarding, demolition, yard debris), say plainly what
//    the service is NOT, rather than implying extra capabilities.
//
// Inline links: write [[service-slug|anchor text]] or [[/path|anchor text]] in any
// paragraph/bullet/FAQ answer; <RichText> turns them into internal links.

import type { ServiceSlug } from "./service-slugs";

export interface ContentSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface ServiceContent {
  /** Primary search intent this page targets (documentation only). */
  keyword: string;
  h1: string;
  intro: string[];
  sections: ContentSection[];
  faqs: { q: string; a: string }[];
  /** Service-specific estimate form heading / description. */
  estimateHeading: string;
  estimateText: string;
  /** Services shown in the "related" block, with a one-line reason to visit. */
  related: { slug: ServiceSlug; why: string }[];
}

export const serviceContent: Record<ServiceSlug, ServiceContent> = {
  "junk-removal": {
    keyword: "residential junk hauling Sarasota",
    h1: "Residential Junk Hauling in Sarasota, FL",
    intro: [
      "Siesta Key Junkers hauls away the household items, clutter, and bulky pieces you no longer want. We do the lifting, loading, and hauling, so you don't have to rent a truck, make repeated dump runs, or carry heavy items down the stairs yourself.",
      "Residential junk hauling covers a wide range of jobs, from a single old couch to a garage, spare room, or storage area full of items. If you're not sure whether something qualifies, describe it in your estimate request and we'll let you know.",
    ],
    sections: [
      {
        heading: "What residential junk removal includes",
        paragraphs: [
          "You point out what needs to go and we handle the rest: carrying items out, loading them, and hauling them away. The items can be inside the home, in a garage or shed, on a patio, or already stacked outside.",
        ],
        bullets: [
          "Household clutter and miscellaneous items",
          "Furniture, mattresses, and other bulky items",
          "Old appliances",
          "Boxes, bags, and general household junk",
          "Single-item pickups through larger loads",
        ],
      },
      {
        heading: "Common reasons people call",
        paragraphs: [
          "Most junk removal requests start with a practical problem: something is too heavy or awkward to move alone, or there's simply more to get rid of than a car or a trip to the dump can handle.",
        ],
        bullets: [
          "Moving out or downsizing and not taking everything along",
          "Replacing furniture and needing the old pieces gone",
          "Clearing a garage, spare room, attic, or storage area",
          "Leftover items after a home project",
          "A single item, like an old couch or appliance, that is difficult to move",
        ],
      },
      {
        heading: "How junk removal estimates are determined",
        paragraphs: [
          "Estimates are based on what we're hauling and how much work it takes to get it out. A few things matter most:",
        ],
        bullets: [
          "Type of items: bulky furniture and appliances take different effort than boxes and bags.",
          "Volume: anything from one item to a full load.",
          "Accessibility: stairs, long carries, tight spaces, and whether items are inside or already outside.",
          "Project scope: a one-time pickup versus part of a larger [[house-property-cleanouts|property cleanout]].",
        ],
      },
      {
        heading: "Pickup logistics and preparation",
        paragraphs: [
          "You generally don't need to move anything yourself. When you request your estimate, tell us where the items are and mention anything that affects access, such as stairs, a gate, limited parking, or a condo or community with its own rules for moving items. If some things in the same area should stay, set them aside or point them out before we start.",
          "We schedule work Monday through Saturday, 8:00 AM to 7:00 PM. Share your timeline when you contact us and we'll go over scheduling options with the estimate.",
        ],
      },
      {
        heading: "Related junk removal services",
        paragraphs: [
          "Many hauling jobs overlap with other work. If the main item is a couch, mattress, or appliance, see [[furniture-appliance-removal|furniture and appliance removal]]. For a packed garage, see [[garage-cleanouts|garage cleanouts]]. If you're clearing several rooms or an entire home, [[house-property-cleanouts|house and property cleanouts]] covers larger projects.",
        ],
      },
    ],
    faqs: [
      {
        q: "What kinds of junk can you remove?",
        a: "We remove unwanted furniture, mattresses, appliances, household clutter, scrap metal, yard debris, and many other items. If something is unusual, such as paint, chemicals, or other materials that may need special handling, ask us when you request your estimate so we can confirm whether we can take it.",
      },
      {
        q: "Do I need to move the items outside first?",
        a: "No. We can carry items out from inside the home, a garage, or other areas. Describe where everything is located and mention stairs or tight access so we can plan for it.",
      },
      {
        q: "How much does junk removal cost in Sarasota?",
        a: "It depends on the type of items, how much there is, how easy it is to reach, and the overall scope of the job. We provide free estimates so you know what to expect before scheduling.",
      },
      {
        q: "Can you pick up just one item?",
        a: "Yes. Single-item pickups, like one couch, mattress, or appliance, are common. Larger loads and full cleanouts are available too.",
      },
      {
        q: "What are your hours, and how do I schedule a pickup?",
        a: "We work Monday through Saturday from 8:00 AM to 7:00 PM and are closed on Sundays. Call (941) 914-1729 or send the estimate form, and we'll discuss your project, pricing, and scheduling.",
      },
    ],
    estimateHeading: "Get a free junk removal estimate",
    estimateText:
      "Tell us what needs to go, where it is, and anything that affects access. We'll follow up with next steps — no obligation.",
    related: [
      {
        slug: "furniture-appliance-removal",
        why: "Couches, mattresses, appliances, and other bulky pieces",
      },
      { slug: "garage-cleanouts", why: "Clear out a garage full of boxes and old equipment" },
      { slug: "house-property-cleanouts", why: "Multi-room and whole-property projects" },
    ],
  },

  "house-property-cleanouts": {
    keyword: "house cleanouts Sarasota FL",
    h1: "House & Property Cleanouts in Sarasota, FL",
    intro: [
      "A cleanout can mean emptying a few rooms or clearing an entire property. Siesta Key Junkers removes unwanted belongings, furniture, and household items and hauls them away, so the property is ready for whatever comes next: a move, a sale, a renovation, or simply a lot less to manage.",
      "We offer both full and partial cleanouts for homeowners and property owners in Sarasota and nearby communities.",
    ],
    sections: [
      {
        heading: "Single-room projects vs. whole-property cleanouts",
        paragraphs: [
          "A single-room cleanout, such as a spare bedroom, attic, or storage room, mostly comes down to how much is in the space and how easy it is to carry out. A whole-property cleanout involves several rooms, sometimes multiple floors and outdoor areas, and can take more than one load.",
          "Either way, tell us which rooms and areas are involved. That is the biggest factor in giving you a useful estimate.",
        ],
      },
      {
        heading: "When people request a cleanout",
        bullets: [
          "Moving or downsizing, and not taking everything along",
          "Preparing a home or property for sale or its next use",
          "Clearing out belongings that no one wants to keep",
          "Making room before a renovation or repair begins",
          "Dealing with a build-up of items in several rooms at once",
        ],
      },
      {
        heading: "What we remove",
        paragraphs: [
          "Our work is removal and hauling. You decide what stays, and we haul away what doesn't.",
        ],
        bullets: [
          "Furniture, mattresses, and household items",
          "Appliances and other bulky pieces",
          "Boxes, clutter, and miscellaneous belongings",
          "Items stored in garages, sheds, and outdoor areas",
          "Related debris, including [[yard-debris-removal|yard debris]] if the project includes the yard",
        ],
      },
      {
        heading: "How cleanout estimates are determined",
        bullets: [
          "Number of rooms and areas included",
          "Amount and type of items, including large furniture and appliances",
          "Access: stairs, long carries, and parking close to the entrance",
          "Whether items are already grouped or need to be gathered from around the property",
        ],
        paragraphs: [
          "Estimates are free. Please share an honest description of the property, even if it's a work in progress.",
        ],
      },
      {
        heading: "Planning your cleanout",
        paragraphs: [
          "Before the work begins, go through the property and set aside anything you plan to keep, especially documents, valuables, and sentimental items. If several people are involved, agree ahead of time on who makes the final call about what stays.",
          "If you have a deadline, such as a move-out date or a closing date, mention it when you request your estimate so we can discuss scheduling. We work Monday through Saturday, 8:00 AM to 7:00 PM.",
        ],
      },
      {
        heading: "Related cleanout services",
        paragraphs: [
          "Many cleanouts include a packed garage, which we cover in more detail under [[garage-cleanouts|garage cleanouts]]. Heavy pieces can be handled as part of [[furniture-appliance-removal|furniture and appliance removal]]. For homes where belongings have built up over time, see [[hoarding-cleanouts|hoarding cleanouts]]. For smaller jobs that don't need a full cleanout, [[junk-removal|junk removal]] may be all you need.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you clear out just part of a property?",
        a: "Yes. We do partial cleanouts, such as a few rooms, a garage, or one floor, as well as full property cleanouts. Tell us which areas are included when you request an estimate.",
      },
      {
        q: "How do I get a price for a cleanout?",
        a: "Request a free estimate and describe the property: the rooms involved, how full they are, and any access issues like stairs. Pricing depends on the amount and type of material, accessibility, and the scope of the project.",
      },
      {
        q: "Do I need to be there during the cleanout?",
        a: "It helps to have you, or someone you trust, available to show us what stays and what goes. If that isn't possible, talk to us ahead of time about how to handle it.",
      },
      {
        q: "Can you also clear the garage and yard?",
        a: "Yes. We can include a garage, shed, or yard debris in the same project. List everything you want cleared so it's covered in your estimate.",
      },
      {
        q: "Do you clean or repair the property after the cleanout?",
        a: "No. Our work is removing and hauling away belongings and debris. If you're preparing a property for sale or a new occupant, plan on any cleaning or repairs separately.",
      },
    ],
    estimateHeading: "Request a free cleanout estimate",
    estimateText:
      "Tell us about the property, the rooms or areas involved, and any deadline. We'll follow up with next steps — no obligation.",
    related: [
      { slug: "garage-cleanouts", why: "Boxes, old equipment, and stored items" },
      { slug: "furniture-appliance-removal", why: "Large furniture and appliances" },
      { slug: "hoarding-cleanouts", why: "Homes with a significant build-up of belongings" },
    ],
  },

  "hoarding-cleanouts": {
    keyword: "hoarding cleanout services Sarasota",
    h1: "Hoarding Cleanout Services in Sarasota, FL",
    intro: [
      "Asking for help with a home that has become overfilled isn't easy. We treat these projects with patience and respect, and without judgment. Siesta Key Junkers helps clear heavily cluttered homes by removing belongings and hauling them away, at a pace that works for you and your family.",
      "As an owner-operated business, you talk directly with the owner, Cameron Hamilton, about your situation and what you want the project to look like.",
    ],
    sections: [
      {
        heading: "What we do, and what we don't",
        paragraphs: [
          "Our role is removal and hauling: carrying out belongings and clutter and taking them away. We don't provide counseling or mental health services, and we are not a biohazard or specialized remediation company.",
          "If the home has conditions beyond clutter, such as mold, pests, or biological contamination, tell us when you contact us so we can talk it through. Those situations may need a specialist in addition to a cleanout.",
        ],
      },
      {
        heading: "You stay in control of what stays",
        paragraphs: [
          "A cleanout goes best when the person who lives in the home is part of it. You decide what is kept and what goes, and we work around those decisions. Items that need to stay can be set aside or pointed out as we go.",
        ],
        bullets: [
          "Whole-house or room-by-room cleanouts",
          "Starting with the areas that matter most, such as a path through the home, a bedroom, or the kitchen",
          "Taking a project in stages rather than all at once",
        ],
      },
      {
        heading: "Working with family members",
        paragraphs: [
          "Family members often make the first call on behalf of a loved one. That's fine. We recommend that the homeowner be part of the conversation, and that everyone agree before the work begins on what will be kept. We're happy to talk through the project with whoever is coordinating.",
        ],
      },
      {
        heading: "Privacy and discretion",
        paragraphs: [
          "Your project is your business. We don't judge the condition of a home, and we treat your project as private. If you have preferences about timing or how the day will go, tell us when you request your estimate and we'll discuss what we can accommodate.",
        ],
      },
      {
        heading: "How hoarding cleanout estimates are determined",
        bullets: [
          "Size of the home and number of rooms involved",
          "How much material needs to go, which may mean multiple loads",
          "Access, including narrow walkways, stairs, and blocked doorways",
          "Whether the work will be done all at once or in stages",
        ],
        paragraphs: [
          "Many people find it easiest to talk by phone first. Call (941) 914-1729 or send the estimate form with as much as you're comfortable sharing.",
        ],
      },
      {
        heading: "Related services",
        paragraphs: [
          "Once clutter is cleared, you may also want [[house-property-cleanouts|house and property cleanouts]] for other rooms, [[furniture-appliance-removal|furniture and appliance removal]] for large pieces, or [[junk-removal|junk removal]] for items outside the home.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will you judge the condition of my home?",
        a: "No. We approach every cleanout with respect and without judgment. We're here to help you clear the space.",
      },
      {
        q: "Can a family member request the cleanout for a loved one?",
        a: "Yes. Call or send an estimate request and tell us about the situation. We recommend that the homeowner be involved in decisions about what stays, and we'll talk through next steps with whoever is coordinating.",
      },
      {
        q: "Do I have to part with everything?",
        a: "No. You decide what stays. We remove what you've chosen to let go of, and we can work room by room or in stages.",
      },
      {
        q: "Do you handle biohazards or unsafe conditions?",
        a: "Our work is removal and hauling of belongings and clutter. We are not a biohazard remediation service. If the home has mold, pests, or contamination, tell us up front so we can discuss what's appropriate.",
      },
      {
        q: "Can the cleanout be done in stages?",
        a: "Yes. Many projects start with one room or one area. Let us know what you'd like to begin with when you request your estimate.",
      },
    ],
    estimateHeading: "Request a private, no-obligation estimate",
    estimateText:
      "Share as much or as little as you're comfortable with. We'll follow up to talk through your project at your pace.",
    related: [
      { slug: "house-property-cleanouts", why: "Full or partial cleanouts for other rooms" },
      { slug: "furniture-appliance-removal", why: "Large furniture and appliances" },
      { slug: "junk-removal", why: "General hauling for smaller loads" },
    ],
  },

  "garage-cleanouts": {
    keyword: "garage cleanout Sarasota",
    h1: "Garage Cleanouts in Sarasota, FL",
    intro: [
      'Garages collect things: boxes you never unpacked, furniture that no longer fits the house, old equipment, and items that were "temporarily" stored years ago. Siesta Key Junkers clears them out and hauls them away so the garage can be used for parking, a workshop, or storage again.',
      "We handle full garage cleanouts and partial ones, where only specific items need to go.",
    ],
    sections: [
      {
        heading: "Full and partial garage cleanouts",
        paragraphs: [
          "In a full cleanout, nearly everything comes out of the garage and goes away, or the keepers are set aside. A partial cleanout removes only specific items, such as an old sofa, a stack of boxes, or broken equipment, while the rest stays in place. Tell us which you need when you request an estimate.",
        ],
      },
      {
        heading: "What typically comes out of a garage",
        bullets: [
          "Boxes, bins, and bags of stored items",
          "Old furniture, mattresses, and household items",
          "Old equipment and other bulky items",
          "Spare or broken appliances",
          "Leftover materials and general clutter",
        ],
        paragraphs: [
          "Garages sometimes include paint, oil, or chemicals. Mention these when you request your estimate so we can confirm whether we can take them.",
        ],
      },
      {
        heading: "Deciding what stays and what goes",
        paragraphs: [
          "You don't have to sort everything before we arrive, but a little sorting makes the job faster and the estimate more accurate. A simple method:",
        ],
        bullets: [
          "Pick a spot, such as one side of the garage or part of the driveway, for items you are keeping.",
          "Set aside anything you're unsure about and decide on it before we load.",
          "Everything else is a haul-away. Point us to it, or tell us what stays and we'll take the rest.",
        ],
      },
      {
        heading: "How garage cleanout estimates are determined",
        bullets: [
          "How full the garage is and how much needs to go",
          "Size and heavy items, such as furniture, equipment, and appliances",
          "How easy it is to reach the items and carry them to the truck",
          "Whether the project includes items beyond the garage",
        ],
      },
      {
        heading: "Preparing for the day",
        paragraphs: [
          "Move vehicles out of the garage and the driveway if you can, and make sure we can open the garage door. Let us know about gates, parking, or community rules when you request your estimate. We schedule Monday through Saturday, 8:00 AM to 7:00 PM.",
        ],
      },
      {
        heading: "Related services",
        paragraphs: [
          "If the garage is just one part of a bigger project, see [[house-property-cleanouts|house and property cleanouts]]. For a few oversized items, [[furniture-appliance-removal|furniture and appliance removal]] or general [[junk-removal|junk removal]] may be all you need.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to sort everything first?",
        a: "No. Show us what stays and we'll haul the rest. Setting your keepers aside before we arrive does make the job go faster.",
      },
      {
        q: "Can you clear an entire garage?",
        a: "Yes. We can clear a full garage or remove only the items you no longer want. Describe the garage when you request your estimate.",
      },
      {
        q: "Can you take paint, oil, or chemicals from the garage?",
        a: "Those materials may need special handling. List them in your estimate request so we can confirm whether we can take them.",
      },
      {
        q: "What if the garage is very full?",
        a: "Full garages are common. A packed garage may mean more than one load, which we'll factor into your estimate. The more you can tell us about what's in there, the better.",
      },
      {
        q: "Can you also remove items from the rest of the house?",
        a: "Yes. Let us know everything you want removed and we'll include it in a single estimate.",
      },
    ],
    estimateHeading: "Get a free garage cleanout estimate",
    estimateText:
      "Tell us how full the garage is and what you'd like to keep. We'll follow up with next steps — no obligation.",
    related: [
      { slug: "junk-removal", why: "Hauling for general clutter and loose items" },
      { slug: "furniture-appliance-removal", why: "Old furniture and spare appliances" },
      { slug: "house-property-cleanouts", why: "When the garage is part of a bigger project" },
    ],
  },

  "furniture-appliance-removal": {
    keyword: "furniture removal Sarasota FL",
    h1: "Furniture Removal & Appliance Hauling in Sarasota, FL",
    intro: [
      "Bulky furniture and old appliances are hard to move and harder to get rid of. Siesta Key Junkers carries them out and hauls them away, whether that's one couch or the contents of an entire house.",
      "You don't need to disassemble, carry, or load anything. Tell us what's going, and we handle the heavy part.",
    ],
    sections: [
      {
        heading: "What we remove",
        bullets: [
          "Couches, sofas, sectionals, and loveseats",
          "Mattresses, box springs, and bed frames",
          "Dressers, cabinets, tables, and chairs",
          "Office and salon furniture",
          "Appliances such as refrigerators, washers, dryers, and similar bulky items",
        ],
      },
      {
        heading: "Single items and larger furniture projects",
        paragraphs: [
          "Plenty of customers need just one thing gone: a worn-out couch, a mattress that was replaced, or a refrigerator that was swapped out. Others are clearing many pieces at once, such as when moving out, replacing furniture throughout a home, or clearing out a room. Both are fine. If furniture is part of a bigger project, we can include it in a [[house-property-cleanouts|property cleanout]].",
        ],
      },
      {
        heading: "A note on appliances",
        paragraphs: [
          "If an appliance is still installed or connected, mention that when you request your estimate so we can discuss the details before the day. Our work is hauling the appliance away.",
        ],
      },
      {
        heading: "Access, stairs, and buildings",
        paragraphs: [
          "Tell us where the items are: first floor, upstairs, in a garage, or in a condo or apartment. If the building has rules about moving items or elevator use, check with the property manager or association before the day and let us know about any scheduling or access requirements.",
        ],
      },
      {
        heading: "How furniture and appliance removal estimates are determined",
        bullets: [
          "Number and size of the pieces",
          "Weight and how difficult each item is to move",
          "Stairs, tight doorways, and distance from the item to the truck",
          "Whether other items need to be removed at the same time",
        ],
        paragraphs: [
          "Estimates are free. A quick list of what you have is usually enough to start.",
        ],
      },
      {
        heading: "Related services",
        paragraphs: [
          "If the pieces are part of a packed garage, see [[garage-cleanouts|garage cleanouts]]. For loose clutter alongside the furniture, our general [[junk-removal|junk removal]] covers the rest. [[scrap-metal-hauling|Scrap metal pickup]] may be a fit for metal items that aren't household appliances.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you remove a single piece of furniture?",
        a: "Yes. Whether it's one couch or a houseful of furniture, tell us what you need removed and we'll provide a free estimate.",
      },
      {
        q: "Can you take mattresses and box springs?",
        a: "Yes. Mattresses, box springs, and bed frames are common requests. Include them in your estimate request.",
      },
      {
        q: "Can you remove old appliances?",
        a: "Yes, we haul away unwanted appliances. Tell us what you have and whether it's still installed so we can confirm the details with you.",
      },
      {
        q: "Do you remove furniture from upstairs or from a condo?",
        a: "Yes, we can remove items from upper floors and multi-unit buildings. Tell us about stairs, elevators, and any building rules so we can plan ahead.",
      },
      {
        q: "Do I need to take furniture apart first?",
        a: "Usually not. Let us know if an item is built-in or attached to a wall or floor, so we can talk through it before the day.",
      },
    ],
    estimateHeading: "Get a free furniture removal estimate",
    estimateText:
      "List the pieces you want gone and where they are. We'll follow up with next steps — no obligation.",
    related: [
      { slug: "junk-removal", why: "General hauling for clutter and loose items" },
      { slug: "garage-cleanouts", why: "Furniture and equipment stored in a garage" },
      { slug: "scrap-metal-hauling", why: "Metal items and general hauling" },
    ],
  },

  "light-demolition": {
    keyword: "shed removal and light demolition Sarasota",
    h1: "Shed Removal & Light Demolition in Sarasota, FL",
    intro: [
      "Some projects aren't a pickup, but they aren't a construction job either. Siesta Key Junkers handles small demolition and removal work, such as taking down an old shed or removing a hot tub or jacuzzi, and hauls away the debris.",
      "The goal is simple: take it down, haul it off, and leave you with the space cleared.",
    ],
    sections: [
      {
        heading: "What light demolition means",
        paragraphs: [
          "Light demolition is small-scale, non-structural removal. It's the work of taking apart a standalone structure or fixture and getting rid of it.",
        ],
        bullets: [
          "Shed removal, including hauling away the debris",
          "Hot tub and jacuzzi removal",
          "Other small structures and similar removal projects",
        ],
      },
      {
        heading: "What light demolition is not",
        paragraphs: [
          "Light demolition is not structural demolition. We don't take down houses, additions, or load-bearing walls, and we don't offer electrical, plumbing, or structural work. Anything connected to power, gas, or water must be disconnected by a qualified professional before removal.",
          "If you're not sure whether your project qualifies, describe it when you request your estimate and we'll tell you whether it's a fit.",
        ],
      },
      {
        heading: "Debris hauling is part of the job",
        paragraphs: [
          "Taking something apart creates a lot of material. We haul it away as part of the project, so you aren't left with a pile in the yard. If the shed has contents, such as old furniture, boxes, or equipment, those can be cleared too through [[junk-removal|junk removal]].",
        ],
      },
      {
        heading: "How light demolition estimates are determined",
        bullets: [
          "Size and type of structure, and what it's built from",
          "Amount of debris that will be hauled away",
          "Access to the structure, such as a gate, a narrow yard, or limited space for equipment",
          "Whether the structure sits on a concrete slab or other foundation: let us know so we can tell you whether that is part of the job",
          "Whether the structure has contents that need to be removed first",
        ],
      },
      {
        heading: "Permits and approvals",
        paragraphs: [
          "Depending on your property and the type of project, permits or homeowners association approval may apply. If you're unsure, check with your local building department or your HOA before scheduling.",
        ],
      },
      {
        heading: "Related services",
        paragraphs: [
          "Once the structure is gone, the area may need other work. [[yard-debris-removal|Yard debris removal]] helps clear the site, [[scrap-metal-hauling|scrap metal and hauling]] covers metal and leftover material, and [[junk-removal|junk removal]] handles anything that was stored inside.",
        ],
      },
    ],
    faqs: [
      {
        q: "What counts as light demolition?",
        a: "Small, non-structural removal projects such as unwanted sheds, hot tubs, jacuzzis, and similar structures. Describe your project and we'll let you know if it's a fit.",
      },
      {
        q: "Do you haul away the debris?",
        a: "Yes. Removal and hauling go together, and we'll discuss the details when we provide your estimate.",
      },
      {
        q: "Can you remove a hot tub or jacuzzi?",
        a: "Yes. If it's wired or plumbed, it needs to be disconnected by a qualified professional before removal. Tell us about the setup when you request an estimate.",
      },
      {
        q: "Do you do structural demolition or work on electrical and plumbing?",
        a: "No. Our light demolition work is small-scale and non-structural. Projects involving structural, electrical, or plumbing work are outside what we do.",
      },
      {
        q: "Do I need a permit to remove a shed?",
        a: "It depends on your property and the project. Check with your local building department or HOA if you're not sure.",
      },
    ],
    estimateHeading: "Get a free shed removal or light demolition estimate",
    estimateText:
      "Describe the structure, its size, and how to get to it. We'll follow up with next steps — no obligation.",
    related: [
      { slug: "junk-removal", why: "Contents and leftover household items" },
      { slug: "yard-debris-removal", why: "Clearing the area afterward" },
      { slug: "scrap-metal-hauling", why: "Metal and general debris hauling" },
    ],
  },

  "yard-debris-removal": {
    keyword: "yard waste and debris removal Sarasota",
    h1: "Yard Waste & Debris Removal in Sarasota, FL",
    intro: [
      "Yard cleanup creates piles fast: branches, brush, palm fronds, and other vegetation that has nowhere to go. Siesta Key Junkers hauls yard waste and outdoor debris away, so you don't have to make repeated dump runs or let it sit at the curb.",
      "It's a straightforward hauling service for homeowners and property owners in Sarasota and nearby communities.",
    ],
    sections: [
      {
        heading: "What we haul",
        bullets: [
          "Branches and brush",
          "Palm fronds, clippings, and other vegetation",
          "Piles of yard waste from your own cleanup",
          "Other unwanted outdoor debris",
        ],
      },
      {
        heading: "What yard debris removal is not",
        paragraphs: [
          "This is a hauling service. We don't remove trees or cut large limbs. If a tree needs to come down or limbs need to be cut, a tree service handles that; once the cutting is done, we can haul away the debris. We also don't offer specialized storm cleanup.",
        ],
      },
      {
        heading: "Common situations",
        bullets: [
          "You've cleared overgrown areas and have a large pile to get rid of",
          "A trimming or yard project left debris behind",
          "You're preparing a yard for [[landscaping-services|mulch or shell rock installation]]",
          "Yard debris is one part of a bigger [[house-property-cleanouts|property cleanout]]",
        ],
      },
      {
        heading: "How yard debris removal estimates are determined",
        bullets: [
          "Volume: how large the pile or area is",
          "Type of material: branches and brush are different from heavy material like soil, rock, or sod, so mention those if you have them",
          "Access: gates, side yards, long carries, and distance from the debris to the truck",
          "Whether it's loose, piled, or bagged",
        ],
      },
      {
        heading: "Preparing for removal",
        paragraphs: [
          "Moving debris to one accessible spot, such as the driveway or curb, can simplify the job, but it isn't required. Tell us where everything is, including the back yard or side of the house, and mention gates or tight access in your estimate request. We schedule work Monday through Saturday, 8:00 AM to 7:00 PM.",
        ],
      },
      {
        heading: "Combining services",
        paragraphs: [
          "Yard cleanups often overlap with other jobs. Combine yard debris with [[junk-removal|junk removal]] for old items in the yard, [[light-demolition|shed removal]], or [[scrap-metal-hauling|general hauling]] for materials and metal. List everything in one request and we'll include it in a single estimate.",
        ],
      },
    ],
    faqs: [
      {
        q: "What yard debris can you remove?",
        a: "We remove branches, brush, palm fronds, yard waste, and other unwanted outdoor debris. Contact us with the details and we'll confirm what we can take.",
      },
      {
        q: "Do I need to bag or bundle the debris?",
        a: "Not necessarily. Loose piles are fine. Piling debris in one accessible spot can simplify things. Tell us what you have and where it is.",
      },
      {
        q: "Do you remove trees or cut limbs?",
        a: "No. We haul away debris; we don't remove trees or do tree cutting. We can haul away the debris once the cutting has been done.",
      },
      {
        q: "Can you take soil, rock, or sod?",
        a: "Heavy material is estimated differently. Mention it when you request your estimate and we'll confirm whether we can take it.",
      },
      {
        q: "Can you combine yard debris removal with other services?",
        a: "Yes. List everything you need done and we'll include it in your estimate, including [[junk-removal|junk removal]] or [[landscaping-services|mulch installation]].",
      },
    ],
    estimateHeading: "Get a free yard debris removal estimate",
    estimateText:
      "Tell us what's in the yard and how to reach it. We'll follow up with next steps — no obligation.",
    related: [
      { slug: "landscaping-services", why: "Mulch and shell rock once the area is clear" },
      { slug: "scrap-metal-hauling", why: "General hauling for other materials" },
      { slug: "junk-removal", why: "Old items and household junk in the yard" },
    ],
  },

  "scrap-metal-hauling": {
    keyword: "scrap metal pickup Sarasota",
    h1: "Scrap Metal Pickup & Hauling in Sarasota, FL",
    intro: [
      "Old metal items pile up, and they're heavy, sharp, and awkward to move. Siesta Key Junkers picks up unwanted scrap metal and hauls it away, along with other materials and property debris that need to leave the property.",
      "It's a general hauling service for homeowners and property owners in Sarasota and surrounding communities.",
    ],
    sections: [
      {
        heading: "Scrap metal pickup",
        paragraphs: [
          "If you have unwanted metal items, such as old fixtures, metal furniture, or leftover scrap from a project, we can pick them up and haul them away. Describe what you have and roughly how much, and we'll confirm what we can take.",
        ],
      },
      {
        heading: "How scrap metal pickup is priced",
        paragraphs: [
          "Pickup is priced like our other services, based on the job. We don't promise free pickup, payment for scrap, or particular recycling outcomes. We'll go over pricing when we provide your free estimate.",
        ],
      },
      {
        heading: "General hauling and property debris",
        paragraphs: [
          "Hauling isn't limited to metal. We also take away leftover materials and debris from home projects, items that need to be moved off the property, and general unwanted materials that don't fit another category.",
        ],
        bullets: [
          "Leftover materials from a home project",
          "Property debris and unwanted materials",
          "Mixed loads that include metal and other items",
        ],
      },
      {
        heading: "How estimates are determined",
        bullets: [
          "Amount and type of material",
          "Weight and size of items, especially large metal pieces",
          "Where it's located and how easy it is to load",
          "Whether other items are included in the same load",
        ],
      },
      {
        heading: "Preparing for pickup",
        paragraphs: [
          "Grouping metal in one place makes loading easier, and handling large or sharp items carefully helps prevent injury. You don't have to move anything heavy yourself; tell us where it is. We schedule work Monday through Saturday, 8:00 AM to 7:00 PM.",
        ],
      },
      {
        heading: "Related services",
        paragraphs: [
          "Metal often comes out alongside other work. See [[light-demolition|shed removal and light demolition]] when a structure is coming down, [[furniture-appliance-removal|furniture and appliance removal]] for household items, and [[yard-debris-removal|yard debris removal]] for outdoor cleanup.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you pick up scrap metal?",
        a: "Yes. Contact us with details about what you have and how much, and we'll go over the next steps.",
      },
      {
        q: "Is scrap metal pickup free?",
        a: "Pricing depends on the amount, type, and accessibility of the material and the overall job. We provide free estimates, so you'll know what to expect before scheduling.",
      },
      {
        q: "What does general hauling include?",
        a: "General hauling means moving unwanted materials and property debris off your property. Tell us about your project and we'll provide a free estimate.",
      },
      {
        q: "Can you take large or heavy metal items?",
        a: "Often, yes, but describe the item and how it can be reached so we can confirm with you ahead of time.",
      },
      {
        q: "Can you combine scrap hauling with other work?",
        a: "Yes. List everything you need removed and we'll include it in a single estimate.",
      },
    ],
    estimateHeading: "Get a free scrap metal pickup estimate",
    estimateText:
      "Describe the metal or materials, how much there is, and where they are. We'll follow up with next steps — no obligation.",
    related: [
      { slug: "light-demolition", why: "Structures and debris from small demolition projects" },
      { slug: "furniture-appliance-removal", why: "Household furniture and appliances" },
      { slug: "yard-debris-removal", why: "Outdoor debris and vegetation" },
    ],
  },

  "landscaping-services": {
    keyword: "mulch and shell rock installation Sarasota",
    h1: "Mulch & Shell Rock Installation in Sarasota, FL",
    intro: [
      "In addition to junk removal, Siesta Key Junkers offers mulch installation, shell rock installation, and general landscaping help for homeowners who want to freshen up beds, borders, and outdoor areas.",
      "Our landscaping work is focused on these practical, hands-on jobs. We're not a full-service landscaping contractor, and we don't take on landscape design or large construction projects.",
    ],
    sections: [
      {
        heading: "Mulch installation",
        paragraphs: [
          "Fresh mulch refreshes landscape beds, borders, and areas around trees and shrubs. We install it where you want it, so you don't have to haul bags or spread it yourself.",
        ],
      },
      {
        heading: "Shell rock installation",
        paragraphs: [
          "Shell rock is a common choice in Florida for walkways, driveways, parking areas, and landscape beds. Tell us where you'd like it and roughly how large the area is, and we'll go over the details in your estimate.",
        ],
      },
      {
        heading: "General landscaping help",
        paragraphs: [
          "Smaller outdoor jobs sometimes need an extra pair of hands. If you have a project in mind, describe it when you request an estimate, and we'll let you know whether it's a fit.",
        ],
      },
      {
        heading: "Clear the area first",
        paragraphs: [
          "New mulch or shell rock goes down better on a clean site. If the area is overgrown or has debris, we can start with [[yard-debris-removal|yard debris removal]], and if old items or structures are in the way, [[junk-removal|junk removal]] and [[light-demolition|light demolition]] can clear them. Bundling these steps into one request keeps the project simple.",
        ],
      },
      {
        heading: "How landscaping estimates are determined",
        bullets: [
          "Size of the area, either approximate dimensions or square footage",
          "Material: mulch or shell rock, and how deep you'd like it",
          "Access for delivering and moving material, including gates, slopes, and distance",
          "Any preparation, such as clearing debris or old material",
        ],
        paragraphs: [
          "Estimates are free. If you're unsure how much material you need, tell us about the area and we'll help.",
        ],
      },
      {
        heading: "Preparing for installation",
        paragraphs: [
          "Mark anything you want us to avoid, such as plants, sprinkler heads, or edging, and move outdoor furniture or planters if possible. We schedule Monday through Saturday, 8:00 AM to 7:00 PM.",
        ],
      },
    ],
    faqs: [
      {
        q: "What landscaping services do you offer?",
        a: "We offer mulch installation, shell rock installation, and general landscaping assistance. Contact us with details about your property for a free estimate.",
      },
      {
        q: "Are you a full-service landscaping company?",
        a: "No. Our landscaping work is focused on mulch, shell rock, and general help, in addition to our junk removal and hauling services.",
      },
      {
        q: "Can you clear the area before installing mulch or shell rock?",
        a: "Yes. We also remove brush and yard debris. Tell us what the area needs and we'll include it in your estimate.",
      },
      {
        q: "How do I know how much material I need?",
        a: "Approximate dimensions or square footage of the area, plus the depth you'd like, are enough to start. Tell us what you know and we'll help you work it out.",
      },
      {
        q: "Should I choose mulch or shell rock?",
        a: "It depends on how you plan to use the area. Mulch is typically used for planting beds, and shell rock for pathways, driveways, and parking areas. Tell us about the space and we'll talk it through.",
      },
    ],
    estimateHeading: "Request a mulch or shell rock estimate",
    estimateText:
      "Tell us the area, the material you're considering, and any clearing that's needed. We'll follow up with next steps — no obligation.",
    related: [
      { slug: "yard-debris-removal", why: "Clear brush and debris before installation" },
      { slug: "junk-removal", why: "Remove old items and clutter from the area" },
      { slug: "light-demolition", why: "Remove an old shed or structure" },
    ],
  },
};

export function getServiceContent(slug: ServiceSlug) {
  return serviceContent[slug];
}
