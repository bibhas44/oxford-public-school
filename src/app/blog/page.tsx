import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog — Oxford Public School, Kotulpur",
  description: "Guides for parents and students on learning habits, routines, and primary education.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Popular blog"
        title="Guides for parents and students"
        description="Short, helpful reads on learning habits, routines, and primary education."
      />
      <section>
        <div className="container-max py-16 sm:py-20">
          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="card block p-6 transition hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-faint">
                  {post.date}
                </p>
                <h2 className="mt-2 font-display text-lg font-semibold text-navy">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium text-navy"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
