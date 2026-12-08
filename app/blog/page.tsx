import type { Metadata } from "next";
import Link from "next/link";
import { Search, ArrowRight, School, HeartHandshake, CalendarDays, Gamepad2, Users, BookOpen, Puzzle, House, Moon, Heart, MessageCircle, Pill } from "lucide-react";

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

/** カテゴリごとに固定した淡い背景色 */
const CATEGORY_TINTS: Record<string, string> = {
  "発達特性": "#e5edf2",
  "ご家族向け": "#f3e4e1",
  "不登校・学校生活": "#e5eddf",
  "家庭での関わり方": "#f4e6d8",
  "訪問看護・連携": "#eee9f3",
  "制度・相談先": "#EFE5D8",
};

function coverIcon(title: string, category: string) {
  if (/ゲーム|タブレット/.test(title)) return Gamepad2;
  if (/予定|切り替え/.test(title)) return CalendarDays;
  if (/睡眠|昼夜|眠/.test(title)) return Moon;
  if (/服薬|薬/.test(title)) return Pill;
  if (/連携|支援者/.test(title)) return Users;
  if (/自立支援|制度|医療費/.test(title)) return BookOpen;
  if (/不登校|登校|学校/.test(title)) return School;
  if (/お母さん|保護者|親|家族/.test(title)) return HeartHandshake;
  if (/発達|感覚|こだわり/.test(title)) return Puzzle;
  if (/気持ち|不安/.test(title)) return Heart;
  if (/相談|会話/.test(title)) return MessageCircle;
  if (/訪問看護/.test(title)) return House;
  if (/不登校|学校/.test(category)) return School;
  if (/発達/.test(category)) return Puzzle;
  if (/家族/.test(category)) return HeartHandshake;
  if (/制度/.test(category)) return BookOpen;
  if (/連携/.test(category)) return Users;
  return BookOpen;
}

export default async function BlogPage({ searchParams }: Props) {
  const { category, sort, q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const all = getAllBlogPosts();
  const categories = getBlogCategories();
  const matching = all.filter((p) => !query || query.toLocaleLowerCase().split(/\s+/).every((word) => `${p.frontmatter.title} ${p.frontmatter.excerpt} ${p.frontmatter.category} ${p.content}`.toLocaleLowerCase().includes(word)));
  const filtered = category ? matching.filter((p) => p.frontmatter.category === category) : matching;
  const posts =
    sort === "asc" ? [...filtered].reverse() : filtered;
  const countOf = (c?: string) =>
    c ? matching.filter((p) => p.frontmatter.category === c).length : matching.length;
  const buildHref = (c?: string, s?: string) => {
    const params = new URLSearchParams();
    if (c) params.set("category", c);
    if (query) params.set("q", query);
    if (s === "asc") params.set("sort", "asc");
    const q = params.toString();
    return q ? `/blog?${q}` : "/blog";
  };

  return (
    <SiteLayout>
      <SubpageHeader
        title="ブログ・コラム"
        description="小児精神科訪問看護や、お子さま・ご家族向けの読み物を掲載しています。"
      />
      <section className="mx-auto max-w-5xl px-4 py-10 md:px-8 md:py-14">
        <form action="/blog" method="get" className="mb-6 flex flex-wrap items-center gap-2 rounded-3xl border border-border/60 bg-card p-3">
          <Search aria-hidden className="ml-2 size-5 shrink-0 text-[#58755d]" />
          <input name="q" aria-label="コラムを検索" defaultValue={query} placeholder="気になるキーワードから探す" className="min-w-0 flex-1 bg-transparent px-2 py-3 text-base outline-offset-2" />
          {category && <input type="hidden" name="category" value={category} />}
          {sort === "asc" && <input type="hidden" name="sort" value="asc" />}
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

        <div className="mb-8 flex items-center justify-between text-base text-muted-foreground">
          <span>{posts.length}件</span>
          <span className="flex gap-3">
            <Link
              href={buildHref(category)}
              className={
                sort !== "asc"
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

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((item) => {
            const tint = CATEGORY_TINTS[item.frontmatter.category] ?? "#F0ECE7";
            const CoverIcon = coverIcon(item.frontmatter.title, item.frontmatter.category);
            return (
              <li key={item.slug} className="h-full">
                <Link
                  href={`/blog/${item.slug}`}
                  className="flex h-full flex-col overflow-hidden rounded-3xl border border-border/80 bg-card transition-colors hover:border-[#91a69b]"
                >
                  <div
                    className="flex min-h-44 flex-col items-center justify-center gap-3 p-5 text-center"
                    style={{ background: tint, color: "#393632" }}
                  >
                    <CoverIcon aria-hidden className="size-10 shrink-0 text-[#697b68]" strokeWidth={1.5} />
                    <h2 className="text-lg font-bold leading-snug">
                      {item.frontmatter.title}
                    </h2>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <span className="text-sm font-semibold text-[var(--ritanowa-gold)]">
                      {item.frontmatter.category}
                    </span>
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {item.frontmatter.excerpt}
                    </p>
                    <span className="mt-auto pt-2 text-sm font-medium text-[var(--ritanowa-terracotta)]">
                      <span className="inline-flex items-center gap-2">記事を読む<ArrowRight aria-hidden className="size-4" /></span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        {posts.length === 0 ? (
          <p className="text-lg text-muted-foreground">
            該当する記事がありません。
          </p>
        ) : null}
      </section>
    </SiteLayout>
  );
}
