import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Camera, Quote } from "lucide-react";

import { RevealSection } from "@/components/motion/RevealSection";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { buttonVariants } from "@/lib/button-variants";
import { getRecruitInterview, recruitInterviews } from "@/lib/recruit-interviews";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return recruitInterviews.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const interview = getRecruitInterview(slug);
  if (!interview) return {};
  return {
    alternates: { canonical: `/recruit/interview/${interview.slug}` },
    title: `${interview.name}インタビュー｜採用情報`,
    description: interview.lead,
  };
}

/** あとで実際の写真に差し替えるための枠 */
function PhotoPlaceholder({ caption }: { caption: string }) {
  return (
    <figure className="overflow-hidden rounded-3xl">
      <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 border-2 border-dashed border-[var(--ritanowa-gold)]/50 bg-[color-mix(in_srgb,var(--ritanowa-sand)_45%,var(--background))]">
        <Camera
          className="size-10 text-[var(--ritanowa-gold)]"
          strokeWidth={1.5}
          aria-hidden
        />
        <figcaption className="px-4 text-center text-sm font-semibold text-muted-foreground">
          {caption}
        </figcaption>
      </div>
    </figure>
  );
}

export default async function RecruitInterviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const interview = getRecruitInterview(slug);
  if (!interview) notFound();

  const firstHalf = interview.qa.slice(0, 2);
  const secondHalf = interview.qa.slice(2, 4);
  const rest = interview.qa.slice(4);

  return (
    <SiteLayout header="slim">
      {/* ヒーロー：大きな写真＋キャッチコピー */}
      <header className="bg-gradient-to-b from-[color-mix(in_srgb,var(--ritanowa-gold)_16%,var(--background))] to-[color-mix(in_srgb,var(--ritanowa-sand)_42%,var(--background))]">
        <div className="mx-auto grid max-w-6xl items-stretch gap-0 md:grid-cols-2">
          <div className="relative min-h-[320px] md:min-h-[520px]">
            <Image
              src={interview.imageSrc}
              alt={interview.imageAlt}
              fill
              className="object-cover object-top md:rounded-br-[3rem]"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="flex flex-col justify-center px-5 py-10 md:px-12 md:py-16">
            <p className="text-sm font-semibold tracking-[0.2em] text-[var(--ritanowa-terracotta)]">
              STAFF INTERVIEW
            </p>
            <h1 className="mt-5 text-balance text-[1.7rem] font-bold leading-snug tracking-tight md:text-4xl md:leading-snug">
              {interview.catchCopy}
            </h1>
            <p className="mt-6 text-lg font-bold text-foreground">
              {interview.name}
            </p>
            <p className="mt-1 text-base font-semibold text-muted-foreground">
              {interview.roleLabel}
            </p>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {interview.lead}
            </p>
          </div>
        </div>
      </header>

      {/* インタビュー前半 */}
      <RevealSection className="mx-auto max-w-2xl px-5 py-14 md:px-8 md:py-20">
        <div className="space-y-12">
          {firstHalf.map(({ q, a }) => (
            <div key={q}>
              <h2 className="border-l-4 border-[var(--ritanowa-terracotta)] pl-4 text-xl font-bold leading-snug md:text-2xl">
                {q}
              </h2>
              <p className="mt-5 text-pretty text-base leading-[2] text-muted-foreground md:text-lg">
                {a}
              </p>
            </div>
          ))}
        </div>
      </RevealSection>

      {/* 写真1 */}
      <RevealSection className="mx-auto max-w-3xl px-5 md:px-8">
        <PhotoPlaceholder caption={interview.photoCaptions[0]} />
      </RevealSection>

      {/* プルクオート */}
      <RevealSection className="mx-auto max-w-2xl px-5 py-14 text-center md:px-8 md:py-20">
        <Quote
          className="mx-auto size-8 rotate-180 text-[var(--ritanowa-gold)]"
          strokeWidth={1.5}
          aria-hidden
        />
        <p className="mt-5 text-balance text-xl font-bold leading-relaxed tracking-tight text-foreground md:text-2xl">
          {interview.pullQuote}
        </p>
      </RevealSection>

      {/* インタビュー後半 */}
      <RevealSection className="mx-auto max-w-2xl px-5 pb-14 md:px-8 md:pb-20">
        <div className="space-y-12">
          {secondHalf.map(({ q, a }) => (
            <div key={q}>
              <h2 className="border-l-4 border-[var(--ritanowa-terracotta)] pl-4 text-xl font-bold leading-snug md:text-2xl">
                {q}
              </h2>
              <p className="mt-5 text-pretty text-base leading-[2] text-muted-foreground md:text-lg">
                {a}
              </p>
            </div>
          ))}
        </div>
      </RevealSection>

      {/* 写真2 */}
      <RevealSection className="mx-auto max-w-3xl px-5 md:px-8">
        <PhotoPlaceholder caption={interview.photoCaptions[1]} />
      </RevealSection>

      {/* 残りの質問 */}
      {rest.length > 0 ? (
        <RevealSection className="mx-auto max-w-2xl px-5 py-14 md:px-8 md:py-20">
          <div className="space-y-12">
            {rest.map(({ q, a }) => (
              <div key={q}>
                <h2 className="border-l-4 border-[var(--ritanowa-terracotta)] pl-4 text-xl font-bold leading-snug md:text-2xl">
                  {q}
                </h2>
                <p className="mt-5 text-pretty text-base leading-[2] text-muted-foreground md:text-lg">
                  {a}
                </p>
              </div>
            ))}
          </div>
        </RevealSection>
      ) : null}

      {/* ある日の流れ */}
      <RevealSection className="border-t border-border/50 bg-[color-mix(in_srgb,var(--background)_94%,var(--ritanowa-sand))] py-14 md:py-20">
        <div className="mx-auto max-w-2xl px-5 md:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
            {interview.name.split("（")[0].trim()}の、ある日の流れ
          </h2>
          <div className="mt-10 space-y-0">
            {interview.timeline.map(([time, body]) => (
              <div
                key={time}
                className="flex gap-4 border-l-2 border-[var(--ritanowa-gold)]/50 pb-7 pl-4 last:pb-0 sm:pl-6"
              >
                <span className="w-14 shrink-0 font-bold text-[var(--ritanowa-terracotta)]">
                  {time}
                </span>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm leading-relaxed text-muted-foreground">
            {interview.timelineNote}
          </p>
        </div>
      </RevealSection>

      {/* プロフィール＋CTA */}
      <RevealSection className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
        <div className="flex items-center gap-5 rounded-3xl border border-border/80 bg-card p-6 shadow-sm sm:gap-7 sm:p-8">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-full border border-border/70 sm:size-24">
            <Image
              src={interview.imageSrc}
              alt={interview.imageAlt}
              fill
              className="object-cover object-top"
              sizes="96px"
            />
          </div>
          <div>
            <p className="text-lg font-bold">{interview.name}</p>
            <p className="mt-1 text-sm font-semibold text-muted-foreground">
              {interview.roleLabel}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              ほかのスタッフは
              <Link
                href="/staff"
                className="font-medium text-[var(--ritanowa-terracotta)] underline-offset-4 hover:underline"
              >
                スタッフ紹介
              </Link>
              へ。
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-[var(--ritanowa-gold)]/35 bg-[color-mix(in_srgb,var(--ritanowa-sand)_40%,var(--card))] p-8 text-center shadow-sm md:p-10">
          <p className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
            一緒に働くことに、少しでも興味が湧いたら
          </p>
          <p className="mx-auto mt-3 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            カジュアル面談・見学からどうぞ。応募を急がせることはありません。
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row">
            <Link
              href="/contact?topic=recruit"
              className={cn(
                buttonVariants({ variant: "default" }),
                "min-h-14 justify-center rounded-full px-4 py-4 text-base sm:px-8 sm:text-lg"
              )}
            >
              見学・面談を申し込む
            </Link>
            <a
              href={siteConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "min-h-14 justify-center rounded-full px-4 py-4 text-base sm:px-8 sm:text-lg"
              )}
            >
              公式LINEで気軽に質問
            </a>
          </div>
          <p className="mt-8 text-sm">
            <Link
              href="/recruit"
              className="font-medium text-[var(--ritanowa-terracotta)] underline-offset-4 hover:underline"
            >
              ← 採用情報トップへ戻る
            </Link>
          </p>
        </div>
      </RevealSection>
    </SiteLayout>
  );
}
