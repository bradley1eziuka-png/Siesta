import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { business } from "@/lib/business";
import { getAreaPage, areaPages } from "@/lib/service-areas";
import { services } from "@/lib/services";
import { seo, jsonLdScript, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { EstimateForm } from "@/components/estimate-form";
import { RichText } from "@/components/rich-text";
import { PhotoImg } from "@/components/photo-img";
import { photos } from "@/lib/images";

export const Route = createFileRoute("/service-areas/$slug")({
  loader: ({ params }) => {
    if (!getAreaPage(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const area = getAreaPage(params.slug);
    if (!area)
      return seo({
        title: `Service Areas | ${business.name}`,
        description: "",
        path: "/service-areas",
        indexable: false,
      });
    const path = `/service-areas/${area.slug}`;
    const page = seo({
      title: area.seoTitle,
      description: area.seoDescription,
      path,
      indexable: area.indexable,
    });
    return {
      ...page,
      scripts: [
        jsonLdScript(
          serviceJsonLd({
            name: `Junk Removal in ${area.name}, ${business.region}`,
            description: area.seoDescription,
            path,
            areas: [area.name],
          }),
        ),
        jsonLdScript(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Service Areas", path: "/service-areas" },
            { name: area.name, path },
          ]),
        ),
      ],
    };
  },
  component: AreaPage,
});

function AreaPage() {
  const { slug } = Route.useParams();
  const area = getAreaPage(slug);
  if (!area) {
    notFound();
    return null;
  }
  const photo = photos[area.photo];
  const focus = area.focusServices.map((f) => ({
    ...f,
    service: services.find((s) => s.slug === f.slug)!,
  }));
  const nearby = area.nearby
    .map((n) => areaPages.find((a) => a.slug === n && a.indexable))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div className="overflow-x-hidden">
      <section className="relative isolate overflow-hidden bg-primary py-14 text-primary-foreground lg:py-20">
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-turquoise/10 blur-3xl" />
        </div>
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-2 text-xs font-semibold text-primary-foreground/70"
            >
              <Link to="/" className="hover:text-accent">
                Home
              </Link>
              <span>/</span>
              <Link to="/service-areas" className="hover:text-accent">
                Service Areas
              </Link>
              <span>/</span>
              <span className="text-accent" aria-current="page">
                {area.name}
              </span>
            </nav>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              {business.name} · {area.name}
            </span>
            <h1 className="mt-2 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              {area.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/85">
              {area.heroText}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#area-estimate"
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

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-12 px-4 lg:px-8">
          <Reveal>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              {area.intro.map((p, i) => (
                <p key={i}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <figure
              className={[
                "mx-auto overflow-hidden rounded-2xl border border-border bg-card shadow-[0_10px_40px_-24px_rgba(0,0,0,0.25)]",
                photo.height > photo.width ? "max-w-xs sm:max-w-sm" : "",
              ].join(" ")}
            >
              <PhotoImg
                photo={photo}
                sizes="(min-width: 640px) 384px, 90vw"
                className="h-auto w-full"
              />
              <figcaption className="px-4 py-3 font-display text-xs font-bold text-foreground sm:text-sm">
                {photo.caption}
              </figcaption>
            </figure>
          </Reveal>
          {area.sections.map((sec) => (
            <Reveal key={sec.heading} as="section">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                {sec.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
                {sec.paragraphs.map((p, i) => (
                  <p key={i}>
                    <RichText text={p} />
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
          <Reveal as="section">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
                Service in {area.name} at a glance
              </h2>
              <ul className="mt-4 space-y-2.5">
                {area.glance.map((g) => (
                  <li key={g} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-turquoise-ink"
                      strokeWidth={2.4}
                    />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary/60 py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Available services in {area.name}
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {focus.map((f) => (
              <Link
                key={f.slug}
                to="/services/$slug"
                params={{ slug: f.slug }}
                className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-24px_rgba(0,0,0,0.3)]"
              >
                <p className="font-display text-base font-bold text-foreground">
                  {f.service.title}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{f.why}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-ink">
                  Learn more{" "}
                  <ArrowRight
                    className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2.4}
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {area.name} questions
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {area.faqs.map((f, i) => (
              <Reveal key={i} delay={i * 50}>
                <details className="group rounded-xl border border-border bg-card p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-foreground">
                    {f.q}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary text-accent-ink transition-transform group-open:rotate-45">
                      <span className="text-lg leading-none">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="scroll-mt-16 bg-secondary/60 py-16 lg:py-24" id="area-estimate">
        <div className="mx-auto max-w-xl px-4 lg:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Request a free estimate in {area.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Include your address or neighborhood so we can confirm service. No obligation.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-8">
            <EstimateForm key={area.slug} defaultLocation={area.name} />
          </Reveal>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Also serving{" "}
            {nearby.map((n, i) => (
              <span key={n.slug}>
                {i > 0 && ", "}
                <Link
                  to="/service-areas/$slug"
                  params={{ slug: n.slug }}
                  className="font-semibold text-accent-ink underline underline-offset-2 hover:no-underline"
                >
                  {n.name}
                </Link>
              </span>
            ))}
            . Questions first?{" "}
            <Link
              to="/contact"
              className="font-semibold text-accent-ink underline underline-offset-2 hover:no-underline"
            >
              Contact us
            </Link>
            , or see all{" "}
            <Link
              to="/service-areas"
              className="font-semibold text-accent-ink underline underline-offset-2 hover:no-underline"
            >
              service areas
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
