import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { events } from "@/lib/data";

export const metadata: Metadata = {
  title: "Events & News — Oxford Public School, Kotulpur",
  description: "Upcoming events and school news for Oxford Public School, Kotulpur.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events & News"
        title="What's happening"
        description="Stay updated with events, announcements, and school activities."
      />
      <section>
        <div className="container-max py-16 sm:py-20">
          <div className="grid gap-6 md:grid-cols-2">
            {events.map((event) => (
              <Link
                key={event.slug}
                href={`/events/${event.slug}`}
                className="card block p-6 transition hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                  {event.date}
                </p>
                <h2 className="mt-1 font-display text-lg font-semibold text-navy">
                  {event.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {event.description}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-red">
                  Read more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
