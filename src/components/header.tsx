import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { reviewsPageEnabled as hasReviews } from "@/lib/reviews";
import { Logo } from "@/components/logo";

const navItems = [
  { label: "How It Works", to: "/how-it-works" },
  { label: "About", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Service Areas", to: "/service-areas" },
  // Hidden until verified reviews exist (src/lib/reviews.ts).
  ...(hasReviews ? [{ label: "Reviews", to: "/reviews" }] : []),
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={[
        "sticky top-0 z-50 w-full bg-primary text-primary-foreground transition-all duration-300",
        scrolled
          ? "border-b border-primary-foreground/15 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
          : "border-b border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-4 px-4 lg:h-20 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center" aria-label={`${business.name} home`}>
          <Logo className="h-11 sm:h-12 lg:h-14" priority />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          <ServicesDropdown open={servicesOpen} onOpenChange={setServicesOpen} />
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium xl:px-3.5 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
              activeProps={{ className: "text-accent" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-1 lg:flex xl:gap-2">
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:text-accent xl:px-3"
          >
            <Phone className="h-4 w-4 text-accent" strokeWidth={2.4} />
            <span className="whitespace-nowrap">{business.phone}</span>
          </a>
          <Link
            to="/contact"
            className="btn-accent inline-flex items-center justify-center whitespace-nowrap px-4 py-2.5 text-sm"
          >
            <span className="xl:hidden">Free Estimate</span>
            <span className="hidden xl:inline">Get a Free Estimate</span>
          </Link>
        </div>

        {/* Mobile: call + menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={business.phoneHref}
            aria-label={`Call ${business.name} at ${business.phone}`}
            className="flex h-10 items-center gap-2 rounded-lg bg-accent px-3 text-sm font-bold text-accent-foreground shadow-sm"
          >
            <Phone className="h-4 w-4" strokeWidth={2.6} />
            <span>Call</span>
          </a>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-primary-foreground/25 text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            <Menu className="h-5 w-5" strokeWidth={2.2} />
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-primary text-primary-foreground shadow-2xl">
            <div className="flex items-center justify-between border-b border-primary-foreground/15 px-5 py-3">
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="flex items-center"
                aria-label={`${business.name} home`}
              >
                <Logo className="h-11" priority />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-lg border border-primary-foreground/25 text-primary-foreground"
              >
                <X className="h-5 w-5" strokeWidth={2.2} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <p className="px-1 pb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground/60">
                Services
              </p>
              <div className="grid grid-cols-1 gap-0.5 pb-4">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
              <div className="h-px bg-primary-foreground/15" />
              <div className="grid grid-cols-1 gap-0.5 pt-4">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="border-t border-primary-foreground/15 p-5">
              <a
                href={business.phoneHref}
                className="mb-3 flex items-center justify-center gap-2 rounded-lg border border-primary-foreground/25 px-4 py-3 text-sm font-bold text-primary-foreground"
              >
                <Phone className="h-4 w-4 text-accent" strokeWidth={2.4} />
                {business.phone}
              </a>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="btn-accent flex items-center justify-center px-4 py-3 text-sm"
              >
                Get a Free Estimate
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function ServicesDropdown({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={() => onOpenChange(true)}
      onMouseLeave={() => onOpenChange(false)}
      onFocus={() => onOpenChange(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onOpenChange(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onOpenChange(false);
      }}
    >
      <Link
        to="/services"
        className="flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium xl:px-3.5 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
        activeProps={{ className: "text-accent" }}
        aria-haspopup="true"
        aria-expanded={open}
      >
        Services
        <ChevronDown
          className={["h-3.5 w-3.5 transition-transform", open ? "rotate-180" : ""].join(" ")}
          strokeWidth={2.4}
        />
      </Link>
      {open && (
        <div className="absolute left-1/2 top-full z-50 w-[min(92vw,600px)] -translate-x-1/2 pt-2">
          <div className="grid grid-cols-2 gap-1 rounded-2xl border border-border bg-popover p-2.5 text-popover-foreground shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]">
            {services.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                onClick={() => onOpenChange(false)}
                className="rounded-xl px-3 py-2.5 transition-colors hover:bg-secondary"
              >
                <p className="text-sm font-semibold text-foreground">{s.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
