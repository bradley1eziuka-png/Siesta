import { createFileRoute } from "@tanstack/react-router";
import { launch } from "@/lib/business";
import { services } from "@/lib/services";
import { areaPages } from "@/lib/service-areas";
import { reviewsPageEnabled as hasReviews } from "@/lib/reviews";

/**
 * Sitemap lists ONLY canonical, indexable, 200-status URLs:
 *  - noindex service-area pages (AreaPage.indexable === false) are left out
 *  - /reviews is left out until verified reviews exist (it redirects home)
 * No <lastmod>: we have no reliable per-page modification dates, and a made-up
 * date is worse than none.
 */
export function sitemapPaths() {
  return [
    "/",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/service-areas",
    ...areaPages.filter((a) => a.indexable).map((a) => `/service-areas/${a.slug}`),
    "/how-it-works",
    "/about",
    "/gallery",
    ...(hasReviews ? ["/reviews"] : []),
    "/contact",
    "/privacy",
    "/terms",
  ];
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const xml =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          sitemapPaths()
            .map((p) => `  <url><loc>${launch.siteUrl}${p === "/" ? "/" : p}</loc></url>`)
            .join("\n") +
          `\n</urlset>\n`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
