import { ImageIcon } from "lucide-react";

interface ImageLike {
  label: string;
  src?: string;
}

/**
 * Renders a real image when `src` is available, otherwise an elegant
 * neutral placeholder frame labeled with the room/stage — never a stock
 * photo standing in for real project work.
 */
export function PlaceholderImage({
  image,
  className = "",
  priority = false,
  showLabel = true,
}: {
  image: ImageLike;
  className?: string;
  priority?: boolean;
  /** Set false when the label would collide with UI overlaid on top (e.g. a slider handle). */
  showLabel?: boolean;
}) {
  if (image.src) {
    return (
      <img
        src={image.src}
        alt={image.label}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${image.label} — photo coming soon`}
      className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-beige via-off-white to-sand/60 text-wood-dark ${className}`}
    >
      <ImageIcon className="h-8 w-8 opacity-40" aria-hidden="true" />
      {showLabel && (
        <span className="px-4 text-center text-xs font-medium uppercase tracking-wide opacity-70">
          {image.label}
        </span>
      )}
    </div>
  );
}
