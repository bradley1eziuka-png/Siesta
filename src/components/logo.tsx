import { brand } from "@/lib/images";

// The supplied logo has white lettering and a black outline, so it is always
// placed on a dark (brand black) surface. Aspect ratio is preserved via
// width/height + `w-auto`.
export function Logo({
  className = "h-11",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={brand.logo.src}
      alt={brand.logo.alt}
      width={brand.logo.width}
      height={brand.logo.height}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      className={["w-auto select-none", className].join(" ")}
    />
  );
}
