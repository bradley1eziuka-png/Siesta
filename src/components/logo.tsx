import { brand } from "@/lib/images";

// The supplied logo has white lettering and a black outline, so it is always
// placed on a dark (brand black) surface. Aspect ratio is preserved via
// width/height + `w-auto`.
export function Logo({
  className = "h-11",
  priority = false,
  sizes = "(min-width: 1024px) 152px, (min-width: 640px) 131px, 121px",
}: {
  className?: string;
  priority?: boolean;
  /** Rendered width hint for srcset selection (defaults to the header sizes). */
  sizes?: string;
}) {
  return (
    <img
      src={brand.logo.src}
      srcSet={brand.logo.srcSet}
      sizes={sizes}
      alt={brand.logo.alt}
      width={brand.logo.width}
      height={brand.logo.height}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      className={["w-auto select-none", className].join(" ")}
    />
  );
}
