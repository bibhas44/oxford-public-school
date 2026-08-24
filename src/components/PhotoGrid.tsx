import Image from "next/image";
import type { GalleryImage } from "@/lib/gallery";

const CATEGORY_LABELS: Record<string, string> = {
  sports: "Sports",
  "cultural-program": "Cultural Program",
  academic: "Academic",
  "co-curricular": "Co-curricular",
  activities: "Activities",
  faculties: "Faculties",
};

export default function PhotoGrid({
  images,
  showCategory = true,
  emptyMessage = "Photos will be added here soon.",
}: {
  images: GalleryImage[];
  showCategory?: boolean;
  emptyMessage?: string;
}) {
  if (images.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center gap-2 p-16 text-center">
        <p className="font-display text-lg font-semibold text-ink">
          No photos yet
        </p>
        <p className="max-w-sm text-sm text-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {images.map((image, i) => (
        <figure
          key={image.src}
          className="card group relative aspect-[4/3] overflow-hidden"
        >
          <Image
            src={image.src}
            alt=""
            fill
            // First row loads eagerly; the rest lazy-load as the visitor scrolls.
            priority={i < 4}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {showCategory && CATEGORY_LABELS[image.category] && (
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/85 to-transparent px-3 pb-2 pt-8 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
              {CATEGORY_LABELS[image.category]}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
