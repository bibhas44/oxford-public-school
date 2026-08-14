import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { admissionDocuments, admissionSteps, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Admission — Oxford Public School, Kotulpur",
  description:
    "Admissions enquiries open for the new session. Requirements, documents checklist, and how to enquire.",
};

export default function AdmissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Admission"
        title="Enquiries open for the new session"
        description="Reach out for the requirements and documents checklist — our team responds as soon as possible."
      />

      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <SectionHeading
            eyebrow="Process"
            title="Four simple steps"
            description="From first enquiry to seat confirmation."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {admissionSteps.map((step) => (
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

      <section className="border-b border-line bg-paper-2">
        <div className="container-max grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Documents checklist"
              title="What to bring for admission"
            />
            <ul className="mt-6 space-y-3">
              {admissionDocuments.map((doc) => (
                <li key={doc} className="flex items-start gap-3 text-sm text-muted">
                  <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-navy/10 text-xs font-bold text-ink">
                    ✓
                  </span>
                  {doc}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-8">
            <h3 className="font-display text-lg font-semibold text-ink">
              Contact Admissions
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Email or call the school office to begin the enquiry — our team
              will guide you through visiting the campus and completing the
              paperwork.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <p>
                <span className="font-semibold text-ink">Email: </span>
                <a href={`mailto:${site.email}`} className="break-all text-red hover:underline">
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
            <a href={`mailto:${site.email}`} className="btn btn-primary mt-6">
              Email the office
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
