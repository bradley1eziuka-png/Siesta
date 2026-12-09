import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { serviceAreas, business } from "@/lib/business";
import { Reveal } from "@/components/reveal";
import { areaPageForName } from "@/lib/service-areas";

export function ServiceAreas({ tone = "light" }: { tone?: "light" | "muted" }) {
  return (
    <section
      className={
        tone === "muted" ? "bg-secondary/60 py-16 lg:py-24" : "bg-background py-16 lg:py-24"
      }
    >
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            Service Areas
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Junk Removal in Sarasota, Siesta Key &amp; Surrounding Areas
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Based in {business.city}, {business.region}, {business.name} provides junk removal,
            property cleanouts, light demolition, and hauling services to homeowners and property
            owners throughout the following communities.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {serviceAreas.map((area) => {
              const page = areaPageForName(area);
              return (
                <li
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-sm"
                >
                  <MapPin className="h-3.5 w-3.5 text-turquoise-ink" strokeWidth={2.4} />
                  {page ? (
                    <Link
                      to="/service-areas/$slug"
                      params={{ slug: page.slug }}
                      className="text-accent-ink underline underline-offset-2 hover:no-underline"
                    >
                      {area}
                    </Link>
                  ) : (
                    area
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mx-auto mt-6 max-w-xl text-center text-sm text-muted-foreground">
            Located outside our listed service areas? Contact us at{" "}
            <a href={business.phoneHref} className="font-semibold text-accent-ink hover:underline">
              {business.phone}
            </a>{" "}
            to confirm availability in your community. You can also{" "}
            <Link
              to="/service-areas"
              className="font-semibold text-accent-ink underline underline-offset-2 hover:no-underline"
            >
              see how service works in each community
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
