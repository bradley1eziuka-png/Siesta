import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";
import { seo } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { ServiceVisual } from "@/components/service-visual";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/services/")({
  head: () =>
    seo({
      title: "Junk Removal & Cleanout Services Sarasota | Siesta Key Junkers",
      description:
        "Junk removal, house and garage cleanouts, furniture removal, light demolition, yard debris, scrap metal, and mulch installation in Sarasota, FL.",
      path: "/services",
    }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="What We Do"
        title="Junk Removal & Cleanout Services in Sarasota, FL"
        text="Junk removal and property cleanouts are our focus. We also handle light demolition, yard debris, scrap metal and hauling, and mulch and shell rock installation, all with free estimates."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 70} as="article" className="h-full">
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_8px_30px_-18px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.35)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-primary">
                    <ServiceVisual slug={s.slug} title={s.title} />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-lg font-bold text-foreground">{s.title}</h2>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {s.short}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-ink">
                      Details &amp; Free Estimate{" "}
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        strokeWidth={2.4}
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            Serving Sarasota and nearby communities.{" "}
            <Link
              to="/service-areas"
              className="font-semibold text-accent-ink underline underline-offset-2 hover:no-underline"
            >
              See where we work
            </Link>{" "}
            or{" "}
            <Link
              to="/contact"
              className="font-semibold text-accent-ink underline underline-offset-2 hover:no-underline"
            >
              request a free estimate
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
