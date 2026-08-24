import Link from "next/link";
import { GALLERY_CATEGORIES } from "@/lib/gallery";

const LABELS: Record<string, string> = {
  sports: "Sports",
  "cultural-program": "Cultural Program",
  academic: "Academic",
  "co-curricular": "Co-curricular",
  activities: "Activities",
};

/**
 * Category shortcuts for the gallery. These do not filter — every link goes to
 * the same full set of photos, just reordered so the chosen category leads.
 */
export default function GalleryNav({ active }: { active: string | null }) {
  return (
    <nav className="flex flex-wrap gap-2" aria-label="Gallery categories">
      <Link
        href="/gallery"
        className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
          active === null
            ? "border-navy bg-navy text-white"
            : "border-line text-text/80 hover:border-navy hover:text-ink"
        }`}
      >
        All photos
      </Link>
      {GALLERY_CATEGORIES.map((slug) => (
        <Link
          key={slug}
          href={`/gallery/${slug}`}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
            active === slug
              ? "border-navy bg-navy text-white"
              : "border-line text-text/80 hover:border-navy hover:text-ink"
          }`}
        >
          {LABELS[slug]}
        </Link>
      ))}
    </nav>
  );
}
