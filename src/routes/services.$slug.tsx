import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Phone, Check, HelpCircle } from "lucide-react";
import { business } from "@/lib/business";
import { services, getService } from "@/lib/services";
import { getServiceContent } from "@/lib/service-content";
import { seo, jsonLdScript, serviceJsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { RichText } from "@/components/rich-text";
import { Reveal } from "@/components/reveal";
import { EstimateForm } from "@/components/estimate-form";
import { ServiceVisual } from "@/components/service-visual";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    if (!getService(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const service = getService(params.slug);
    const path = `/services/${params.slug}`;
    const page = seo({
      title: service ? service.seoTitle : `Services | ${business.name}`,
      description: service ? service.seoDescription : `${business.name} junk removal services.`,
      path,
    });
    if (!service) return page;
    return {
      ...page,
      scripts: [
        jsonLdScript(
          serviceJsonLd({ name: service.title, description: service.seoDescription, path }),
        ),
        jsonLdScript(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path },
          ]),
        ),
      ],
    };
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { slug } = Route.useParams();
  const service = getService(slug);
  if (!service) {
    notFound();
    return null; // unreachable — notFound() throws — narrows service for TS
  }
  const content = getServiceContent(service.slug);
  const relatedServices = content.related.map((r) => ({
    ...r,
    service: services.find((s) => s.slug === r.slug)!,
  }));

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary py-14 text-primary-foreground lg:py-20">
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-turquoise/10 blur-3xl" />
        </div>
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal>
            <nav className="mb-4 flex items-center gap-2 text-xs font-semibold text-primary-foreground/70">
              <Link to="/" className="hover:text-accent">
                Home
              </Link>
              <span>/</span>
              <Link to="/services" className="hover:text-accent">
                Services
              </Link>
              <span>/</span>
              <span className="text-accent" aria-current="page">
                {service.title}
              </span>
            </nav>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              {business.name} · Sarasota, FL
            </span>
            <h1 className="mt-2 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              {content.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85">
              {service.short}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#service-estimate"
                className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3.5 text-sm font-bold backdrop-blur transition-colors hover:bg-primary-foreground/20"
              >
                <Phone className="h-4 w-4" strokeWidth={2.6} /> {business.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Overview + items + benefits */}
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              Overview
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {service.title} in Sarasota, FL
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
              {content.intro.map((p, i) => (
                <p key={i}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.2)]">
              <h3 className="font-display text-lg font-bold text-foreground">What's included</h3>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {service.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/25 text-accent-ink">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="group overflow-hidden rounded-3xl border border-border shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)]">
              <div className="aspect-[4/3] w-full bg-primary">
                <ServiceVisual slug={service.slug} title={service.title} hoverZoom={false} />
              </div>
            </div>
            <div className="mt-6 rounded-2xl bg-primary p-6 text-primary-foreground">
              <h3 className="font-display text-lg font-bold">Benefits</h3>
              <ul className="mt-4 space-y-2.5">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm font-semibold">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed content */}
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 lg:px-8">
          <div className="max-w-3xl space-y-12">
            {content.sections.map((sec) => (
              <Reveal key={sec.heading} as="section">
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                  {sec.heading}
                </h2>
                {sec.paragraphs && (
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
                    {sec.paragraphs.map((p, i) => (
                      <p key={i}>
                        <RichText text={p} />
                      </p>
                    ))}
                  </div>
                )}
                {sec.bullets && (
                  <ul className="mt-4 space-y-2.5">
                    {sec.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-base leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/25 text-accent-ink">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        <span>
                          <RichText text={b} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-[0_24px_60px_-30px_rgba(0,0,0,0.5)]">
              <h2 className="font-display text-xl font-bold">Ready for an estimate?</h2>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
                Free and no obligation. Call, or send a few details about your project.
              </p>
              <a
                href="#service-estimate"
                className="btn-accent mt-5 flex items-center justify-center gap-2 px-5 py-3 text-sm"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </a>
              <a
                href={business.phoneHref}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary-foreground/10 px-5 py-3 text-sm font-bold transition-colors hover:bg-primary-foreground/20"
              >
                <Phone className="h-4 w-4" strokeWidth={2.6} /> {business.phone}
              </a>
              <p className="mt-4 text-xs text-primary-foreground/70">
                Mon–Sat 8:00 AM–7:00 PM · Sunday closed
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              <HelpCircle className="h-3.5 w-3.5" /> {service.title} FAQs
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Common questions
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {content.faqs.map((f, i) => (
              <Reveal key={i} delay={i * 50}>
                <details className="group rounded-xl border border-border bg-card p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-foreground">
                    {f.q}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary text-accent-ink transition-transform group-open:rotate-45">
                      <span className="text-lg leading-none">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    <RichText text={f.a} />
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Estimate CTA */}
      <section className="scroll-mt-16 bg-secondary/60 py-16 lg:py-24" id="service-estimate">
        <div className="mx-auto max-w-xl px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              Request an Estimate
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {content.estimateHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {content.estimateText}
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-8">
            <EstimateForm key={service.slug} defaultWhat={service.estimateValue} />
          </Reveal>
        </div>
      </section>

      {/* Related services + service areas */}
      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Related services
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedServices.map((r) => (
              <Link
                key={r.slug}
                to="/services/$slug"
                params={{ slug: r.slug }}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-24px_rgba(0,0,0,0.3)]"
              >
                <p className="font-display text-base font-bold text-foreground">
                  {r.service.title}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{r.why}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-ink">
                  Learn more about {r.service.title.toLowerCase()}{" "}
                  <ArrowRight
                    className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2.4}
                  />
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            See all of our{" "}
            <Link
              to="/services"
              className="font-semibold text-accent-ink underline underline-offset-2 hover:no-underline"
            >
              junk removal and cleanout services
            </Link>
            , or check the{" "}
            <Link
              to="/service-areas"
              className="font-semibold text-accent-ink underline underline-offset-2 hover:no-underline"
            >
              communities we serve
            </Link>{" "}
            around Sarasota.
          </p>
        </div>
      </section>
    </div>
  );
}
