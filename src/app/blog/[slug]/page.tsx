import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  return {
    title: post ? `${post.title} — Oxford Public School` : "Post not found",
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) notFound();

  return (
    <section>
      <div className="container-max max-w-3xl py-16 sm:py-20">
        <Link href="/blog" className="text-sm font-semibold text-red hover:underline">
          ← Back to Blog
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-faint">
          {post.date}
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">
          {post.title}
        </h1>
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
        <p className="mt-6 text-base leading-relaxed text-muted">{post.body}</p>
      </div>
    </section>
  );
}
