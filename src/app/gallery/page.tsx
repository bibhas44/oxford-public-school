import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PhotoGrid from "@/components/PhotoGrid";
import GalleryNav from "@/components/GalleryNav";
import { getGalleryImages } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Photo Gallery — Oxford Public School, Kotulpur",
  description:
    "Photos from sports, cultural programs, academics, and activities at Oxford Public School, Kotulpur.",
};

export default function GalleryPage() {
  const images = getGalleryImages();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Life at Oxford Public School"
        description="Moments from sports, cultural programs, classrooms, and everything in between."
      />

      <section>
        <div className="container-max py-12 sm:py-16">
          <GalleryNav active={null} />
          <div className="mt-8">
            <PhotoGrid images={images} />
          </div>
        </div>
      </section>
    </>
  );
}
