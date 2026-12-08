import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import {
  aboutIntroParagraphs,
  missionPoints,
  motto,
  team,
  visionText,
  welcomeParagraphs,
} from "@/lib/data";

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
        eyebrow="About Us"
        title="A supportive environment for curiosity, discipline, and growth"
        description={aboutIntroParagraphs[0]}
      />

      <section className="border-b border-line">
        <div className="container-max pt-2 pb-16 sm:pt-4 sm:pb-20">
          <div className="max-w-3xl space-y-4 text-base leading-relaxed text-muted">
            {aboutIntroParagraphs.slice(1).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Full welcome note — the homepage shows an excerpt that links here */}
          <div id="welcome" className="mt-14 scroll-mt-40">
            <SectionHeading
              eyebrow="Welcome"
              title="Welcome to Oxford Public School"
            />
            <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-muted">
              {welcomeParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div
            id="mission-vision"
            className="mt-12 grid gap-6 scroll-mt-40 sm:grid-cols-2"
          >
            <div className="card p-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                Our Mission
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                {missionPoints.map((point, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-marigold" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {visionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper-2">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading eyebrow="Our Motto" title={motto.title} center />
          <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-base leading-relaxed text-muted">
            {motto.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="What we stand for"
            title="Values that shape every classroom"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="card p-6">
                <h3 className="font-display text-base font-semibold text-ink">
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
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.role} className="card p-6">
                <p className="eyebrow">{member.role}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">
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
            <h2 className="font-display text-2xl font-semibold text-ink">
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
