import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { academicStages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Academics — Oxford Public School, Kotulpur",
  description:
    "C.B.S.E.-based English medium curriculum from pre-primary to primary years — core subjects, co-scholastic activities, and STEM-based learning.",
};

const subjects = [
  { name: "English" },
  { name: "Mathematics" },
  { name: "Science" },
  { name: "Social Science" },
  { name: "Environmental Studies" },
  { name: "Bengali", note: "Second Language" },
  { name: "Hindi", note: "Third Language · from Class VI" },
  { name: "Computer Basics" },
  { name: "General Knowledge" },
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

const academicSupport = [
  {
    title: "Foundation Course for All",
    description:
      "Every student follows a foundation track that secures the basics before new concepts are layered on top.",
  },
  {
    title: "Additional Classes",
    description:
      "Extra sessions outside regular hours for students who need more time, and for those ready to move further ahead.",
  },
  {
    title: "Beyond the Syllabus",
    description:
      "Teaching that reaches past the prescribed textbook, so children meet ideas the exam will not ask about but life will.",
  },
  {
    title: "Special Focus on Maths & Science",
    description:
      "Added weight on the two subjects that compound hardest, with problem-solving practice built into the week.",
  },
  {
    title: "STEM-Based Learning",
    description:
      "Hands-on projects that connect science, technology, engineering, and mathematics to things children can build and test.",
  },
];

const coScholastic = [
  {
    title: "Art & Craft",
    description:
      "Colour, texture, and hands-on making that builds fine motor skill and self-expression.",
  },
  {
    title: "Games & Yoga",
    description:
      "Daily physical activity, team games, yoga, and chess — for fitness, focus, and fair play.",
  },
  {
    title: "Dance & Music",
    description:
      "Rhythm, voice, and movement practised through the year and performed at school programmes.",
  },
  {
    title: "Recitation",
    description:
      "Poetry and prose spoken aloud, building diction, memory, and the confidence to be heard.",
  },
  {
    title: "Anchoring",
    description:
      "Students host assemblies and events, learning to hold a stage and speak to an audience.",
  },
  {
    title: "Smart Class",
    description:
      "Digital boards and visual lessons that make abstract concepts easier to picture and remember.",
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
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">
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
              title="C.B.S.E.-based, English medium"
              description="Every subject is mapped to C.B.S.E. expectations for the grade, taught in English medium with Bengali support."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {subjects.map((s) => (
                <span
                  key={s.name}
                  className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-ink"
                >
                  {s.name}
                  {s.note && (
                    <span className="ml-2 text-xs font-normal text-muted">
                      {s.note}
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            {approach.map((a) => (
              <div key={a.title} className="card p-6">
                <h3 className="font-display text-base font-semibold text-ink">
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

      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Academic support"
            title="Where we go further than the syllabus"
            description="The curriculum sets the floor, not the ceiling. These run alongside it for every child."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {academicSupport.map((item) => (
              <div
                key={item.title}
                className="card border-l-2 border-l-marigold p-6"
              >
                <h3 className="font-display text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper-2">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="C.C.A. · Co-scholastic"
            title="Co-curricular activities"
            description="Timetabled alongside academics, not squeezed in around them — because confidence is built on a stage and a playing field as much as at a desk."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coScholastic.map((item) => (
              <div key={item.title} className="card p-6">
                <h3 className="font-display text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-max flex flex-wrap items-center justify-between gap-6 py-16 sm:py-20">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              See academics in action
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Explore our co-scholastic programme and how it supports what
              happens in the classroom.
            </p>
          </div>
          <Link href="/co-curricular" className="btn btn-primary">
            Explore co-curricular activities
          </Link>
        </div>
      </section>
    </>
  );
}
