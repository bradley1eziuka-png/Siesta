import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, Loader2, ArrowRight, AlertTriangle, Phone, Mail } from "lucide-react";
import { business, launch } from "@/lib/business";
import { estimateOptions, type EstimateOption } from "@/lib/estimate-options";

interface EstimateFormProps {
  variant?: "hero" | "inline";
  title?: string;
  subtitle?: string;
  defaultWhat?: EstimateOption;
  /** Optional city to prefill the Service Location field (editable). */
  defaultLocation?: string;
}

type Status = "idle" | "submitting" | "success" | "error";

interface Lead {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  details: string;
}

export function EstimateForm({
  variant = "inline",
  title = "Request Your Free Estimate",
  subtitle = "Tell us about your junk removal or cleanout project, and we'll contact you to discuss your needs and provide an estimate.",
  defaultWhat,
  defaultLocation,
}: EstimateFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [what, setWhat] = useState<string>(defaultWhat ?? "");
  const [errorMsg, setErrorMsg] = useState("");
  const [lead, setLead] = useState<Lead | null>(null);
  const [sourcePage, setSourcePage] = useState("");

  // Hidden "Source Page" field: the page the visitor submitted from.
  useEffect(() => {
    setSourcePage(window.location.href);
  }, []);

  const endpoint = launch.estimateFormEndpoint;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;
    const fd = new FormData(form);

    const data: Lead = {
      name: String(fd.get("name") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      service: String(fd.get("service") ?? ""),
      location: String(fd.get("location") ?? "").trim(),
      details: String(fd.get("details") ?? "").trim(),
    };
    setLead(data);

    // Safety guard: with no endpoint configured, never fake a success state.
    if (!endpoint) {
      setErrorMsg(SUBMIT_ERROR);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          source_page: String(fd.get("source_page") ?? "") || window.location.href,
          // Formspree honeypot: must stay empty for real visitors.
          _gotcha: String(fd.get("_gotcha") ?? ""),
          _subject: `New estimate request — ${business.name}`,
        }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      // Success only after Formspree confirms. Reset the form and its state.
      form.reset();
      setWhat(defaultWhat ?? "");
      setStatus("success");
    } catch {
      // Entered values are kept (the form stays mounted) so the visitor can retry.
      setErrorMsg(SUBMIT_ERROR);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={[
          "flex flex-col items-center justify-center rounded-2xl border border-border bg-card text-center shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]",
          variant === "hero" ? "p-8 lg:p-10" : "p-8 lg:p-12",
        ].join(" ")}
      >
        <div className="grid h-14 w-14 place-items-center rounded-full bg-accent/20 text-accent-ink">
          <CheckCircle2 className="h-8 w-8" strokeWidth={2.2} />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-foreground">Request received</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thank you for requesting a free estimate! {business.name} has received your inquiry and
          will be in touch shortly to discuss your project.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setWhat(defaultWhat ?? "");
            setLead(null);
          }}
          className="mt-5 text-sm font-semibold text-accent-ink hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  const mailto = lead
    ? `${business.emailHref}?subject=${encodeURIComponent(
        `Estimate request — ${lead.service || "Junk removal"}`,
      )}&body=${encodeURIComponent(
        [
          `Name: ${lead.name}`,
          `Phone: ${lead.phone}`,
          lead.email && `Email: ${lead.email}`,
          `Service needed: ${lead.service}`,
          `Service location: ${lead.location}`,
          lead.details && `Project details: ${lead.details}`,
        ]
          .filter(Boolean)
          .join("\n"),
      )}`
    : business.emailHref;

  return (
    <div
      className={[
        "rounded-2xl border border-border bg-card shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)]",
        variant === "hero" ? "p-6 lg:p-7" : "p-7 lg:p-9",
      ].join(" ")}
    >
      <div className="mb-5">
        {/* Hero form sits directly under the page H1, so it uses h2 to keep the outline in order. */}
        {variant === "hero" ? (
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">{title}</h2>
        ) : (
          <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">{title}</h3>
        )}
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
      </div>
      <form
        onSubmit={onSubmit}
        className="grid grid-cols-1 gap-3.5"
        aria-busy={status === "submitting"}
      >
        <Field label="Full Name" htmlFor="est-name" required>
          <input
            id="est-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Doe"
            className={inputClass}
          />
        </Field>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <Field label="Phone Number" htmlFor="est-phone" required>
            <input
              id="est-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              pattern="(\D*\d){10,}\D*"
              title="Enter a phone number with area code, e.g. (941) 555-0123"
              placeholder="(941) 555-0123"
              className={inputClass}
            />
          </Field>
          <Field label="Email" htmlFor="est-email" optional>
            <input
              id="est-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={inputClass}
            />
          </Field>
        </div>
        <Field label="Service Needed" htmlFor="est-what" required>
          <select
            id="est-what"
            name="service"
            required
            value={what}
            onChange={(e) => setWhat(e.target.value)}
            className={[inputClass, "appearance-none bg-card"].join(" ")}
          >
            <option value="" disabled>
              Select a service…
            </option>
            {estimateOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Service Location" htmlFor="est-location" required>
          <input
            id="est-location"
            name="location"
            type="text"
            required
            defaultValue={defaultLocation}
            autoComplete="address-level2"
            placeholder="City or ZIP code, e.g. Sarasota"
            className={inputClass}
          />
        </Field>
        <Field label="Project Details" htmlFor="est-details" optional>
          <textarea
            id="est-details"
            name="details"
            rows={3}
            placeholder="Describe the items you need removed or the property you need cleared..."
            className={[inputClass, "resize-none"].join(" ")}
          />
        </Field>
        <input type="hidden" name="source_page" value={sourcePage} />
        {/* Honeypot — hidden from people and assistive tech. */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label>
            Leave this field empty
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {status === "error" && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm"
          >
            <p className="flex items-start gap-2 font-semibold text-foreground">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
                strokeWidth={2.4}
              />
              {errorMsg}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground"
              >
                <Phone className="h-3.5 w-3.5 text-accent" strokeWidth={2.6} /> Call{" "}
                {business.phone}
              </a>
              <a
                href={mailto}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-bold text-foreground"
              >
                <Mail className="h-3.5 w-3.5 text-accent-ink" strokeWidth={2.6} /> Email us instead
              </a>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-accent mt-1 flex items-center justify-center gap-2 px-5 py-3 text-sm disabled:opacity-80"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.4} /> Submitting...
            </>
          ) : (
            <>
              Request a Free Estimate <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
            </>
          )}
        </button>
        <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
          Free estimate, no obligation. By submitting, you agree that {business.name} may contact
          you by phone or email about your request. See our{" "}
          <Link to="/privacy" className="font-semibold underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </div>
  );
}

const SUBMIT_ERROR =
  "We couldn't submit your request. Please try again or call us directly at (941) 914-1729.";

const inputClass =
  "w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none transition-all placeholder:text-muted-foreground/70 focus:border-accent-ink focus:ring-2 focus:ring-accent/40";

function Field({
  label,
  htmlFor,
  required,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-[13px] font-semibold text-foreground">
        {label}
        {required && (
          <span className="ml-1 text-accent-ink" aria-hidden="true">
            *
          </span>
        )}
        {optional && (
          <span className="ml-1.5 text-[11px] font-medium text-muted-foreground">(optional)</span>
        )}
      </span>
      {children}
    </label>
  );
}
