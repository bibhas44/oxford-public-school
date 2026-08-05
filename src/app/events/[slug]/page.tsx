import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { events } from "@/lib/data";

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  return {
    title: event ? `${event.title} — Oxford Public School` : "Event not found",
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);

  if (!event) notFound();

  return (
    <section>
      <div className="container-max max-w-3xl py-16 sm:py-20">
        <Link href="/events" className="text-sm font-semibold text-red hover:underline">
          ← Back to Events
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-faint">
          {event.date}
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">
          {event.title}
        </h1>
        <p className="mt-6 text-base leading-relaxed text-muted">{event.body}</p>
      </div>
    </section>
  );
}
