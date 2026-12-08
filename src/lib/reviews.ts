// Verified customer reviews. NONE have been supplied yet, so this stays empty
// and every reviews surface (homepage section, /reviews page, nav/footer
// links) is hidden. Add only real, attributable reviews here — never invented
// names, ratings, or counts.
export interface Review {
  quote: string;
  name: string;
  detail?: string;
  /** 1–5. Only set if the reviewer actually gave a star rating. */
  rating?: number;
}

export const reviews: Review[] = [];
export const hasReviews = reviews.length > 0;
