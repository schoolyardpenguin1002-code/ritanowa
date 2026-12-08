import type { Metadata } from "next";
import Link from "next/link";
import { List, HeartHandshake, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

import { MarkdownBody } from "@/components/MarkdownBody";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";
import { getAllBlogPosts, getBlogBySlug } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "ブログ" };
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.excerpt,
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();
  const headings = post.content.split(/\r?\n/).flatMap((line, i) => { const match = /^##\s+(.+?)\s*#*\s*$/.exec(line); return match ? [{ id: `section-${i + 1}`, title: match[1].replace(/\*\*/g, "") }] : []; });
  const related = getAllBlogPosts().filter((p) => p.slug !== slug && p.frontmatter.category === post.frontmatter.category).slice(0, 3);

  return (
    <SiteLayout>
      <SubpageHeader title={post.frontmatter.title} />
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-5 md:px-8 md:py-14">
        <p className="mb-2 text-base font-medium text-[var(--ritanowa-gold)] sm:text-lg">
          {post.frontmatter.category}
        </p>
        {post.frontmatter.author ? (
          <p className="mb-8 text-base text-muted-foreground sm:text-lg">
            {post.frontmatter.author}
          </p>
        ) : null}
        {headings.length >= 3 && <nav aria-label="この記事の目次" className="mb-10 rounded-3xl bg-[#e8efe4] p-5 dark:bg-card sm:p-7"><h2 className="flex items-center gap-2 font-bold"><List aria-hidden className="size-5 text-[#58755d]" />この記事の目次</h2><ol className="mt-4 space-y-2">{headings.map((h, i) => <li key={h.id}><a href={`#${h.id}`} className="flex gap-3 py-1 text-base hover:underline"><span className="text-[#58755d]">{String(i + 1).padStart(2, "0")}</span>{h.title}</a></li>)}</ol></nav>}
        <MarkdownBody content={post.content} headingAnchors className="blog-article !leading-[1.9] [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:border-l-4 [&_h2]:border-[#9eaf92] [&_h2]:pl-3 [&_p]:!mb-5" />
        <aside className="mt-12 rounded-3xl bg-[#f3e8df] p-6 text-center dark:bg-card sm:p-8"><HeartHandshake aria-hidden className="mx-auto mb-3 size-9 text-[#a58b73]" /><h2 className="text-xl font-bold">お気軽にご相談ください</h2><p className="mt-2 text-muted-foreground">訪問看護ステーション りたのわ</p><Link href="/contact" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-[#e3eadb] px-6 font-semibold text-[#52694f]">お問い合わせ</Link></aside>
        {related.length > 0 && <section className="mt-12"><h2 className="mb-4 text-xl font-bold">関連記事</h2><ul className="grid gap-3 sm:grid-cols-2">{related.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className="flex h-full flex-col gap-2 rounded-2xl border border-border/60 bg-card p-5 hover:border-[#9eaf92]"><span className="text-sm text-muted-foreground">{p.frontmatter.category}</span><span className="font-semibold">{p.frontmatter.title}</span><ArrowRight aria-hidden className="ml-auto size-4 text-[#58755d]" /></Link></li>)}</ul></section>}
        <p className="mt-12">
          <Link
            href="/blog"
            className="text-lg font-medium text-[var(--ritanowa-terracotta)] underline-offset-4 hover:underline"
          >
            ← ブログ一覧
          </Link>
        </p>
      </section>
    </SiteLayout>
  );
}
