import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  Mail,
  Clock,
  ArrowRight,
  ClipboardCheck,
  BadgeDollarSign,
  MapPin,
  UserCheck,
  Handshake,
  Check,
  Search,
  FileText,
  Truck,
} from "lucide-react";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { photos, heroPhoto } from "@/lib/images";
import { faqs } from "@/lib/faqs";
import { hasReviews } from "@/lib/reviews";
import { seo, jsonLdScript, webSiteJsonLd, HOME_TITLE, SITE_DESCRIPTION } from "@/lib/seo";
import { RichText } from "@/components/rich-text";
import { EstimateForm } from "@/components/estimate-form";
import { Reveal } from "@/components/reveal";
import { ServiceVisual } from "@/components/service-visual";
import { ServiceAreas } from "@/components/service-areas";
import { ReviewsGrid } from "@/components/reviews-section";
import { ContactRow } from "@/components/contact-row";

export const Route = createFileRoute("/")({
  head: () => {
    const page = seo({
      title: HOME_TITLE,
      description: SITE_DESCRIPTION,
      path: "/",
    });
    // FAQ content is rendered in the page HTML. No FAQPage structured data:
    // Google no longer shows FAQ rich results for sites like this one.
    return { ...page, scripts: [jsonLdScript(webSiteJsonLd())] };
  },
  component: Index,
});

const heroTrust = [
  { icon: ClipboardCheck, label: "Free Estimates" },
  { icon: BadgeDollarSign, label: "Fair & Honest Pricing" },
  { icon: MapPin, label: "Locally Owned" },
  { icon: UserCheck, label: "Owner-Operated" },
];

const trustStrip = [
  {
    icon: ClipboardCheck,
    title: "Free Estimates",
    text: "No-obligation estimates for junk removal, cleanouts, and hauling projects.",
  },
  {
    icon: BadgeDollarSign,
    title: "Fair & Honest Pricing",
    text: "Pricing based on what you need removed and how much work it takes.",
  },
  {
    icon: MapPin,
    title: "Locally Owned & Operated",
    text: "Based in Sarasota and serving nearby Florida communities.",
  },
  {
    icon: UserCheck,
    title: "Owner-Operated Service",
    text: "You talk directly with the owner about your project.",
  },
];

const steps = [
  {
    n: "01",
    icon: Search,
    title: "Request an Estimate",
    text: "Contact us by phone or submit an online estimate request with details about the items, materials, or property you need cleared.",
  },
  {
    n: "02",
    icon: FileText,
    title: "Receive Your Estimate",
    text: "We'll review the scope of your project, discuss pricing, and coordinate scheduling so you know what to expect before work begins.",
  },
  {
    n: "03",
    icon: Truck,
    title: "Professional Removal & Hauling",
    text: "We handle the loading and removal of unwanted items and debris, leaving you with a cleaner, more usable property.",
  },
];

const perks = [
  {
    title: "A direct line to the owner",
    text: "When you call or send a request, you're talking with Cameron Hamilton, the owner, about your specific project.",
  },
  {
    title: "Pricing discussed up front",
    text: "We go over the scope, price, and scheduling before any work begins, so you know what to expect.",
  },
  {
    title: "Hands-on hauling",
    text: "The lifting, loading, and hauling are handled by the people running the business.",
  },
  {
    title: "Local to Sarasota",
    text: "Based in Sarasota and serving Siesta Key, Bradenton, Lakewood Ranch, Venice, and nearby communities.",
  },
  {
    title: "Care for your property",
    text: "We treat your home, driveway, and belongings with respect while we work.",
  },
];

const homeGallery = [
  { photo: photos.loadedTrailerSunset, position: "object-center" },
  { photo: photos.brandedTrailerStreet, position: "object-center" },
  { photo: photos.yardDebrisTrailer, position: "object-center" },
  { photo: photos.salonChairsPickup, position: "object-[50%_70%]" },
];

function Index() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <HowItWorks />
      <GallerySection />
      <WhyChooseUs />
      <ServiceAreas tone="muted" />
      {hasReviews && <ReviewsSection />}
      <FAQSection />
      <FinalCTA />
      <ContactSection />
    </div>
  );
}

function Hero() {
  const hero = heroPhoto;
  return (
    <section className="relative isolate overflow-hidden bg-primary lg:flex lg:min-h-[calc(100svh-81px)] lg:items-center">
      {/* background image with overlay. The source photo is small (558px), so it
          sits under a strong dark overlay rather than being shown at full size. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[860px] lg:inset-0 lg:h-auto">
        <img
          src={hero.src}
          alt={hero.alt}
          width={hero.width}
          height={hero.height}
          className="h-full w-full object-cover object-[58%_55%] lg:object-[50%_55%]"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-primary/70 lg:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
        {/* Mobile only: the photo covers just the text area, then fades into the black section. */}
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-primary to-transparent lg:hidden" />
      </div>

      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 px-4 py-10 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
        {/* Left */}
        <div className="lg:col-span-7">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              <MapPin className="h-3.5 w-3.5 shrink-0" /> Sarasota, FL &amp; Surrounding Communities
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 font-display text-[2.1rem] font-extrabold leading-[1.08] tracking-tight text-primary-foreground sm:text-5xl lg:text-[3.2rem]">
              Professional Junk Removal &amp; Property Cleanouts in{" "}
              <span className="text-accent">Sarasota, FL</span>
            </h1>
            <p className="mt-3 font-display text-lg font-bold text-accent sm:text-xl">
              Local Junk Removal. Straightforward Pricing. Dependable Service.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/90">
              {business.name} provides residential junk removal, furniture and appliance hauling,
              property cleanouts, and light demolition throughout Sarasota, Siesta Key, and nearby
              communities. From a single bulky item to an entire property, we handle the heavy
              lifting and hauling so you don&apos;t have to.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#estimate"
                className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3.5 text-sm font-bold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/20"
              >
                <Phone className="h-4 w-4" strokeWidth={2.6} /> Call {business.phone}
              </a>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {heroTrust.map((b) => (
                <li
                  key={b.label}
                  className="flex items-center gap-2 text-sm font-semibold text-primary-foreground/95"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-accent/20 text-accent">
                    <b.icon className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                  {b.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Right — form */}
        <div className="scroll-mt-24 lg:col-span-5" id="estimate">
          <Reveal delay={120} className="lg:pl-2">
            <EstimateForm variant="hero" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-px overflow-hidden px-0 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {trustStrip.map((t) => (
          <div key={t.title} className="flex items-start gap-3 px-4 py-5 lg:px-6 lg:py-7">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/20 text-accent-ink">
              <t.icon className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">{t.title}</p>
              <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{t.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Professional Junk Removal &amp; Cleanout Services in Sarasota, FL
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            <RichText text="From a single couch pickup to a full property cleanout, we handle [[junk-removal|residential junk removal]], [[house-property-cleanouts|house and property cleanouts]], [[furniture-appliance-removal|furniture and appliance removal]], and [[light-demolition|light demolition]] for homeowners and property owners in Sarasota and nearby communities." />
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                  <h3 className="font-display text-lg font-bold text-foreground">{s.title}</h3>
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

        <Reveal className="mt-10 text-center">
          <a
            href="#estimate"
            className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
          >
            Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="bg-secondary/60 py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            Our Process
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            A Straightforward Junk Removal Process
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Estimates reflect the type and amount of material, how easy it is to reach, and the size
            of the project.{" "}
            <Link
              to="/how-it-works"
              className="font-semibold text-accent-ink underline underline-offset-2 hover:no-underline"
            >
              See how junk removal works
            </Link>
            .
          </p>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="relative h-full rounded-2xl border border-border bg-card p-7 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.2)]">
                <span className="font-display text-5xl font-extrabold text-primary/15">{s.n}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <a
            href="#estimate"
            className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
          >
            Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            Our Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Our Hauling Equipment &amp; Loads
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Photos from our own trucks and trailers, including furniture and cabinet loads, yard
            debris, and trips to the disposal facility around Sarasota.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {homeGallery.map((g, i) => (
            <Reveal key={g.photo.src} delay={i * 70}>
              <figure className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-primary shadow-[0_10px_40px_-24px_rgba(0,0,0,0.3)]">
                <img
                  src={g.photo.src}
                  alt={g.photo.alt}
                  width={g.photo.width}
                  height={g.photo.height}
                  loading="lazy"
                  decoding="async"
                  className={["h-full w-full object-cover", g.position].join(" ")}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-10 text-xs font-semibold text-white sm:text-sm">
                  {g.photo.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 flex justify-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
          >
            See more photos <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const img = photos.brandedTrailerStreet;
  return (
    <section className="bg-primary py-16 text-primary-foreground lg:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <Reveal className="lg:col-span-4">
          <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-primary-foreground/15 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.8)]">
            <img
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-center"
            />
          </div>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-8">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Why Choose Siesta Key Junkers
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Dependable Junk Removal from a Local,{" "}
            <span className="whitespace-nowrap">Owner-Operated</span> Business
          </h2>
          <p className="mt-4 text-base leading-relaxed text-primary-foreground/85">
            {business.name} is run by its owner, who is involved in the work from the first call to
            the final load. That means a single point of contact, clear answers about what your
            project involves, and someone accountable for how it goes.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {perks.map((p) => (
              <li
                key={p.title}
                className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/[0.06] p-4 sm:last:col-span-2"
              >
                <p className="flex items-center gap-2.5 text-sm font-bold">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {p.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#estimate"
              className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            </a>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 px-6 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              <Handshake className="h-4 w-4 text-accent" strokeWidth={2.4} /> Meet the Owner
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Only rendered when verified reviews exist (see src/lib/reviews.ts).
function ReviewsSection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            Customer Reviews
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            What Our Customers Say
          </h2>
        </Reveal>
        <div className="mt-12">
          <ReviewsGrid />
        </div>
        <Reveal className="mt-8 text-center">
          <Link
            to="/reviews"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline"
          >
            See all reviews <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <Reveal className="text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Junk Removal Questions, Answered
          </h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 40}>
              <details className="group rounded-xl border border-border bg-card p-5 transition-colors open:shadow-[0_10px_30px_-22px_rgba(0,0,0,0.3)]">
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
  );
}

function FinalCTA() {
  const img = photos.loadedTrailerSunset;
  return (
    <section className="relative isolate overflow-hidden bg-primary py-16 text-primary-foreground lg:py-20">
      <div className="absolute inset-0 -z-10 opacity-30">
        <img
          src={img.src}
          alt=""
          aria-hidden
          width={img.width}
          height={img.height}
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-primary/80" />
      <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Need Professional Junk Removal in Sarasota?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/90">
            Tell {business.name} what needs to go. We&apos;ll go over pricing and scheduling and
            give you a free estimate. Call us Monday through Saturday, 8:00 AM to 7:00 PM.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#estimate"
              className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            </a>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3.5 text-sm font-bold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/20"
            >
              <Phone className="h-4 w-4" strokeWidth={2.6} /> Call {business.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="bg-background py-16 lg:py-24" id="contact-estimate">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              Contact Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Request Your Free Junk Removal Estimate
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Send a few details about what you need removed, or call to talk it through. We serve
              Sarasota and nearby communities, and every estimate is free.
            </p>
            <div className="mt-6 space-y-3">
              <ContactRow icon={Phone} label="Call us">
                <a
                  href={business.phoneHref}
                  className="text-base font-bold text-foreground hover:text-accent-ink"
                >
                  {business.phone}
                </a>
              </ContactRow>
              <ContactRow icon={Mail} label="Email">
                <a
                  href={business.emailHref}
                  className="break-all text-base font-bold text-foreground hover:text-accent-ink"
                >
                  {business.email}
                </a>
              </ContactRow>
              <ContactRow icon={Clock} label="Hours">
                <p className="text-base font-bold text-foreground">Mon–Sat: 8:00 AM–7:00 PM</p>
                <p className="text-sm text-muted-foreground">Sunday: Closed</p>
              </ContactRow>
            </div>
            <p className="mt-4 px-1 text-xs leading-relaxed text-muted-foreground">
              Serving {business.serviceAreaSummary}.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <EstimateForm
              title="Request Your Free Estimate"
              subtitle="Provide a few details about your project, and we'll contact you to discuss pricing and scheduling."
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
