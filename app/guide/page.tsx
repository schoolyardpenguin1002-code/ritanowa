import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, MessageCircle, ChevronRight } from "lucide-react";

import { RevealSection } from "@/components/motion/RevealSection";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { alternates: { canonical: "/guide" },
  title: "ご相談のヒント",
  description: `小児精神科訪問看護を検討する前の不安や、お子さま・ご家族の悩みについて。${siteConfig.nameShort}（高崎市）。`,
};

const topicColors = ["bg-[#f5ecd9]", "bg-[#e8efe4]", "bg-[#e7eef3]", "bg-[#f5e5e4]", "bg-[#eee9f3]", "bg-[#f4eee2]"];

const topics = [
  {
    title: "不登校・学校に行きづらさ",
    body: "お子さまのペースと、ご家族の見守り・不安について、話を聞くことから始められます。",
    href: "/blog/school-refusal-and-family",
    faqHref: "/faq#when-to-use",
  },
  {
    title: "発達の特性・ご家族の負担",
    body: "特性や発達に関する不安は、ご家族の負担にもつながります。支援のつなぎ方を、生活の文脈で整理します。",
    href: "/blog/developmental-diversity-and-family",
    faqHref: "/faq#who-eligible",
  },
  {
    title: "お子さまの気持ち・生活リズム",
    body: "眠り・食事・服薬など、在宅での変化を一緒に整理するヒントをまとめました。",
    href: "/blog/rhythm-and-medication-at-home",
    faqHref: "/faq#no-diagnosis",
  },
  {
    title: "ご家族の心のケア・見守りの限界",
    body: "介護育児や見守りの負担について、専門職と役割分担する視点です。",
    href: "/blog/family-burnout",
    faqHref: "/faq#parent-support",
  },
  {
    title: "精神科受診への不安・ハードル",
    body: "受診への怖さや抵抗感は珍しくありません。まずは相談の一歩を考えるための視点です。",
    href: "/blog/psychiatry-feels-like-a-high-bar",
    faqHref: "/faq#no-diagnosis",
  },
  {
    title: "診断前・軽いつらさから相談したい",
    body: "「まだ大ごとではない」と感じる段階でも、相談のタイミングは人それぞれです。",
    href: "/blog/mild-mood-and-consultation",
    faqHref: "/faq#no-diagnosis",
  },
] as const;

export default function GuidePage() {
  return (
    <SiteLayout>
      <SubpageHeader
        title="ご相談のヒント"
        description="診断や治療効果を約束するものではありません。お子さまとご家族の生活のなかでのつらさや不安を言葉にし、主治医・地域の公的機関・行政・NPO・訪問看護などの役割を整理するための入口です。"
      />
      <RevealSection className="mx-auto max-w-5xl px-4 py-10 md:px-8 md:py-14">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 sm:flex-row">
          <svg aria-hidden="true" viewBox="0 0 140 100" className="h-auto w-24 shrink-0 sm:w-32" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 18 Q42 9 69 28 Q96 10 124 19 L126 76 Q96 68 70 86 Q43 68 13 77 Z" fill="#f5ecd9" stroke="#b69a72" strokeWidth="3"/><path d="M69 28 L70 86 M23 32 Q44 26 58 37 M23 44 Q43 39 58 49 M23 56 Q43 51 58 61 M82 37 Q98 26 113 32 M82 49 Q99 39 113 44 M82 61 Q99 51 113 56" stroke="#91a69b" strokeWidth="3"/><path d="M102 13 L129 3 L133 10 L106 22 L98 23 Z" fill="#e6b77b" stroke="#b69a72" strokeWidth="2"/></svg>
        <p className="mx-auto max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
          不登校、発達の特性、お子さまの気持ちの不調——ご家族が抱えやすいテーマごとに、コラムとFAQを分類しました。お困りごとに近いものからお読みください。
        </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {topics.map((t, i) => (
            <li key={t.title}>
              <article className={`flex h-full flex-col rounded-3xl border border-border/60 p-5 sm:p-6 dark:bg-card ${topicColors[i]}`}>
                <h2 className="text-xl font-semibold leading-snug">{t.title}</h2>
                <p className="mt-3 flex-1 text-lg leading-relaxed text-muted-foreground">
                  {t.body}
                </p>
                <div className="mt-5 grid gap-2 border-t border-border/60 pt-4 text-base">
                  <Link
                    href={t.href}
                    className="flex min-h-12 items-center gap-2 rounded-xl bg-card/80 px-3 py-2 font-medium text-[var(--ritanowa-terracotta)] hover:bg-card"
                  >
                    <BookOpen aria-hidden className="size-5 shrink-0" />コラムを読む<ChevronRight aria-hidden className="ml-auto size-4" />
                  </Link>
                  <Link
                    href={t.faqHref}
                    className="flex min-h-12 items-center gap-2 rounded-xl bg-card/80 px-3 py-2 font-medium text-muted-foreground hover:bg-card hover:text-foreground"
                  >
                    <MessageCircle aria-hidden className="size-5 shrink-0" />関連FAQ<ChevronRight aria-hidden className="ml-auto size-4" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </RevealSection>
    </SiteLayout>
  );
}
