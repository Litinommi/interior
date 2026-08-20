import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

interface ImageLike {
  label: string;
  src?: string;
}

export function BeforeAfterSlider({ before, after }: { before: ImageLike; after: ImageLike }) {
  const [percent, setPercent] = useState(50);

  return (
    <div className="relative aspect-16/10 select-none overflow-hidden rounded-2xl">
      <div className="absolute inset-0">
        <PlaceholderImage image={after} showLabel={false} />
      </div>

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        <PlaceholderImage image={before} showLabel={false} />
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 flex -translate-x-1/2 items-center"
        style={{ left: `${percent}%` }}
      >
        <div className="absolute inset-y-0 w-0.5 bg-warm-white/90" />
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-warm-white shadow-lg">
          <MoveHorizontal className="h-4 w-4 text-charcoal" aria-hidden="true" />
        </div>
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-warm-white">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-warm-white">
        After
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={percent}
        onChange={(e) => setPercent(Number(e.target.value))}
        aria-label="Drag to compare before and after"
        className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
      />
    </div>
  );
}
