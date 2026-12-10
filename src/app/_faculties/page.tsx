import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PhotoGrid from "@/components/PhotoGrid";
import { getFacultyImages } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Faculties — Oxford Public School, Kotulpur",
  description:
    "Meet the teachers and staff of Oxford Public School, Kotulpur.",
};

export default function FacultiesPage() {
  const images = getFacultyImages();

  return (
    <>
      <PageHero
        eyebrow="Faculties"
        title="The people who guide every child"
        description="Our teachers and staff bring together subject expertise, patience, and a genuine care for how each student learns."
      />

      <section>
        <div className="container-max py-12 sm:py-16">
          <PhotoGrid
            images={images}
            showCategory={false}
            emptyMessage="Faculty photos will be added here soon."
          />
        </div>
      </section>
    </>
  );
}
