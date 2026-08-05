import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { academicStages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Academics — Oxford Public School, Kotulpur",
  description:
    "C.B.S.E.-aligned English medium curriculum for primary years, built for conceptual clarity.",
};

const subjects = [
  "English",
  "Mathematics",
  "Environmental Studies",
  "Bengali (Second Language)",
  "General Knowledge",
  "Computer Basics",
  "Art & Craft",
  "Physical Education",
];

const approach = [
  {
    title: "Daily Practice, Clear Feedback",
    description:
      "Short, consistent practice blocks with feedback that helps children correct course early.",
  },
  {
    title: "Small Class Attention",
    description:
      "Teachers who track each child's progress individually, not just at term-end.",
  },
  {
    title: "Assessment, Not Just Exams",
    description:
      "Regular low-stakes checks build exam readiness without exam anxiety.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Built for conceptual clarity, not just marks"
        description="A steady, structured path from first concepts to exam-ready confidence."
      />

      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Curriculum path"
            title="A three-stage foundation"
            description="Every grade builds on the last, moving from basics to independent, curious learning."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {academicStages.map((stage) => (
              <div key={stage.stage} className="card p-6">
                <p className="eyebrow">{stage.stage}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-navy">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper-2">
        <div className="container-max grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Core subjects"
              title="C.B.S.E.-aligned, English medium"
              description="Every subject is mapped to C.B.S.E. expectations for the grade, taught in English medium."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {subjects.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-navy"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            {approach.map((a) => (
              <div key={a.title} className="card p-6">
                <h3 className="font-display text-base font-semibold text-navy">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {a.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-max flex flex-wrap items-center justify-between gap-6 py-16 sm:py-20">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy">
              See academics in action
            </h2>
            <p className="mt-2 text-sm text-muted">
              Explore our co-curricular programmes and how they support the
              classroom.
            </p>
          </div>
          <Link href="/co-curricular" className="btn btn-primary">
            Explore Co-curricular
          </Link>
        </div>
      </section>
    </>
  );
}
