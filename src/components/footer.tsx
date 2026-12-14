import { Link } from "@tanstack/react-router";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import { business, serviceAreas } from "@/lib/business";
import { services } from "@/lib/services";
import { reviewsPageEnabled as hasReviews } from "@/lib/reviews";
import { Logo } from "@/components/logo";

const linkClass = "text-sm text-primary-foreground/80 transition-colors hover:text-accent";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1400px] px-4 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex" aria-label={`${business.name} home`}>
              <Logo className="h-16" sizes="175px" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              {business.name} is a locally owned and operated junk removal company providing
              residential cleanouts, furniture removal, light demolition, and hauling services
              throughout {business.city}, {business.region}, and surrounding communities.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li className="flex items-center gap-2 font-semibold">
                <Phone className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.4} />
                <a href={business.phoneHref} className="text-primary-foreground hover:text-accent">
                  {business.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.4} />
                <a
                  href={business.emailHref}
                  className="break-all text-primary-foreground/85 hover:text-accent"
                >
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-primary-foreground/70">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.4} />
                <span>
                  Mon–Sat: 8:00 AM–7:00 PM
                  <br />
                  Sunday: Closed
                </span>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/60">
              Services
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to="/services/$slug" params={{ slug: s.slug }} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/60">
              Company
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              <li>
                <Link to="/how-it-works" className={linkClass}>
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/about" className={linkClass}>
                  About
                </Link>
              </li>
              <li>
                <Link to="/gallery" className={linkClass}>
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/service-areas" className={linkClass}>
                  Service Areas
                </Link>
              </li>
              {hasReviews && (
                <li>
                  <Link to="/reviews" className={linkClass}>
                    Reviews
                  </Link>
                </li>
              )}
              <li>
                <Link to="/contact" className={linkClass}>
                  Contact
                </Link>
              </li>
            </ul>
            <h3 className="mt-8 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/60">
              Legal
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5">
              <li>
                <Link to="/privacy" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className={linkClass}>
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Service area + CTA */}
          <div className="md:col-span-3">
            <h3 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/60">
              <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={2.4} /> Service Areas
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">
              {serviceAreas.join(" · ")}
            </p>
            <Link
              to="/service-areas"
              className="mt-3 inline-block text-sm font-semibold text-accent hover:underline"
            >
              View all service areas
            </Link>
            <Link
              to="/contact"
              className="btn-accent mt-5 inline-flex items-center justify-center px-4 py-2.5 text-sm"
            >
              Get a Free Estimate
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/65 sm:flex-row sm:items-center">
          <p>
            © {year} {business.legalName}. All rights reserved.
          </p>
          <div className="flex flex-col gap-1.5 sm:items-end">
            <p>Professional junk removal &amp; property cleanouts in Sarasota, FL.</p>
            <a
              href="https://getarclo.com"
              target="_blank"
              rel="noopener"
              className="transition-colors hover:text-accent"
            >
              Website by Arclo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
