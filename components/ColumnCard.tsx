import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogFrontmatter } from "@/lib/content";

const designs: Record<string, { tint: string; accent: string; art: string }> = {
  "発達特性": { tint: "#e3f0f5", accent: "#afd8e5", art: "--hand-blocks" },
  "ご家族向け": { tint: "#fce9e7", accent: "#f1bfc5", art: "--hand-friends" },
  "不登校・学校生活": { tint: "#e8f1df", accent: "#bbd5a7", art: "--hand-bag" },
  "家庭での関わり方": { tint: "#fff0d2", accent: "#f2ce7f", art: "--hand-home" },
  "訪問看護・連携": { tint: "#eee8f7", accent: "#c8b9df", art: "--hand-medical" },
  "制度・相談先": { tint: "#f8eadf", accent: "#e9ba9e", art: "--hand-book" },
};

function illustration(title: string, fallback: string) {
  if (/予定|切り替え|睡眠|昼夜|生活リズム|眠/.test(title)) return "--hand-clock";
  if (/学校|登校|不登校/.test(title)) return "--hand-bag";
  if (/発達|感覚|こだわり|ゲーム|タブレット/.test(title)) return "--hand-blocks";
  if (/服薬|薬|受診/.test(title)) return "--hand-medical";
  if (/自立支援|制度|医療費/.test(title)) return "--hand-book";
  if (/不安|気持ち|心の|こころ/.test(title)) return "--hand-heart";
  if (/家族|お母さん|保護者|連携/.test(title)) return "--hand-friends";
  if (/相談|会話/.test(title)) return "--hand-chat";
  return fallback;
}

export function ColumnCard({ slug, frontmatter }: { slug: string; frontmatter: BlogFrontmatter }) {
  const design = designs[frontmatter.category] ?? { tint: "#f9efd8", accent: "#eacb8d", art: "--hand-book" };
  const art = illustration(frontmatter.title, design.art);
  return (
    <Link href={`/blog/${slug}`} className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#e5dfd3] bg-card transition-colors hover:border-[#aa8f69] focus-visible:outline-2 focus-visible:outline-offset-4">
      <div className="relative aspect-[16/10] overflow-hidden" style={{ backgroundColor: design.tint }} aria-hidden="true">
        <div className="absolute -left-[8%] -top-[34%] h-[96%] w-[45%] rotate-[-14deg] rounded-[45%_52%_35%_45%]" style={{ backgroundColor: design.accent }} />
        <div className="absolute -bottom-[35%] -right-[9%] h-[88%] w-[50%] rotate-[18deg] rounded-[48%_48%_12%_40%] bg-white/65" />
        <div className="absolute inset-[12%] bg-contain bg-center bg-no-repeat transition-transform duration-200 group-hover:scale-105" style={{ backgroundImage: `var(${art})` }} />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full px-3 py-1 text-xs font-bold text-[#4b453d]" style={{ backgroundColor: design.tint }}>{frontmatter.category}</span>
          {frontmatter.date && <time dateTime={frontmatter.date} className="text-xs text-muted-foreground">{frontmatter.date.replace(/-/g, ".")}</time>}
        </div>
        <h3 className="text-[1.08rem] font-bold leading-[1.55] text-foreground sm:text-xl">{frontmatter.title}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{frontmatter.excerpt}</p>
        <span className="mt-auto flex items-center gap-2 pt-2 text-sm font-semibold text-[#805b44] dark:text-foreground">記事を読む<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}
