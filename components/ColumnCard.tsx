import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { BlogFrontmatter } from "@/lib/content";

const categoryColors: Record<string, string> = {
  "発達特性": "#e3f0f5",
  "ご家族向け": "#fce9e7",
  "不登校・学校生活": "#e8f1df",
  "家庭での関わり方": "#fff0d2",
  "訪問看護・連携": "#eee8f7",
  "制度・相談先": "#f8eadf",
};

// Dedicated editorial image per article. Never reuse the website's decorative drawings.
const articlePhotos: Record<string, string> = {
  "family-support-coordination-burden": "/columns/family-support-coordination-burden.webp",
  "group-activities-developmental-traits": "/columns/group-activities-developmental-traits.webp",
  "parent-anxiety-child-future": "/columns/parent-anxiety-illustration.webp",
  "school-refusal-no-perceived-difficulty": "/columns/school-refusal-no-perceived-difficulty.webp",
  "school-situational-speech-anxiety": "/columns/school-situational-speech-anxiety.webp",
  "turn-taking-school-support": "/columns/turn-taking-school-support.webp",
  "school-social-worker-home-nursing": "/columns/school-social-worker-home-nursing.webp",
  "school-trouble-parent-response": "/columns/school-trouble-parent-response.webp",
  "child-confidence-small-successes": "/columns/child-confidence-small-successes.webp",
  "child-expressing-feelings": "/columns/child-expressing-feelings.webp",
  "child-rigidity-family-rules": "/columns/child-rigidity-family-rules.webp",
  "parent-irritability-coping": "/columns/parent-irritability-coping.webp"
};

export function ColumnCard({ slug, frontmatter }: { slug: string; frontmatter: BlogFrontmatter }) {
  const cardTints: Record<string, string> = {
    "family-support-coordination-burden": "#fff1cf",
    "group-activities-developmental-traits": "#e5f2d9",
    "parent-anxiety-child-future": "#fbe2d9",
  };
  const tint = cardTints[slug] ?? categoryColors[frontmatter.category] ?? "#f9efd8";
  const photo = articlePhotos[slug];
  return (
    <Link href={`/blog/${slug}`} className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-transparent text-[#49372d] shadow-[0_3px_12px_#6346240b] transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4" style={{ backgroundColor: tint }}>
      {photo ? (
        <div className="relative isolate aspect-[4/3] overflow-hidden rounded-b-[20px] bg-[#f9f3eb]">
          <Image src={photo} alt="" width={768} height={576} unoptimized className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.025]" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#38271b]/25 via-transparent to-transparent" />
          <div className="absolute inset-x-3 bottom-3 rounded-[14px] bg-[#fffdf7]/95 px-4 py-3 text-center shadow-[0_2px_12px_#38271b1a] sm:inset-x-4 sm:bottom-4 sm:px-4">
            <div aria-hidden="true" className="mx-auto mb-2 h-1 w-9 rounded-full" style={{ backgroundColor: tint, boxShadow: "0 0 0 1px #8c6b4820" }} />
            <h3 className="text-balance break-words text-[1rem] font-bold leading-[1.55] text-[#442f20] sm:text-[1.06rem] lg:text-[1.14rem]">{frontmatter.title}</h3>
          </div>
        </div>
      ) : null}
      <div className={photo ? "flex flex-1 flex-col gap-2 px-4 pb-4 pt-3 sm:px-5" : "flex flex-1 flex-col gap-3 p-5 sm:p-6"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="border-b-2 border-[#b5906a]/40 pb-1 text-xs font-bold text-[#624d3d]">{frontmatter.category}</span>
          {frontmatter.date && <time dateTime={frontmatter.date} className="text-xs text-[#715c4d]">{frontmatter.date.replace(/-/g, ".")}</time>}
        </div>
        {!photo && <h3 className="text-[1.13rem] font-bold leading-[1.6] text-[#442f20] sm:text-[1.25rem]">{frontmatter.title}</h3>}
        {!photo && <p className="line-clamp-2 text-sm leading-relaxed text-[#6e594b]">{frontmatter.excerpt}</p>}
        <span className="mt-auto flex items-center gap-2 pt-3 text-sm font-bold text-[#644630] underline decoration-[#a47c60]/60 underline-offset-4">続きを読む<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}
