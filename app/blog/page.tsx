import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "../../content/blog-posts";

export const metadata: Metadata = {
  title: "Blog – Mental Health Insights by Archana Yogi",
  description:
    "Articles by psychologist Archana Yogi on anxiety, stress, emotional well-being, and practical coping strategies.",
};

export default function BlogPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Blog
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
          Thoughtful reflections and practical guidance on mental health,
          emotional well-being, and everyday strategies for navigating
          life&apos;s challenges.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="flex h-full flex-col rounded-2xl bg-white/80 p-5 shadow-sm ring-1 ring-slate-200/70"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-primary-700">
              Mental health
            </p>
            <h2 className="mt-2 text-lg font-semibold text-slate-900">
              <Link href={`/blog/${post.slug}`} className="hover:text-primary-700">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {post.excerpt}
            </p>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
              <p>{new Date(post.date).toLocaleDateString()}</p>
              <p>{post.readingTime}</p>
            </div>
            <div className="mt-4">
              <Link
                href={`/blog/${post.slug}`}
                className="text-xs font-medium text-primary-700 hover:text-primary-900"
              >
                Read article
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

