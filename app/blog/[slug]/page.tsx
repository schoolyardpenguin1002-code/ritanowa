import type { Metadata } from "next";
import Link from "next/link";
import { List, HeartHandshake, ArrowRight, MessageCircle } from "lucide-react";
import { notFound } from "next/navigation";

import { MarkdownBody } from "@/components/MarkdownBody";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";
import { getAllBlogPosts, getBlogBySlug } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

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
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", title: post.frontmatter.title, description: post.frontmatter.excerpt, url: `/blog/${slug}`, images: ["/ritanowa-hero.png"], publishedTime: post.frontmatter.date },
    twitter: { card: "summary_large_image", title: post.frontmatter.title, description: post.frontmatter.excerpt, images: ["/ritanowa-hero.png"] },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.frontmatter.title, description: post.frontmatter.excerpt, datePublished: post.frontmatter.date, mainEntityOfPage: `https://ritanowa.jp/blog/${slug}`, publisher: { "@type": "Organization", name: "訪問看護ステーション りたのわ", "@id": "https://ritanowa.jp/#organization" } }).replace(/</g, "\\u003c") }} />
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
        <aside className="mt-12 rounded-3xl bg-[#f3e8df] p-6 text-center dark:bg-card sm:p-8">
          <HeartHandshake aria-hidden className="mx-auto mb-3 size-9 text-[#a58b73]" />
          <h2 className="text-xl font-bold">気になること、相談してみませんか？</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">お子さまのこと、ご家族のこと。利用を決める前のご相談でも大丈夫です。</p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link href={siteConfig.lineUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#e0efdc] px-5 py-3 font-bold text-[#285e42] hover:bg-[#d3e8ce]"><MessageCircle className="size-5" aria-hidden /> LINEで相談する</Link>
            <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#c69292] bg-[#fffaf5] px-5 py-3 font-bold text-[#91344e] hover:bg-[#f9e4de]">無料相談・お問い合わせ <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </aside>
        {related.length > 0 && <section className="mt-12"><h2 className="mb-4 text-xl font-bold">関連記事</h2><ul className="grid gap-3 sm:grid-cols-2">{related.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className="flex h-full flex-col gap-2 rounded-2xl border border-border/60 bg-card p-5 hover:border-[#9eaf92]"><span className="text-sm text-muted-foreground">{p.frontmatter.category}</span><span className="font-semibold">{p.frontmatter.title}</span><ArrowRight aria-hidden className="ml-auto size-4 text-[#58755d]" /></Link></li>)}</ul></section>}
        <p className="mt-8 flex flex-wrap gap-4 text-sm font-medium"><Link href="/visit-nursing" className="underline">小児精神科訪問看護とは</Link><Link href="/futoko" className="underline">不登校のご家庭へ</Link><Link href="/pricing" className="underline">料金・費用</Link></p>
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
