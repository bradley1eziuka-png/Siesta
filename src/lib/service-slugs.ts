// Centralized slug type for the nine services — used by route typing and
// by the services data module so a mistyped slug fails typecheck.

export type ServiceSlug =
  | "junk-removal"
  | "house-property-cleanouts"
  | "hoarding-cleanouts"
  | "garage-cleanouts"
  | "furniture-appliance-removal"
  | "light-demolition"
  | "yard-debris-removal"
  | "scrap-metal-hauling"
  | "landscaping-services";
