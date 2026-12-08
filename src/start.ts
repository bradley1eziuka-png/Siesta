import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { isProductionHost, requestHost } from "./lib/production";

import { renderErrorPage } from "./lib/error-page";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Only the approved production domain may be indexed. Every other host (Vercel
// preview/deployment URLs, localhost, ...) gets a noindex header on app responses.
const indexingMiddleware = createMiddleware().server(async ({ request, next }) => {
  if (!isProductionHost(requestHost(request.headers))) {
    setResponseHeader("X-Robots-Tag", "noindex, nofollow");
  }
  return next();
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, indexingMiddleware, csrfMiddleware],
}));
