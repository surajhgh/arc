import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "../../../content/blog-posts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Blog post not found – Archana Yogi",
    };
  }

  return {
    title: `${post.title} – Blog by Archana Yogi`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="space-y-6">
      <header className="space-y-3 border-b border-slate-200 pb-5">
        <p className="text-xs uppercase tracking-[0.18em] text-primary-700">
          Mental health
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <p>{new Date(post.date).toLocaleDateString()}</p>
          <span>•</span>
          <p>{post.readingTime}</p>
        </div>
      </header>

      <div className="space-y-4 text-sm leading-relaxed text-slate-700">
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

