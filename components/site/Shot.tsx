import { SmartImage } from "@/components/ui/SmartImage";
import { imageMeta } from "@/content/image-meta";

const FRAME =
  "rounded-xl bg-surface shadow-[0_20px_50px_-18px_rgba(17,21,20,0.35)] ring-1 ring-black/5";

/**
 * Shows a project screenshot whole — never cropped — with rounded corners and a soft shadow.
 *
 * - Default: the image keeps its natural size, scaled down to fit its parent.
 * - `fit`: the image grows as big as possible inside its parent box (which must have a size,
 *   e.g. an absolutely positioned area), still keeping its exact shape. Use this in cards.
 */
export function Shot({
  src,
  alt,
  sizes,
  priority,
  fit = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  fit?: boolean;
  className?: string;
}) {
  if (fit) {
    const meta = imageMeta[src];
    const ratio = meta ? meta.width / meta.height : 16 / 10;
    return (
      <div className="absolute inset-0 flex items-center justify-center" style={{ containerType: "size" }}>
        <div
          className={`relative overflow-hidden ${FRAME} ${className}`}
          style={{ width: `min(100cqw, ${(100 * ratio).toFixed(3)}cqh)`, aspectRatio: String(ratio) }}
        >
          <SmartImage src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
        </div>
      </div>
    );
  }

  return (
    <SmartImage
      src={src}
      alt={alt}
      sizes={sizes}
      priority={priority}
      className={`block h-auto max-h-full w-auto max-w-full object-contain ${FRAME} ${className}`}
    />
  );
}
