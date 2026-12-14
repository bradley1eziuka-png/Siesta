import type { Photo } from "@/lib/images";

/**
 * <img> for a catalogued Photo: intrinsic width/height (no layout shift),
 * responsive srcset, lazy by default. Pass `eager` only for above-the-fold images.
 */
export function PhotoImg({
  photo,
  sizes,
  eager = false,
  decorative = false,
  className = "",
}: {
  photo: Photo;
  sizes: string;
  eager?: boolean;
  decorative?: boolean;
  className?: string;
}) {
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={photo.srcSet ? sizes : undefined}
      alt={decorative ? "" : photo.alt}
      aria-hidden={decorative || undefined}
      width={photo.width}
      height={photo.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}
