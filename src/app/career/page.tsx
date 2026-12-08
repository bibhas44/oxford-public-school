import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Careers — Oxford Public School, Kotulpur",
  description:
    "Join Oxford Public School, Kotulpur — send your updated CV via email to be considered for teaching and support roles.",
};

const values = [
  {
    title: "Purposeful Work",
    description:
      "Every role here shapes how a child experiences their first years of learning.",
  },
  {
    title: "Supportive Culture",
    description:
      "A close-knit team where teachers and staff know and support one another.",
  },
  {
    title: "Growth & Training",
    description:
      "Ongoing guidance from academic leadership to help you grow in your craft.",
  },
  {
    title: "Respect & Integrity",
    description:
      "Discipline and warmth guide how we work with each other, not just with students.",
  },
];

const applySteps = [
  {
    step: "01",
    title: "Prepare your CV",
    description: "Update your CV with your latest experience and qualifications.",
  },
  {
    step: "02",
    title: "Email us",
    description: "Send it to our office email with the role you're interested in.",
  },
  {
    step: "03",
    title: "We review",
    description: "Our team reviews applications as they come in for current and upcoming openings.",
  },
  {
    step: "04",
    title: "We get in touch",
    description: "If there's a fit, we'll reach out to schedule a conversation.",
  },
];

export default function CareerPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Join our team at Oxford Public School"
        description="We're always glad to hear from passionate educators and support staff who share our commitment to nurturing young minds."
      />

      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Why work with us"
            title="A place to grow, teach, and belong"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="card p-6">
                <h3 className="font-display text-base font-semibold text-ink">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper-2">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="How to apply"
            title="Four simple steps"
            description="No listed openings right now? Send your CV anyway — we keep it on file for the next suitable role."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {applySteps.map((step) => (
              <div key={step.step} className="card p-6">
                <p className="font-display text-2xl font-semibold text-marigold">
                  {step.step}
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-max grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Send your application"
              title="Email your updated CV"
              description="Attach your updated CV and a short note about the role you're interested in — our team will review it and get back to you."
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(
                  "Job Application — Oxford Public School",
                )}`}
                className="btn btn-primary"
              >
                Email your CV
              </a>
              <Link href="/contact" className="btn btn-outline">
                Contact page for more details
              </Link>
            </div>
          </div>

          <div className="card p-8">
            <h3 className="font-display text-lg font-semibold text-ink">
              Have questions before applying?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Reach out for details on current openings, eligibility, or the
              hiring process — our office is happy to help.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <p>
                <span className="font-semibold text-ink">Email: </span>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-red hover:underline"
                >
                  {site.email}
                </a>
              </p>
              <p>
                <span className="font-semibold text-ink">Phone: </span>
                <a href={`tel:${site.phoneLink}`} className="text-red hover:underline">
                  {site.phone}
                </a>
              </p>
              <p>
                <span className="font-semibold text-ink">Address: </span>
                {site.address}
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary mt-6">
              Visit contact page
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
