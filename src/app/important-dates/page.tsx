import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Important Dates — Oxford Public School, Kotulpur",
  description:
    "Academic calendar for the 2026–27 session — holidays, competitions, examinations, and celebrations.",
};

export default function ImportantDatesPage() {
  return (
    <>
      <PageHero
        eyebrow="Important Dates"
        title="Academic calendar 2026–27"
        description="The full session at a glance — holidays, competitions, examinations, and celebrations, from April 2026 to March 2027. Tap the calendar to open it full size."
      />

      <section>
        <div className="container-max py-12 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <a
              href="/images/academic-calendar.jpg"
              target="_blank"
              rel="noreferrer"
              className="card group block overflow-hidden"
            >
              <Image
                src="/images/academic-calendar.jpg"
                alt="Oxford Public School academic calendar for the 2026–27 session"
                width={1800}
                height={2520}
                priority
                sizes="(min-width: 768px) 48rem, 92vw"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </a>
            <div className="mt-4 text-center">
              <a
                href="/images/academic-calendar.jpg"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-marigold hover:underline"
              >
                Open full size <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
