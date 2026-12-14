import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { business } from "@/lib/business";
import { photos, type Photo } from "@/lib/images";
import { PhotoImg } from "@/components/photo-img";
import { seo } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { RichText } from "@/components/rich-text";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/gallery")({
  head: () =>
    seo({
      title: "Hauling Equipment & Loads Gallery | Siesta Key Junkers",
      description:
        "Photos of Siesta Key Junkers' trucks, trailers, and loads: furniture removal, yard debris hauling, and disposal trips in Sarasota, FL.",
      path: "/gallery",
    }),
  component: Gallery,
});

// Captions describe only what each photo actually shows. These are general
// business photos, not labeled before/after or completed-project case studies,
// and none is tied to a specific city. `wide` photos are landscape and span two
// columns; the rest are portrait and take one.
const grid: { photo: Photo; wide?: boolean; tag: string; position: string }[] = [
  { photo: photos.loadedTrailerSunset, wide: true, tag: "Furniture", position: "object-center" },
  { photo: photos.appliancesTrailer, tag: "Appliances", position: "object-[50%_62%]" },
  { photo: photos.salonChairsPickup, tag: "Commercial", position: "object-[50%_62%]" },
  { photo: photos.palmDebrisTrailer, wide: true, tag: "Yard debris", position: "object-center" },
  { photo: photos.mixedYardWaste, tag: "Yard debris", position: "object-[50%_62%]" },
  { photo: photos.drywallDebris, tag: "Construction debris", position: "object-[50%_62%]" },
  { photo: photos.salonChairsInterior, wide: true, tag: "Commercial", position: "object-center" },
  {
    photo: photos.metalPanelsTrailer,
    wide: true,
    tag: "Metal & debris",
    position: "object-center",
  },
];

function Gallery() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Photo Gallery"
        title="Our Hauling Equipment & Loads"
        text={`Photos from ${business.name}'s own trucks, trailers, and loads: furniture and cabinet removal, appliance pickups, yard debris hauling, and debris loads around Sarasota. These are photos from our own business, not stock images.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {grid.map((g, i) => (
              <Reveal key={g.photo.src} delay={(i % 4) * 70} className={g.wide ? "col-span-2" : ""}>
                <figure className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_10px_40px_-24px_rgba(0,0,0,0.25)]">
                  <div
                    className={[
                      "relative flex-auto overflow-hidden bg-primary",
                      g.wide ? "aspect-[3/2]" : "aspect-[3/4]",
                    ].join(" ")}
                  >
                    <PhotoImg
                      photo={g.photo}
                      eager={i < 2}
                      sizes={
                        g.wide
                          ? "(min-width: 1024px) 50vw, 100vw"
                          : "(min-width: 1024px) 25vw, 50vw"
                      }
                      className={[
                        "absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
                        g.position,
                      ].join(" ")}
                    />
                  </div>
                  <figcaption className="px-4 py-3">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-accent-ink">
                      {g.tag}
                    </span>
                    <span className="block font-display text-xs font-bold text-foreground sm:text-sm">
                      {g.photo.caption}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
            <Reveal delay={210} className="col-span-2 lg:col-span-4">
              <div className="flex h-full min-h-[200px] flex-col items-center justify-center rounded-2xl bg-primary p-6 text-center text-primary-foreground">
                <p className="font-display text-lg font-bold">Have something to haul?</p>
                <p className="mt-1.5 text-sm text-primary-foreground/80">
                  Tell us about your junk removal or cleanout project.
                </p>
                <Link
                  to="/contact"
                  className="btn-accent mt-4 inline-flex items-center gap-2 px-4 py-2.5 text-sm"
                >
                  Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
                </Link>
              </div>
            </Reveal>
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            <RichText text="Loads like these come from [[furniture-appliance-removal|furniture removal]], [[yard-debris-removal|yard debris hauling]], and [[house-property-cleanouts|property cleanouts]] across Sarasota and nearby communities." />
          </p>
        </div>
      </section>
    </div>
  );
}
