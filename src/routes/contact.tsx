import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Mail, Clock } from "lucide-react";
import { business } from "@/lib/business";
import { seo } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { EstimateForm } from "@/components/estimate-form";
import { ContactRow } from "@/components/contact-row";
import { ServiceAreas } from "@/components/service-areas";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Free Junk Removal Estimate in Sarasota, FL | Siesta Key Junkers",
      description:
        "Request a free junk removal or cleanout estimate from Siesta Key Junkers in Sarasota, FL. Call (941) 914-1729 or send your project details.",
      path: "/contact",
    }),
  component: Contact,
});

function Contact() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Contact"
        title="Get Your Free Estimate"
        text={`Ready to reclaim your space? Request a free estimate from ${business.name} or give us a call. We'll help you figure out the next steps — no obligation.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
              How to Reach Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Request service in two ways
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Choose whatever&apos;s easiest — submit the form and we&apos;ll follow up, or call us
              directly to talk it through.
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
              <ContactRow icon={Clock} label="Business hours">
                <p className="text-base font-bold text-foreground">Mon–Sat: 8:00 AM–7:00 PM</p>
                <p className="text-sm text-muted-foreground">Sunday: Closed</p>
              </ContactRow>
              <ContactRow icon={MapPin} label="Service area">
                <p className="text-base font-bold text-foreground">
                  Based in {business.city}, {business.region}
                </p>
                <p className="text-sm text-muted-foreground">
                  Serving Sarasota, Siesta Key &amp; surrounding communities
                </p>
              </ContactRow>
            </div>
            <p className="mt-5 px-1 text-xs leading-relaxed text-muted-foreground">
              {business.name} is a mobile service — we come to you. We&apos;ll confirm access
              details when you reach out.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <EstimateForm
              title="Request Your Free Estimate"
              subtitle="Tell us what needs to go and we'll help you take the next step."
            />
          </Reveal>
        </div>
      </section>
      <ServiceAreas tone="muted" />
    </div>
  );
}
