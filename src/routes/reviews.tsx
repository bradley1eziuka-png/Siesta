import { createFileRoute, redirect, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { reviewsPageEnabled as hasReviews } from "@/lib/reviews";
import { seo } from "@/lib/seo";
import { Reveal } from "@/components/reveal";
import { ReviewsGrid } from "@/components/reviews-section";
import { PageHero } from "./how-it-works";

// This page is hidden until verified customer reviews are added to
// src/lib/reviews.ts. Until then the route redirects home, and it is not
// linked from the header, footer, or homepage.
export const Route = createFileRoute("/reviews")({
  beforeLoad: () => {
    if (!hasReviews) throw redirect({ to: "/" });
  },
  head: () =>
    seo({
      title: "Customer Reviews | Siesta Key Junkers",
      description:
        "Read what customers say about Siesta Key Junkers' junk removal and cleanout services in Sarasota, FL.",
      path: "/reviews",
    }),
  component: Reviews,
});

function Reviews() {
  return (
    <div className="overflow-x-hidden">
      <PageHero
        eyebrow="Customer Reviews"
        title="What Our Customers Say"
        text="Feedback from homeowners and property owners we've worked with."
      />
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <ReviewsGrid />
          <Reveal className="mt-10 text-center">
            <Link
              to="/contact"
              className="btn-accent inline-flex items-center gap-2 px-5 py-3 text-sm"
            >
              Get a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
