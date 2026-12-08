import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { business } from "@/lib/business";
import { photos } from "@/lib/images";
import { seo } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/gallery")({
  head: () =>
    seo({
      title: "Junk Removal Trucks, Trailers & Loads | Siesta Key Junkers",
      description:
        "See authentic photos of the trucks, trailers, and loads behind Siesta Key Junkers — junk removal, cleanouts, and hauling in Sarasota, FL.",
      path: "/gallery",
    }),
  component: Gallery,
});

// Captions describe only what each photo actually shows. These are general
// business photos, not labeled before/after or completed-project case studies.
const grid = [
  { photo: photos.loadedTrailerSunset, position: "object-center" },
  { photo: photos.brandedTrailerStreet, position: "object-center" },
  { photo: photos.yardDebrisTrailer, position: "object-center" },
  { photo: photos.salonChairsPickup, position: "object-center" },
  { photo: photos.dumpTrailer, position: "object-center" },
  { photo: photos.debrisPile, position: "object-center" },
  { photo: photos.brandedTrailerCloseUp, position: "object-center" },
];

function Gallery() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Photo Gallery"
        title="Our Trucks, Trailers & Loads"
        text={`A look at the equipment and the kinds of loads ${business.name} hauls in Sarasota and the surrounding area. These are authentic photos from our own business.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {grid.map((g, i) => (
              <Reveal key={g.photo.src} delay={(i % 4) * 70}>
                <figure className="group overflow-hidden rounded-2xl border border-border bg-card shadow-[0_10px_40px_-24px_rgba(0,0,0,0.25)]">
                  <div className="relative aspect-[3/4] overflow-hidden bg-primary">
                    <img
                      src={g.photo.src}
                      alt={g.photo.alt}
                      width={g.photo.width}
                      height={g.photo.height}
                      loading={i < 4 ? "eager" : "lazy"}
                      decoding="async"
                      className={[
                        "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
                        g.position,
                      ].join(" ")}
                    />
                  </div>
                  <figcaption className="px-4 py-3 font-display text-xs font-bold text-foreground sm:text-sm">
                    {g.photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
            <Reveal delay={210}>
              <div className="flex h-full min-h-[200px] flex-col items-center justify-center rounded-2xl bg-primary p-6 text-center text-primary-foreground">
                <p className="font-display text-lg font-bold">Have a load for us?</p>
                <p className="mt-1.5 text-sm text-primary-foreground/80">
                  Tell us about your project.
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
        </div>
      </section>
    </div>
  );
}
