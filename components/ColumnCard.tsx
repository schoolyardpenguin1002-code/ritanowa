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

// Short headline composed into each cover; the original full article title remains below.
const coverCopy: Record<string, { lead: string; focus: string; tail: string; accent: string; paper: string; position?: string }> = {
  "family-support-coordination-burden": { lead: "支援先が増えて", focus: "親が疲れたとき", tail: "負担を軽くするヒント", accent: "#ad533f", paper: "#fff3df", position: "65% center" },
  "group-activities-developmental-traits": { lead: "発達特性のある子", focus: "集団行動が苦手", tail: "その理由と関わり方", accent: "#47745c", paper: "#edf4e4", position: "70% center" },
  "parent-anxiety-child-future": { lead: "子どもの将来が", focus: "不安なとき", tail: "今できることから", accent: "#b15b6b", paper: "#fce8e5", position: "78% center" },
  "school-refusal-no-perceived-difficulty": { lead: "不登校の子どもが", focus: "困っていない？", tail: "気持ちを尊重する支援", accent: "#49796e", paper: "#edf5e4" },
  "school-situational-speech-anxiety": { lead: "家では元気なのに", focus: "外では話せない", tail: "安心できる関わり方", accent: "#597b99", paper: "#eaf3f6" },
  "turn-taking-school-support": { lead: "お友達との遊び", focus: "順番を待てない", tail: "できる工夫を考えよう", accent: "#ab6639", paper: "#fff1d9" },
  "school-social-worker-home-nursing": { lead: "学校と訪問看護", focus: "SSWって？", tail: "家庭を支える連携", accent: "#6e6499", paper: "#f1ecf7" },
  "school-trouble-parent-response": { lead: "学校から連絡が来たら", focus: "子どものトラブル", tail: "最初にできること", accent: "#a35a43", paper: "#fff1df" },
  "child-confidence-small-successes": { lead: "すぐ諦めてしまう子に", focus: "「できた！」", tail: "小さな成功体験を", accent: "#4b795e", paper: "#edf4e2" },
  "child-expressing-feelings": { lead: "子どもの気持ち", focus: "言葉にできない", tail: "どう受け止める？", accent: "#a75e7b", paper: "#f9edf4" },
  "child-rigidity-family-rules": { lead: "子どものこだわり", focus: "どこまで？", tail: "家庭での関わり方", accent: "#ad6935", paper: "#fff1d9" },
  "parent-irritability-coping": { lead: "子育てのなかで", focus: "イライラしたら", tail: "気持ちを整えるヒント", accent: "#b15c65", paper: "#fce9e5" },
};

export function ColumnCard({ slug, frontmatter }: { slug: string; frontmatter: BlogFrontmatter }) {
  const cardTints: Record<string, string> = {
    "family-support-coordination-burden": "#fff1cf",
    "group-activities-developmental-traits": "#e5f2d9",
    "parent-anxiety-child-future": "#fbe2d9",
  };
  const tint = cardTints[slug] ?? categoryColors[frontmatter.category] ?? "#f9efd8";
  const photo = articlePhotos[slug];
  const cover = coverCopy[slug];
  return (
    <Link href={`/blog/${slug}`} className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-transparent text-[#49372d] shadow-[0_3px_12px_#6346240b] transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4" style={{ backgroundColor: photo ? "#fffdf9" : tint }}>
      {photo && cover ? (
        <div className="mx-3 mt-3 overflow-hidden rounded-[16px]">
          <div aria-hidden="true" className="relative isolate aspect-[16/10] overflow-hidden" style={{ backgroundColor: cover.paper, containerType: "inline-size" }}>
            <Image src={photo} alt="" width={768} height={576} unoptimized className="absolute inset-y-0 right-0 h-full w-[66%] object-cover transition-transform duration-300 group-hover:scale-[1.025]" style={{ objectPosition: cover.position ?? "center" }} />
            <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${cover.paper} 0%, ${cover.paper} 32%, ${cover.paper}f0 43%, ${cover.paper}a0 52%, ${cover.paper}15 67%, transparent 80%)` }} />
            <div className="absolute inset-y-0 left-0 flex w-[62%] flex-col items-start justify-center gap-1 pl-[5%] pr-1 font-bold text-[#4b382e]">
              <span className="leading-[1.35]" style={{ fontSize: "clamp(.68rem, 4.3cqw, 1rem)" }}>{cover.lead}</span>
              <span className="break-words leading-[1.23] tracking-tight" style={{ color: cover.accent, fontSize: "clamp(1.05rem, 6.5cqw, 1.85rem)", WebkitTextStroke: "1px " + cover.paper, paintOrder: "stroke fill" }}>{cover.focus}</span>
              <span className="mt-1 leading-[1.4]" style={{ fontSize: "clamp(.68rem, 3.9cqw, .95rem)" }}>{cover.tail}</span>
              <span className="mt-1 h-[3px] w-9 rounded-full opacity-60" style={{ backgroundColor: cover.accent }} />
            </div>
          </div>
        </div>
      ) : null}
      <div className={photo ? "flex flex-1 flex-col gap-3 px-5 pb-5 pt-4" : "flex flex-1 flex-col gap-3 p-5 sm:p-6"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="border-b-2 border-[#b5906a]/40 pb-1 text-xs font-bold text-[#624d3d]">{frontmatter.category}</span>
          {frontmatter.date && <time dateTime={frontmatter.date} className="text-xs text-[#715c4d]">{frontmatter.date.replace(/-/g, ".")}</time>}
        </div>
        <h3 className="text-[1.05rem] font-bold leading-[1.6] text-[#442f20] sm:text-[1.15rem]">{frontmatter.title}</h3>
        {!photo && <p className="line-clamp-2 text-sm leading-relaxed text-[#6e594b]">{frontmatter.excerpt}</p>}
        <span className="mt-auto flex items-center gap-2 pt-3 text-sm font-bold text-[#644630] underline decoration-[#a47c60]/60 underline-offset-4">続きを読む<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}
