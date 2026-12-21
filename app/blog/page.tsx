import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { ColumnCard } from "@/components/ColumnCard";
import { alternateColumnCovers } from "@/lib/column-order";

import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";
import { getAllBlogPosts, getBlogCategories } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { alternates: { canonical: "/blog" },
  title: "ブログ・コラム",
  description: `小児精神科訪問看護・お子さまとご家族向けのコラム。${siteConfig.nameShort}（高崎市）。`,
};

type Props = {
  searchParams: Promise<{ category?: string; sort?: string; q?: string }>;
};

export default async function BlogPage({ searchParams }: Props) {
  const { category, sort, q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const all = getAllBlogPosts();
  const categories = getBlogCategories();
  const matching = all.filter((p) => !query || query.toLocaleLowerCase().split(/\s+/).every((word) => `${p.frontmatter.title} ${p.frontmatter.excerpt} ${p.frontmatter.category} ${p.content}`.toLocaleLowerCase().includes(word)));
  const filtered = category ? matching.filter((p) => p.frontmatter.category === category) : matching;
  const posts =
    sort === "asc" ? [...filtered].reverse() : sort === "desc" ? filtered : alternateColumnCovers(filtered);
  const countOf = (c?: string) =>
    c ? matching.filter((p) => p.frontmatter.category === c).length : matching.length;
  const buildHref = (c?: string, s?: string) => {
    const params = new URLSearchParams();
    if (c) params.set("category", c);
    if (query) params.set("q", query);
    if (s === "asc" || s === "desc") params.set("sort", s);
    const q = params.toString();
    return q ? `/blog?${q}` : "/blog";
  };

  return (
    <SiteLayout>
      <SubpageHeader
        title="ブログ・コラム"
        description="小児精神科訪問看護や、お子さま・ご家族向けの読み物を掲載しています。"
      />
      <section className="bg-[#faf6ed] py-10 dark:bg-background md:py-14"><div className="mx-auto max-w-6xl px-4 md:px-8">
        <form action="/blog" method="get" className="mb-6 flex flex-wrap items-center gap-2 rounded-3xl border border-border/60 bg-card p-3">
          <Search aria-hidden className="ml-2 size-5 shrink-0 text-[#58755d]" />
          <input name="q" aria-label="コラムを検索" defaultValue={query} placeholder="気になるキーワードから探す" className="min-w-0 flex-1 bg-transparent px-2 py-3 text-base outline-offset-2" />
          {category && <input type="hidden" name="category" value={category} />}
          {(sort === "asc" || sort === "desc") && <input type="hidden" name="sort" value={sort} />}
          <button type="submit" className="rounded-full bg-[#e3eadb] px-5 py-3 font-semibold text-[#52694f]">検索</button>
          {query && <Link href="/blog" className="px-2 text-sm underline">検索を解除</Link>}
        </form>
        <div className="mb-6 flex flex-wrap gap-2">
          <Link
            href={buildHref(undefined, sort)}
            className={`rounded-full px-4 py-2 text-sm font-medium sm:text-base ${
              !category
                ? "bg-[#e3eadb] text-[#52694f]"
                : "border border-border bg-card hover:bg-secondary"
            }`}
          >
            すべて（{countOf()}）
          </Link>
          {categories.map((c) => (
            <Link
              key={c}
              href={buildHref(c, sort)}
              className={`rounded-full px-4 py-2 text-sm font-medium sm:text-base ${
                category === c
                  ? "bg-[#e3eadb] text-[#52694f]"
                  : "border border-border bg-card hover:bg-secondary"
              }`}
            >
              {c}（{countOf(c)}）
            </Link>
          ))}
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 text-base text-muted-foreground">
          <span>{posts.length}件</span>
          <span className="flex flex-wrap gap-3">
            <Link
              href={buildHref(category)}
              className={sort !== "asc" && sort !== "desc" ? "font-semibold text-foreground underline underline-offset-4" : "hover:underline"}
            >
              ミックス
            </Link>
            <Link
              href={buildHref(category, "desc")}
              className={
                sort === "desc"
                  ? "font-semibold text-foreground underline underline-offset-4"
                  : "hover:underline"
              }
            >
              新しい順
            </Link>
            <Link
              href={buildHref(category, "asc")}
              className={
                sort === "asc"
                  ? "font-semibold text-foreground underline underline-offset-4"
                  : "hover:underline"
              }
            >
              古い順
            </Link>
          </span>
        </div>

        <h2 className="sr-only">コラム一覧</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {posts.map((item) => (
            <li key={item.slug} className="h-full min-w-0">
              <ColumnCard slug={item.slug} frontmatter={item.frontmatter} />
            </li>
          ))}
        </ul>

        {posts.length === 0 ? (
          <p className="text-lg text-muted-foreground">
            該当する記事がありません。
          </p>
        ) : null}
        </div>
      </section>
    </SiteLayout>
  );
}
