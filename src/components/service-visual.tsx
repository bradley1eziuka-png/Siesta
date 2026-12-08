import {
  Trash2,
  Home,
  HeartHandshake,
  Warehouse,
  Sofa,
  Hammer,
  TreePine,
  Truck,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import { servicePhotos } from "@/lib/images";
import type { ServiceSlug } from "@/lib/service-slugs";

const serviceIcons: Record<ServiceSlug, LucideIcon> = {
  "junk-removal": Trash2,
  "house-property-cleanouts": Home,
  "hoarding-cleanouts": HeartHandshake,
  "garage-cleanouts": Warehouse,
  "furniture-appliance-removal": Sofa,
  "light-demolition": Hammer,
  "yard-debris-removal": TreePine,
  "scrap-metal-hauling": Truck,
  "landscaping-services": Sprout,
};

/**
 * Photo (authentic Siesta Key Junkers image) when one genuinely represents the
 * service; otherwise a branded icon panel. Never stock or other-brand imagery.
 * Fills its parent — the parent supplies the aspect ratio.
 */
export function ServiceVisual({
  slug,
  title,
  hoverZoom = true,
  eager = false,
  imgClassName = "",
}: {
  slug: ServiceSlug;
  title: string;
  hoverZoom?: boolean;
  eager?: boolean;
  imgClassName?: string;
}) {
  const entry = servicePhotos[slug];
  if (entry) {
    return (
      <img
        src={entry.photo.src}
        alt={entry.photo.alt}
        width={entry.photo.width}
        height={entry.photo.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={[
          "h-full w-full object-cover",
          entry.position,
          hoverZoom ? "transition-transform duration-700 group-hover:scale-105" : "",
          imgClassName,
        ].join(" ")}
      />
    );
  }
  const Icon = serviceIcons[slug];
  return (
    <div
      role="img"
      aria-label={`${title} icon`}
      className="relative grid h-full w-full place-items-center overflow-hidden bg-primary"
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-turquoise/15 blur-2xl" />
      <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-accent/15 blur-2xl" />
      <span className="relative grid h-20 w-20 place-items-center rounded-2xl border border-accent/40 bg-accent/10 text-accent shadow-[0_0_0_6px_rgba(101,223,54,0.06)] transition-transform duration-500 group-hover:scale-105">
        <Icon className="h-10 w-10" strokeWidth={1.8} />
      </span>
    </div>
  );
}
