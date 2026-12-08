import { launch } from "./business";

/** Hostname of the one approved production origin, e.g. "www.siestakeyjunkers.com". */
const productionHost = launch.siteUrl ? new URL(launch.siteUrl).hostname : "";

/**
 * True only for the approved production domain. Vercel preview URLs
 * (*.vercel.app), the apex domain before it redirects, localhost, and any other
 * host are NOT production and must never be indexed.
 */
export function isProductionHost(host: string | null | undefined) {
  if (!host || !productionHost) return false;
  return host.toLowerCase().replace(/:\d+$/, "") === productionHost;
}

/** Host the visitor actually requested (Vercel/proxies set x-forwarded-host). */
export function requestHost(headers: Headers) {
  const forwarded = headers.get("x-forwarded-host");
  return (forwarded ? forwarded.split(",")[0].trim() : headers.get("host")) ?? "";
}
