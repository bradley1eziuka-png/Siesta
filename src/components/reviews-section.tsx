import { Star, Quote } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { reviews } from "@/lib/reviews";

// Reusable reviews grid. Renders nothing until verified reviews are added to
// src/lib/reviews.ts — no placeholder, fake, or template reviews are shown.
export function ReviewsGrid() {
  if (reviews.length === 0) return null;
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {reviews.map((r, i) => (
        <Reveal key={`${r.name}-${i}`} delay={i * 80}>
          <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
            <Quote className="h-7 w-7 text-accent-ink/40" strokeWidth={2} />
            {typeof r.rating === "number" && (
              <div className="mt-3 flex gap-0.5" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: r.rating }).map((_, k) => (
                  <Star
                    key={k}
                    className="h-4 w-4 fill-accent-ink text-accent-ink"
                    strokeWidth={0}
                  />
                ))}
              </div>
            )}
            <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {r.quote}
            </blockquote>
            <figcaption className="mt-5 border-t border-border pt-4 text-sm">
              <p className="font-semibold text-foreground">{r.name}</p>
              {r.detail && <p className="text-xs text-muted-foreground">{r.detail}</p>}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
