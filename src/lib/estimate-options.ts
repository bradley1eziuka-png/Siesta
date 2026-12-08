// Values for the "Service Needed" dropdown on the estimate form. Service
// pages preselect one of these via `estimateValue` in services.ts.
export const estimateOptions = [
  "General Junk Removal",
  "House & Property Cleanout",
  "Garage Cleanout",
  "Hoarding Cleanout",
  "Furniture & Appliance Removal",
  "Light Demolition",
  "Shed Removal",
  "Jacuzzi Removal",
  "Scrap Metal Pickup",
  "Yard Debris Removal",
  "Hauling & Property Cleanup",
  "Landscaping Services",
  "Mulch Installation",
  "Shell Rock Installation",
  "Other / Not Sure",
] as const;

export type EstimateOption = (typeof estimateOptions)[number];
