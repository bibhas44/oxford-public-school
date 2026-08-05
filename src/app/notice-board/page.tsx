import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { notices } from "@/lib/data";

export const metadata: Metadata = {
  title: "Notice Board — Oxford Public School, Kotulpur",
  description: "Announcements and notices for parents and students.",
};

export default function NoticeBoardPage() {
  return (
    <>
      <PageHero
        eyebrow="Notice Board"
        title="Announcements & notices"
        description="Stay updated with admissions windows, meetings, and school-wide announcements."
      />
      <section>
        <div className="container-max py-16 sm:py-20">
          <div className="card divide-y divide-rule">
            {notices.map((n) => (
              <div key={n.title} className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                  {n.date}
                </p>
                <h2 className="mt-1 font-display text-lg font-semibold text-navy">
                  {n.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {n.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
