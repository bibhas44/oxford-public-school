import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { importantDates } from "@/lib/data";

export const metadata: Metadata = {
  title: "Important Dates — Oxford Public School, Kotulpur",
  description: "Key dates for the academic session — orientation, PTMs, assessments, and exams.",
};

export default function ImportantDatesPage() {
  return (
    <>
      <PageHero
        eyebrow="Important Dates"
        title="Key dates for this session"
        description="Orientation, parent-teacher meetings, assessments, and exams at a glance."
      />
      <section>
        <div className="container-max py-16 sm:py-20">
          <div className="card">
            <ul className="divide-y divide-rule">
              {importantDates.map((d) => (
                <li
                  key={d.title}
                  className="flex flex-wrap items-center justify-between gap-3 p-6"
                >
                  <div>
                    <p className="font-display text-base font-semibold text-navy">
                      {d.title}
                    </p>
                    {d.note && <p className="mt-1 text-sm text-faint">{d.note}</p>}
                  </div>
                  <span className="rounded-full bg-navy/5 px-4 py-1.5 text-sm font-semibold text-red">
                    {d.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
