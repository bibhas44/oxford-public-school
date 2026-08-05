import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { coCurricular, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Co-curricular — Oxford Public School, Kotulpur",
  description:
    "Art & craft, sports, and cultural programs that build creativity, teamwork, and confidence.",
};

export default function CoCurricularPage() {
  return (
    <>
      <PageHero
        eyebrow="Co-curricular"
        title="Learning beyond textbooks"
        description="Short clubs and activities that encourage creativity, teamwork, communication, and fitness."
      />

      <section className="border-b border-line">
        <div className="container-max py-16 sm:py-20">
          <div className="grid gap-6 md:grid-cols-3">
            {coCurricular.map((item) => (
              <div key={item.title} className="card overflow-hidden">
                <div className="flex aspect-[4/3] items-center justify-center bg-navy/5 text-xs uppercase tracking-wide text-navy/50">
                  [ {item.tag} ]
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-max py-16 sm:py-20">
          <div className="card flex flex-wrap items-center justify-between gap-4 p-8">
            <div>
              <h2 className="font-display text-lg font-semibold text-navy">
                ▶ Facebook video — Highlights
              </h2>
              <p className="mt-1 text-sm text-muted">
                Photos and clips from recent clubs, sports days, and cultural
                programs.
              </p>
            </div>
            <a href={site.facebook} target="_blank" rel="noreferrer" className="btn btn-primary">
              View on Facebook
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
