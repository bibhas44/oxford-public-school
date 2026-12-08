import fs from "fs";
import path from "path";

// Images are discovered from the filesystem at build time, so adding photos is
// a matter of dropping files into the right folder — no code change needed.
//
//   public/images/gallery/<slug>/*.jpg
//
// This module is server-only (it touches `fs`) and is safe to import from
// server components, which every page in this app is.

const GALLERY_ROOT = path.join(process.cwd(), "public", "images", "gallery");
const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i;

export type GalleryImage = {
  src: string;
  category: string;
  file: string;
};

/**
 * Categories shown on the combined /gallery page — the single source of truth.
 * To add one: add an entry here and create the matching folder under
 * public/images/gallery/<slug>/. Nothing else needs changing.
 */
export const GALLERY_CATEGORIES = [
  { slug: "sports", label: "Sports" },
  { slug: "cultural-program", label: "Cultural Program" },
  { slug: "academic", label: "Academic" },
  { slug: "co-curricular", label: "Co-curricular" },
  { slug: "activities", label: "Activities" },
  { slug: "art-and-craft", label: "Art & Craft" },
] as const;

/** Faculties is deliberately excluded from /gallery and has its own page. */
export const FACULTY_CATEGORY = "faculties";
export const FACULTY_LABEL = "Faculties";

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number]["slug"];

export const GALLERY_SLUGS = GALLERY_CATEGORIES.map((c) => c.slug);

export function categoryLabel(slug: string): string {
  if (slug === FACULTY_CATEGORY) return FACULTY_LABEL;
  return GALLERY_CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
}

export function isGalleryCategory(slug: string): slug is GalleryCategory {
  return (GALLERY_SLUGS as readonly string[]).includes(slug);
}

/** Files in one category folder, sorted by filename for a predictable order. */
export function readCategory(slug: string): GalleryImage[] {
  const dir = path.join(GALLERY_ROOT, slug);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => IMAGE_EXT.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => ({
      src: `/images/gallery/${slug}/${file}`,
      category: slug,
      file,
    }));
}

/** Cover image for a category tile — the first file in its folder. */
export function readCover(slug: string): string | null {
  return readCategory(slug)[0]?.src ?? null;
}

// Deterministic PRNG. A seeded shuffle keeps the "random" order stable across
// builds — using Math.random would reshuffle every deploy and bust image caches
// for no reason.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher–Yates using the seeded PRNG, so the result is reproducible. */
export function stableShuffle<T>(items: T[], seed = 20260814): T[] {
  const random = mulberry32(seed);
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Images for the combined gallery, excluding Faculties.
 *
 * When `firstCategory` is given, that category's images lead (in filename
 * order) and everything else follows as one shuffled mix — so arriving from the
 * Sports tile puts Sports on top without hiding the rest.
 */
export function getGalleryImages(firstCategory?: string): GalleryImage[] {
  const all = GALLERY_SLUGS.flatMap((slug) => readCategory(slug));

  if (!firstCategory) return stableShuffle(all);

  const lead = all.filter((img) => img.category === firstCategory);
  const rest = all.filter((img) => img.category !== firstCategory);

  // Vary the seed per category so each entry point gets a different mix.
  const seed = 20260814 + firstCategory.length * 7919;
  return [...lead, ...stableShuffle(rest, seed)];
}

export function getFacultyImages(): GalleryImage[] {
  return readCategory(FACULTY_CATEGORY);
}

/**
 * True when a path under /public actually exists — lets a component fall back
 * to a placeholder instead of rendering a broken image.
 */
export function publicFileExists(publicPath: string): boolean {
  const rel = publicPath.replace(/^\//, "");
  return fs.existsSync(path.join(process.cwd(), "public", rel));
}
