import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "AI marketing, content strategy, SEO, automation, and business growth insights from Digital Bhanu.",
};

export default function BlogPage() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Blog"
          title="AI marketing insights for smarter business growth."
          description="Practical articles and placeholders for future thought leadership from Digital Bhanu."
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.slug} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-glow/40">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-glow">
                {post.category}
              </p>
              <h2 className="mt-4 text-2xl font-bold text-white">{post.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-400">{post.excerpt}</p>
              <div className="mt-6 flex items-center gap-3 text-sm text-slate-500">
                <CalendarDays className="h-4 w-4" />
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
