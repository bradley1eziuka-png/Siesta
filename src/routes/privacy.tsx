import { createFileRoute } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { seo } from "@/lib/seo";
import { PageHero } from "./how-it-works";

export const Route = createFileRoute("/privacy")({
  head: () =>
    seo({
      title: "Privacy Policy | Siesta Key Junkers",
      description:
        "How Siesta Key Junkers LLC collects, uses, and protects information submitted through this website.",
      path: "/privacy",
    }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        text={`How ${business.legalName} handles your information.`}
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-muted-foreground lg:px-8">
          <p>
            This policy explains how {business.legalName} (&ldquo;{business.name},&rdquo;
            &ldquo;we,&rdquo; &ldquo;us&rdquo;) collects, uses, and protects information you provide
            through this website.
          </p>
          <Block title="Information We Collect">
            When you request an estimate or contact us, we collect the details you submit: your
            name, phone number, email address (optional), service location, the service you need,
            and any project details you share. We collect only what we need to respond to your
            request.
          </Block>
          <Block title="How We Use Information">
            We use the information you share to respond to estimate requests, discuss your project
            and scheduling, and follow up with you by phone or email. We do not sell your
            information.
          </Block>
          <Block title="Cookies & Analytics">
            This site may use cookies or analytics tools to understand how visitors use it. You can
            disable cookies in your browser settings.
          </Block>
          <Block title="Your Choices">
            You may decline to provide information, though that may limit our ability to prepare an
            estimate. Contact us to request updates to or removal of your information.
          </Block>
          <Block title="Contact">
            Questions about this policy? Call us at{" "}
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
