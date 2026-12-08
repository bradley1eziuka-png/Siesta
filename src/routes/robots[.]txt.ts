import { createFileRoute } from "@tanstack/react-router";
import { launch } from "@/lib/business";
import { isProductionHost, requestHost } from "@/lib/production";

/**
 * robots.txt is host-aware: crawling is allowed (and the sitemap advertised) only
 * on the approved production domain. Any other host (preview deployments, etc.)
 * is told to stay out. Individual noindex pages (service-area pages) are handled
 * by their robots meta tag, not here, so crawlers can still see that tag.
 */
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const allow = launch.indexable && isProductionHost(requestHost(request.headers));
        const body = allow
          ? `User-agent: *\nAllow: /\n\nSitemap: ${launch.siteUrl}/sitemap.xml\n`
          : `User-agent: *\nDisallow: /\n`;
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=300",
          },
        });
      },
    },
  },
});
