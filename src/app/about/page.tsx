import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { team } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us — Oxford Public School, Kotulpur",
  description:
    "Learn about Oxford Public School's mission, vision, values, and the people who guide it.",
};

const values = [
  {
    title: "Conceptual Clarity",
    description:
      "We teach for understanding first, so marks follow naturally rather than being chased.",
  },
  {
    title: "Discipline with Warmth",
    description:
      "Structure and routine, delivered by teachers who know every child by name.",
  },
  {
    title: "Health & Wellbeing",
    description:
      "A safe, supported environment where a child's physical and emotional wellbeing come first.",
  },
  {
    title: "Curiosity-Led Learning",
    description:
      "STEM/STEAM activities and hands-on projects that make learning something to look forward to.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the school"
        title="A supportive environment for curiosity, discipline, and growth"
        description="We aim to help every child build strong fundamentals, good habits, and confidence — supported by caring teachers, structured learning, and co-curricular experiences."
      />

      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <p className="max-w-3xl text-base leading-relaxed text-muted">
            Oxford Public School warmly welcomes you to a nurturing space
            where every child&rsquo;s potential is recognised and celebrated.
            We believe education goes beyond academics — it shapes confident,
            curious, and responsible individuals. With a strong C.B.S.E.
            foundation and child-centric teaching methods, we focus on
            conceptual clarity, critical thinking, and hands-on learning. Our
            STEM/STEAM activities and co-curricular programmes build
            creativity and problem-solving skills, while an emphasis on
            values, discipline, health, and wellbeing keeps every child safe
            and supported.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="card p-6">
              <h2 className="font-display text-lg font-semibold text-navy">
                Our Mission
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                To provide high-quality primary education in an English
                medium setting, aligned with C.B.S.E. curriculum, while
                nurturing character, discipline, and foundational skills for
                future success.
              </p>
            </div>
            <div className="card p-6">
              <h2 className="font-display text-lg font-semibold text-navy">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                To be a trusted school in Kotulpur where learning is joyful,
                modern, and purposeful — helping students become confident
                learners and responsible citizens.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper-2">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="What we stand for"
            title="Values that shape every classroom"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="card p-6">
                <h3 className="font-display text-base font-semibold text-navy">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Team"
            title="Our Pillars"
            description="The people who guide academics, discipline, and day-to-day operations."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {team.map((member) => (
              <div key={member.role} className="card p-6">
                <p className="eyebrow">{member.role}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-navy">
                  {member.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {member.description}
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
              Curious about admissions?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Reach out for the requirements and documents checklist.
            </p>
          </div>
          <Link href="/admission" className="btn btn-primary">
            Start Admission
          </Link>
        </div>
      </section>
    </>
  );
}
