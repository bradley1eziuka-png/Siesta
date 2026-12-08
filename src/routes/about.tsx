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
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/about")({
  head: () =>
    seo({
      title: "About Siesta Key Junkers | Local Junk Removal in Sarasota, FL",
      description:
        "Meet Cameron Hamilton, owner of Siesta Key Junkers — a locally owned and operated junk removal and cleanout business serving Sarasota, FL and nearby communities.",
      path: "/about",
    }),
  component: About,
});

const perks = [
  {
    icon: MapPin,
    title: "Locally Owned & Operated",
    text: "We're based in Sarasota and take pride in serving our local community and surrounding areas.",
  },
  {
    icon: BadgeDollarSign,
    title: "Fair & Honest Pricing",
    text: "We provide straightforward estimates so you know what to expect before the work begins.",
  },
  {
    icon: UserCheck,
    title: "Owner-Operated Service",
    text: "Work directly with a business owner who takes pride in every project and values your satisfaction.",
  },
  {
    icon: ThumbsUp,
    title: "Reliable & Professional",
    text: "We approach every job with care, hard work, and a commitment to making the process as easy as possible.",
  },
  {
    icon: ClipboardCheck,
    title: "Free Estimates",
    text: "Tell us what you need removed, and we'll help you determine the next steps with a free estimate.",
  },
];

function About() {
  const img = photos.brandedTrailerCloseUp;
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="About Us"
        title="Local Roots. Hard Work. Reliable Service."
        text={`${business.name} is a locally owned and operated junk removal and cleanout business serving Sarasota, Siesta Key, and the surrounding Florida communities.`}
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
                {business.name} is a locally owned and operated business founded by {business.owner}
                , an 18-year-old entrepreneur who grew up working alongside his dad and developing a
                passion for hands-on work.
              </p>
              <p>
                Today, Cameron brings that same work ethic to every junk removal, property cleanout,
                and demolition project. With a commitment to fair pricing, reliable service, and
                quality work, we help homeowners and property owners reclaim their spaces throughout
                Sarasota and the surrounding communities.
              </p>
              <p>
                As an owner-operated business, we take pride in providing personal, dependable
                service and making the entire process as easy and stress-free as possible.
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
              Why choose {business.name}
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
