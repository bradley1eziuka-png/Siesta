import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ClipboardList, FileText, Truck } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { EstimateForm } from "@/components/estimate-form";
import { seo } from "@/lib/seo";
import { RichText } from "@/components/rich-text";

export const Route = createFileRoute("/how-it-works")({
  head: () =>
    seo({
      title: "How Junk Removal Works | Siesta Key Junkers",
      description:
        "See how Siesta Key Junkers makes junk removal simple in Sarasota, FL: tell us what needs to go, get a free estimate, and we haul it away.",
      path: "/how-it-works",
    }),
  component: HowItWorks,
});

const steps = [
  {
    icon: ClipboardList,
    n: "01",
    title: "Tell Us What Needs to Go",
    text: "Call or request a free estimate and share a few details about the items or space you need cleared. No obligation — we just need enough to point you in the right direction.",
  },
  {
    icon: FileText,
    n: "02",
    title: "Get Your Free Estimate",
    text: "We'll go over the scope of the project, pricing, and scheduling options so you know what to expect before the work begins.",
  },
  {
    icon: Truck,
    n: "03",
    title: "We Haul It Away",
    text: "We load and haul everything away. You don't need to carry, load, or make a dump run yourself.",
  },
];

function HowItWorks() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Our Process"
        title="Junk Removal in Three Easy Steps"
        text="We keep junk removal straightforward from start to finish. Here's what to expect when you work with Siesta Key Junkers in Sarasota and the surrounding communities."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="relative h-full rounded-2xl border border-border bg-card p-7 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.25)]">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-accent">
                      <s.icon className="h-6 w-6" strokeWidth={2.2} />
                    </span>
                    <span className="font-display text-4xl font-extrabold text-primary/15">
                      {s.n}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-xl font-bold text-foreground">{s.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-10 max-w-3xl text-center text-base leading-relaxed text-muted-foreground">
            <p>
              <RichText text="Whether it's [[junk-removal|residential junk removal]], a [[garage-cleanouts|garage cleanout]], or a full [[house-property-cleanouts|property cleanout]], the process is the same. Your estimate is based on the type and amount of material, how easy it is to reach, and the scope of the project. See the [[/service-areas|communities we serve]] around Sarasota." />
            </p>
          </Reveal>
          <Reveal className="mt-12 rounded-2xl bg-primary p-8 text-center text-primary-foreground lg:p-12">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Ready to get started?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/85">
              Call or send a few details about what needs to go, and we'll take it from there.
              Estimates are free.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="btn-accent inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-secondary/60 py-16 lg:py-24">
        <div className="mx-auto max-w-xl px-4 lg:px-8">
          <Reveal className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              Request an Estimate
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Tell us what needs to go
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-8">
            <EstimateForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="bg-primary py-14 text-primary-foreground lg:py-20">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            {eyebrow}
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/90">
            {text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
