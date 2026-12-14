// Verified Google reviews for Siesta Key Junkers LLC. Review text, names and
// ratings are reproduced exactly as published on the Google Business Profile
// (no editing, shortening or grammar fixes). Add future reviews to the END of
// the `reviews` array (or reorder to taste) and update `googleRating` /
// `googleReviewCount` / `reviewsLastVerified` to match the live profile.
// Never add invented names, ratings or counts.
export interface Review {
  name: string;
  /** 1–5 star rating given by the reviewer. */
  rating: number;
  /** Complete, unmodified review text. */
  text: string;
}

/** Overall Google rating and total review count — the single source of truth. */
export const googleRating = 5.0;
export const googleReviewCount = 9;
export const reviewsLastVerified = "2026-12-14";

/** Set these once the verified URLs are available; the buttons stay hidden while null. */
export const googleMapsUrl: string | null = null;
export const googleReviewUrl: string | null = null;

// Display order is intentional (strongest / most specific reviews first).
export const reviews: Review[] = [
  {
    name: "Manuel Sulbaran",
    rating: 5,
    text: "Great experience with Siesta Key Junkers! They were right on time, super polite, and got everything hauled away quickly. Fair pricing and zero hassle. Would definitely recommend",
  },
  {
    name: "Justice Bassamore",
    rating: 5,
    text: "Great experience! He does an excellent job with junk removal around Siesta Key. He is quick, efficient, and always gets the job done in a timely manner. Very professional, hardworking, and kind. You can tell he takes pride in his work and cares about doing a good job. Highly recommend his services!",
  },
  {
    name: "Kylee Thomas",
    rating: 5,
    text: "Got a quote same day, and got it taken care of all in the same day. Thanks again!",
  },
  {
    name: "marcel",
    rating: 5,
    text: "These boys took all my junk away from my old dishwasher to some shelves i didnt want anymore! Amazing work guys.!",
  },
  {
    name: "landon corey",
    rating: 5,
    text: "Cameron was very professional , very helpful and a didn’t waste my time , will use his business again",
  },
  {
    name: "Brayan Agustin",
    rating: 5,
    text: "Great work called them up got my junk all taken out my place. Need someone that responds fast and does a great job call these guys.",
  },
  {
    name: "rihanna",
    rating: 5,
    text: "Fast and reliable service. Everything was handled smoothly and great service. Thank you!",
  },
  {
    name: "Cohen Frye",
    rating: 5,
    text: "Did an amazing job fast and professional",
  },
  {
    name: "Alexis Hamilton",
    rating: 5,
    text: "Extremely professional and hardworking!",
  },
];

export const hasReviews = reviews.length > 0;

/**
 * The standalone /reviews page, its nav/footer links and its sitemap entry stay
 * off (the homepage section is the only reviews surface). Flip to true to
 * activate them together.
 */
export const reviewsPageEnabled = false;
