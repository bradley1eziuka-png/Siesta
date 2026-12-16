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
import { PhotoImg } from "@/components/photo-img";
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
 * Photo (authentic Siesta Key Junkers image, or a labeled illustrative image)
 * when one represents the service; otherwise a branded icon panel. Never stock or other-brand imagery.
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
      <div className="relative h-full w-full overflow-hidden">
        <PhotoImg
          photo={entry.photo}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          eager={eager}
          className={[
            "h-full w-full object-cover",
            entry.position,
            hoverZoom ? "transition-transform duration-700 group-hover:scale-105" : "",
            imgClassName,
          ].join(" ")}
        />
        {entry.illustrative && (
          <span className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white/90 backdrop-blur-sm">
            Illustrative image
          </span>
        )}
      </div>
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
