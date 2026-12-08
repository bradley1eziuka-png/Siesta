import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { seo } from "@/lib/seo";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/terms")({
  head: () =>
    seo({
      title: "Terms of Service | Siesta Key Junkers",
      description:
        "Terms that apply to using the Siesta Key Junkers LLC website and requesting estimates for junk removal and cleanout services.",
      path: "/terms",
    }),
  component: Terms,
});

function Terms() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        text={`The terms that apply to using the ${business.name} website.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-muted-foreground lg:px-8">
          <p>
            These terms govern your use of this website and requests for services from{" "}
            {business.legalName}.
          </p>
          <Block title="Estimates">
            Estimates are based on the details you share. Final pricing may vary based on the amount
            and type of items, accessibility, and the scope of the job. Estimates are free.
          </Block>
          <Block title="Scheduling">
            Service times are arranged by mutual agreement. Please call or request an estimate to
            discuss scheduling options.
          </Block>
          <Block title="Items We Can Take">
            Some materials may not be accepted. Please tell us about everything you need removed —
            especially anything unusual — when you request an estimate so we can confirm what we can
            take.
          </Block>
          <Block title="Website Use">
            You agree to provide accurate information when requesting an estimate and not to misuse
            this site or its forms.
          </Block>
          <Block title="Contact">
            Questions? Call us at{" "}
            <a href={business.phoneHref} className="font-semibold text-accent-ink underline">
              {business.phone}
            </a>{" "}
            or email{" "}
            <a href={business.emailHref} className="font-semibold text-accent-ink underline">
              {business.email}
            </a>
            .
          </Block>
        </div>
      </section>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-lg font-bold text-foreground">{title}</h2>
      <p className="mt-2">{children}</p>
    </div>
  );
}
