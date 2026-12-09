import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { business, serviceAreas } from "@/lib/business";
import { areaPages, areaPageForName } from "@/lib/service-areas";
import { services } from "@/lib/services";
import { seo, jsonLdScript, breadcrumbJsonLd } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { EstimateForm } from "@/components/estimate-form";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/service-areas/")({
  head: () => {
    const page = seo({
      title: "Service Areas Near Sarasota, FL | Siesta Key Junkers",
      description:
        "Junk removal in Sarasota, Siesta Key, Bradenton, Lakewood Ranch, Venice, North Port, Osprey, Nokomis, Longboat Key and nearby Florida communities.",
      path: "/service-areas",
    });
    return {
      ...page,
      scripts: [
        jsonLdScript(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Service Areas", path: "/service-areas" },
          ]),
        ),
      ],
    };
  },
  component: ServiceAreasOverview,
});

function ServiceAreasOverview() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Service Areas"
        title="Junk Removal Service Areas Around Sarasota, FL"
        text={`${business.name} is based in ${business.city}, ${business.region}, and travels to homes and properties in the surrounding communities for junk removal, cleanouts, and hauling.`}
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Communities we serve
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              We list the communities below as our service area. Because we come to you, service
              availability depends on your address and our schedule, so it's always worth a quick
              call to confirm. Not seeing your community? Call{" "}
              <a
                href={business.phoneHref}
                className="font-semibold text-accent-ink underline underline-offset-2 hover:no-underline"
              >
                {business.phone}
              </a>{" "}
              and ask.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ul className="mt-8 flex flex-wrap gap-2.5">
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
                    ) : area === "Sarasota" ? (
                      <Link
                        to="/"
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
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Community guides
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              These pages cover practical details for requesting junk removal in specific
              communities, such as condo and HOA considerations and common project types. Pages for
              the remaining communities are planned; until then, call or send the form to confirm
              service.
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {areaPages
              .filter((a) => a.indexable)
              .map((a, i) => (
                <Reveal key={a.slug} delay={(i % 3) * 70}>
                  <Link
                    to="/service-areas/$slug"
                    params={{ slug: a.slug }}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-24px_rgba(0,0,0,0.3)]"
                  >
                    <p className="font-display text-lg font-bold text-foreground">
                      Junk Removal in {a.name}
                    </p>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {a.name} is {a.descriptor}.
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-ink">
                      Read the {a.name} guide{" "}
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        strokeWidth={2.4}
                      />
                    </span>
                  </Link>
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Services available in our service area
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="text-sm font-semibold text-accent-ink underline underline-offset-2 hover:no-underline"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Not sure which service you need? Call{" "}
              <a
                href={business.phoneHref}
                className="font-semibold text-accent-ink hover:underline"
              >
                <Phone className="mr-1 inline h-3.5 w-3.5" />
                {business.phone}
              </a>{" "}
              (Mon–Sat, 8:00 AM–7:00 PM) or send the form and we'll point you in the right
              direction.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <EstimateForm
              title="Request Your Free Estimate"
              subtitle="Include your address or community so we can confirm service."
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
