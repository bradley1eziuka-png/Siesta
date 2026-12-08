import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Phone,
  Truck,
  MapPin,
  BadgeDollarSign,
  UserCheck,
  ThumbsUp,
  ClipboardCheck,
} from "lucide-react";
import { business } from "@/lib/business";
import { photos } from "@/lib/images";
import { seo } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { RichText } from "@/components/rich-text";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/about")({
  head: () =>
    seo({
      title: "About Us | Owner-Operated Junk Removal | Siesta Key Junkers",
      description:
        "Meet Cameron Hamilton, owner of Siesta Key Junkers, an owner-operated junk removal and cleanout business serving Sarasota, FL and nearby communities.",
      path: "/about",
    }),
  component: About,
});

const perks = [
  {
    icon: MapPin,
    title: "Local to Sarasota",
    text: "We're based in Sarasota and serve homeowners and property owners in the surrounding communities.",
  },
  {
    icon: BadgeDollarSign,
    title: "Clear Communication",
    text: "We explain the scope, pricing, and scheduling before the work begins, so you know what to expect.",
  },
  {
    icon: UserCheck,
    title: "Personal Accountability",
    text: "You deal directly with the business owner, from the first call through the haul-away.",
  },
  {
    icon: ThumbsUp,
    title: "Hands-On Work",
    text: "The lifting, loading, and hauling are done by the people running the business.",
  },
  {
    icon: ClipboardCheck,
    title: "Free Estimates",
    text: "Tell us what you need removed and we'll go over the next steps. There's no obligation.",
  },
];

function About() {
  const img = photos.brandedTrailerCloseUp;
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="About Us"
        title="Local Roots. Hard Work. Reliable Service."
        text={`${business.name} is a locally owned and operated junk removal and cleanout business serving Sarasota, Siesta Key, and nearby Florida communities.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-md overflow-hidden rounded-3xl border border-border shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)]">
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-[50%_65%]"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              <Truck className="h-3.5 w-3.5" /> Meet the Owner
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Built on hard work and a passion for helping the community
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                {business.legalName} was founded by {business.owner}, a young local entrepreneur who
                grew up working alongside his dad and developed a passion for hands-on work.
              </p>
              <p>
                Cameron brings that same work ethic to every job, from a single couch pickup to
                property cleanouts and light demolition. Because the business is owner-operated, the
                person you talk to about your project is the person accountable for it, and he's
                involved in the work itself.
              </p>
              <p>
                Siesta Key Junkers is based in Sarasota, and serving the community we work in is a
                big part of why Cameron started the business. We aim to explain the scope and
                pricing clearly, show up ready to work, and make the process as simple as possible
                for homeowners and property owners.
              </p>
              <p>
                <RichText text="Learn more about our [[junk-removal|junk removal]], [[house-property-cleanouts|property cleanout]], and [[light-demolition|light demolition]] services, or see the [[/service-areas|communities we serve]]." />
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </Link>
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-bold text-foreground transition-colors hover:bg-secondary"
              >
                <Phone className="h-4 w-4 text-accent-ink" strokeWidth={2.4} /> {business.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              What You Can Expect
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              How we work
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {perks.map((p, i) => (
              <Reveal
                key={p.title}
                delay={i * 70}
                className={
                  // 3 + 2 layout on large screens: first row three cards, second row two.
                  i < 3
                    ? "lg:col-span-2"
                    : i === 3
                      ? "lg:col-span-2 lg:col-start-2"
                      : "lg:col-span-2"
                }
              >
                <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.2)]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/20 text-accent-ink">
                    <p.icon className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
