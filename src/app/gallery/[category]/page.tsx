import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import PhotoGrid from "@/components/PhotoGrid";
import GalleryNav from "@/components/GalleryNav";
import { GALLERY_CATEGORIES, getGalleryImages } from "@/lib/gallery";

const LABELS: Record<string, string> = {
  sports: "Sports",
  "cultural-program": "Cultural Program",
  academic: "Academic",
  "co-curricular": "Co-curricular Activities",
  activities: "Activities",
};

type Params = { category: string };

export function generateStaticParams() {
  return GALLERY_CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category } = await params;
  const label = LABELS[category];
  if (!label) return {};

  return {
    title: `${label} Photos — Oxford Public School, Kotulpur`,
    description: `${label} photos from Oxford Public School, Kotulpur, alongside the rest of our gallery.`,
  };
}

export default async function GalleryCategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category } = await params;

  // Faculties lives on its own page and is not part of the combined gallery.
  if (!GALLERY_CATEGORIES.includes(category as never)) notFound();

  const images = getGalleryImages(category);
  const label = LABELS[category];

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={label}
        description={`${label} photos first, followed by the rest of school life.`}
      />

      <section>
        <div className="container-max py-12 sm:py-16">
          <GalleryNav active={category} />
          <div className="mt-8">
            <PhotoGrid
              images={images}
              emptyMessage={`${label} photos will be added here soon.`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
