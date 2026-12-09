import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import { getService } from "@/lib/services";
import { getAreaPage } from "@/lib/service-areas";

const LINK = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
const linkClass = "font-semibold text-accent-ink underline underline-offset-2 hover:no-underline";

/**
 * Renders plain text with inline internal links.
 * Markup: [[service-slug|anchor]], [[area:slug|anchor]], [[/service-areas|anchor]] or [[/contact|anchor]].
 * Unknown targets render as plain text so a typo can never create a broken link.
 */
export function RichText({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(LINK)) {
    const [whole, target, label] = m;
    out.push(text.slice(last, m.index));
    if (target === "/service-areas") {
      out.push(
        <Link key={key++} to="/service-areas" className={linkClass}>
          {label}
        </Link>,
      );
    } else if (target === "/contact") {
      out.push(
        <Link key={key++} to="/contact" className={linkClass}>
          {label}
        </Link>,
      );
    } else if (target.startsWith("area:") && getAreaPage(target.slice(5))?.indexable) {
      out.push(
        <Link
          key={key++}
          to="/service-areas/$slug"
          params={{ slug: target.slice(5) }}
          className={linkClass}
        >
          {label}
        </Link>,
      );
    } else if (getService(target)) {
      out.push(
        <Link key={key++} to="/services/$slug" params={{ slug: target }} className={linkClass}>
          {label}
        </Link>,
      );
    } else {
      out.push(label);
    }
    last = (m.index ?? 0) + whole.length;
  }
  out.push(text.slice(last));
  return (
    <>
      {out.map((n, i) => (
        <Fragment key={i}>{n}</Fragment>
      ))}
    </>
  );
}
