import Image, { type ImageProps } from "next/image";
import { imageMeta } from "@/content/image-meta";

type SmartImageProps = Omit<ImageProps, "src" | "width" | "height" | "placeholder" | "blurDataURL"> & {
  /** Path under /public, e.g. "/media/projects/libratrack.jpg". */
  src: string;
};

/**
 * next/image for images in /public that are referenced by string path.
 * Looks up the intrinsic size and a tiny blur placeholder from the generated
 * content/image-meta.ts (run `node scripts/generate-image-meta.mjs` after adding images),
 * so the browser reserves space (no layout shift), shows a blurred preview while the
 * full-quality file loads, and gets a right-sized WebP/AVIF instead of the original.
 * Unknown paths (e.g. remote URLs) fall back to a plain, unoptimized image.
 */
export function SmartImage({ src, alt, ...rest }: SmartImageProps) {
  const meta = imageMeta[src];
  if (!meta) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={rest.className} style={rest.fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...rest.style } : rest.style} loading={rest.loading} />;
  }
  // With `fill` the parent sizes the image, so width/height must not be passed (next/image throws).
  const size = rest.fill ? {} : { width: meta.width, height: meta.height };
  return <Image src={src} alt={alt} {...size} placeholder="blur" blurDataURL={meta.blur} {...rest} />;
}
