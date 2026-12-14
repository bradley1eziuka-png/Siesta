import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Reveal } from "@/components/reveal";
import {
  reviews,
  googleRating,
  googleReviewCount,
  googleMapsUrl,
  googleReviewUrl,
  type Review,
} from "@/lib/reviews";

// Official multicolored Google "G".
export function GoogleG({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function GoldStars({
  count = 5,
  className = "h-5 w-5",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className={`${className} fill-[#FBBC04] text-[#FBBC04]`}
          strokeWidth={0}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

const avatarColors = ["#1a73e8", "#188038", "#c5221f", "#b06000", "#8430ce", "#0b7285"];

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

// Traditional Google review card. Always white, regardless of the section behind it.
export function GoogleReviewCard({ review, index }: { review: Review; index: number }) {
  return (
    <figure className="flex h-full flex-col rounded-xl border border-[#dadce0] bg-white p-5 text-[#202124] shadow-[0_1px_3px_rgba(60,64,67,0.15),0_4px_12px_rgba(60,64,67,0.08)] sm:p-6">
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-base font-medium text-white"
          style={{ backgroundColor: avatarColors[index % avatarColors.length] }}
        >
          {initials(review.name)}
        </span>
        <div className="min-w-0 flex-1">
          <figcaption className="truncate text-[15px] font-bold leading-tight text-[#202124]">
            {review.name}
          </figcaption>
          <div className="mt-1.5">
            <GoldStars count={review.rating} className="h-[18px] w-[18px]" />
          </div>
        </div>
        <GoogleG className="h-6 w-6 shrink-0" />
      </div>
      <blockquote className="mt-4 text-[15px] leading-relaxed text-[#3c4043]">
        {review.text}
      </blockquote>
    </figure>
  );
}

// Plain grid (used by the optional standalone /reviews page).
export function ReviewsGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {reviews.map((r, i) => (
        <GoogleReviewCard key={`${r.name}-${i}`} review={r} index={i} />
      ))}
    </div>
  );
}

export function RatingSummary({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl border border-[#dadce0] bg-white px-5 py-3 text-[#202124] shadow-[0_1px_3px_rgba(60,64,67,0.15)] ${className}`}
    >
      <GoogleG className="h-7 w-7" />
      <span className="font-display text-3xl font-extrabold leading-none">
        {googleRating.toFixed(1)}
      </span>
      <GoldStars className="h-6 w-6" />
      <span className="text-sm font-medium text-[#5f6368]">
        Based on {googleReviewCount} Google reviews
      </span>
    </div>
  );
}

// Scroll-snap carousel. All cards are in the server-rendered HTML; JS only adds
// arrows / dots / keyboard handling on top of native scrolling and swiping.
export function ReviewsCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [pages, setPages] = useState(reviews.length);
  const [page, setPage] = useState(0);
  const perViewRef = useRef(1);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.children[0] as HTMLElement | undefined;
    if (!first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const perView = Math.max(1, Math.round((el.clientWidth + gap) / (first.offsetWidth + gap)));
    perViewRef.current = perView;
    const total = Math.max(1, Math.ceil(reviews.length / perView));
    setPages(total);
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 1) return setPage(0);
    if (el.scrollLeft >= max - 2) return setPage(total - 1);
    const step = (first.offsetWidth + gap) * perView;
    setPage(Math.min(total - 1, Math.round(el.scrollLeft / step)));
  }, []);

  useEffect(() => {
    measure();
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [measure]);

  const goTo = (p: number) => {
    const el = trackRef.current;
    if (!el) return;
    const target = Math.max(0, Math.min(pages - 1, p));
    const card = el.children[
      Math.min(reviews.length - 1, target * perViewRef.current)
    ] as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(page + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(page - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(pages - 1);
    }
  };

  const btn =
    "grid h-10 w-10 place-items-center rounded-full border border-border bg-white text-[#202124] shadow-sm transition-colors hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white";

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Google customer reviews">
      <ul
        ref={trackRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-label="Customer reviews. Use the left and right arrow keys to browse."
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth px-0.5 pb-4 pt-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink motion-reduce:scroll-auto"
      >
        {reviews.map((r, i) => (
          <li
            key={`${r.name}-${i}`}
            aria-label={`Review ${i + 1} of ${reviews.length}`}
            className="min-w-0 shrink-0 basis-full snap-start md:basis-[calc((100%-1rem)/2)] lg:basis-[calc((100%-2rem)/3)]"
          >
            <GoogleReviewCard review={r} index={i} />
          </li>
        ))}
      </ul>
      <div className="mt-2 flex items-center justify-center gap-4">
        <button
          type="button"
          className={btn}
          onClick={() => goTo(page - 1)}
          disabled={page <= 0}
          aria-label="Previous reviews"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-1" role="group" aria-label="Review pages">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to review page ${i + 1} of ${pages}`}
              aria-current={i === page ? "true" : undefined}
              className="grid h-6 w-5 place-items-center"
            >
              <span
                className={`block h-2 rounded-full transition-all ${
                  i === page ? "w-5 bg-accent-ink" : "w-2 bg-[#bdc1c6]"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          className={btn}
          onClick={() => goTo(page + 1)}
          disabled={page >= pages - 1}
          aria-label="Next reviews"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

// Homepage / reusable section: heading, rating summary, carousel and (only when
// verified URLs are configured) the Google profile links.
export function GoogleReviewsSection({ id = "reviews" }: { id?: string }) {
  if (reviews.length === 0) return null;
  const linkBtn =
    "inline-flex items-center justify-center rounded-xl border border-border bg-white px-5 py-3 text-sm font-bold text-[#202124] shadow-sm transition-colors hover:bg-secondary";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-20 bg-secondary/60 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
            Customer Reviews
          </span>
          <h2
            id={`${id}-heading`}
            className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            See What Our Customers Are Saying
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            See why homeowners and businesses throughout Siesta Key, Sarasota, and the surrounding
            areas trust Siesta Key Junkers for their junk removal needs.
          </p>
          <RatingSummary className="mt-6" />
        </Reveal>
        <div className="mt-10">
          <ReviewsCarousel />
        </div>
        {(googleMapsUrl || googleReviewUrl) && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {googleMapsUrl && (
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className={linkBtn}>
                Read All Google Reviews
              </a>
            )}
            {googleReviewUrl && (
              <a
                href={googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkBtn}
              >
                Leave Us a Google Review
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// Compact hero indicator; smoothly scrolls to the reviews section.
export function HeroRatingBadge({ targetId = "reviews" }: { targetId?: string }) {
  return (
    <a
      href={`#${targetId}`}
      onClick={(e) => {
        const el = document.getElementById(targetId);
        if (!el) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", `#${targetId}`);
      }}
      aria-label={`${googleRating.toFixed(1)} stars on Google, ${googleReviewCount} reviews. Jump to reviews.`}
      className="inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-full border border-primary-foreground/30 bg-primary-foreground/15 py-1.5 pl-1.5 pr-3 text-sm font-bold sm:gap-2.5 sm:py-2 sm:pl-2 sm:pr-4 sm:text-base text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/20"
    >
      <span className="grid h-8 w-8 place-items-center rounded-full bg-white">
        <GoogleG className="h-5 w-5" />
      </span>
      <GoldStars className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
      <span>
        {googleRating.toFixed(1)} on Google <span aria-hidden="true">·</span> {googleReviewCount}{" "}
        Reviews
      </span>
    </a>
  );
}
