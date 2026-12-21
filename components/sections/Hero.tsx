import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { RevealSection } from "@/components/motion/RevealSection";
import { buttonVariants } from "@/lib/button-variants";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const heroImage = "/ritanowa-hero.png";

export function Hero() {
  return (
    <RevealSection className="relative isolate overflow-hidden">
      <div className="relative mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-6 px-4 py-6 sm:gap-8 sm:py-10 md:px-8 md:py-14">
        <div className="hero-composition grid min-w-0 items-center gap-6 lg:grid-cols-2 lg:gap-10">
        <div className="relative overflow-hidden rounded-3xl bg-[#faf8f3]"><Image src={heroImage} alt="子どもたちのイメージ" width={1600} height={1000} priority className="h-auto w-full object-contain" sizes="(max-width: 1024px) 100vw, 62vw" /></div>
        <div className="max-w-3xl min-w-0 space-y-4 sm:space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[color-mix(in_srgb,var(--ritanowa-terracotta)_88%,#fff)] px-3.5 py-1 text-sm font-bold tracking-wide text-white shadow-sm sm:px-4 sm:text-base">
              {siteConfig.specialtyCross}
            </span>
            <span className="rounded-full border border-[var(--ritanowa-gold)] bg-[color-mix(in_srgb,var(--ritanowa-gold)_18%,#fffefb)] px-3.5 py-1 text-sm font-bold tracking-wide text-[var(--ritanowa-ink)] shadow-sm sm:px-4 sm:text-base">
              女性のこころ
            </span>
            <span className="text-sm font-semibold text-[var(--ritanowa-blue)] sm:text-base">
              訪問看護
            </span>
          </div>
          <h1 className="text-balance text-[1.65rem] font-bold leading-[1.2] tracking-tight text-foreground min-[400px]:text-[1.85rem] sm:text-4xl md:text-4xl lg:text-5xl">
            <span className="block">お子さまとご家族の</span>
            <span className="block">「利他の輪」を、</span>
            <span className="block">日常の隣に。</span>
          </h1>
          <p className="text-base font-semibold tracking-wide text-[var(--ritanowa-blue)] sm:text-lg md:text-xl">
            {siteConfig.concept}
          </p>
        <div className="pointer-events-none flex min-w-0 justify-end px-2 lg:pb-6" aria-hidden>
          <Image src="/ritanowa-handwriting.svg" alt="" width={1110} height={408} unoptimized className="h-auto w-64 max-w-full rotate-[-4deg] opacity-90 sm:w-80 lg:w-64" />
        </div>
        </div>
        </div>

        <div className="relative flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "default" }),
              "flex min-h-[3.25rem] w-full items-center justify-center rounded-3xl px-6 py-5 text-base shadow-md sm:w-auto sm:px-8 sm:py-6 sm:text-lg"
            )}
          >
            無料相談・お問い合わせ <ArrowRight className="size-5 shrink-0" aria-hidden />
          </Link>
          <Link href={siteConfig.lineUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-3xl border border-[#b2ceae] bg-[#e7f3e4] px-6 py-3 text-base font-bold text-[#285e42] hover:bg-[#d9ecd5] focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto sm:px-8 sm:text-lg">
            <MessageCircle className="size-5 shrink-0" aria-hidden /> 公式LINEで相談
          </Link>
          <p className="w-full text-sm leading-relaxed text-muted-foreground">ご利用を迷っている段階でも、お気軽にご相談ください。</p>
        </div>

        <div className="hero-intro">
          <p className="text-pretty text-base leading-relaxed text-foreground/90 sm:text-lg md:leading-relaxed">
            {siteConfig.primaryServiceAreaLabel}の{siteConfig.specialtyShort}訪問看護。不登校・発達の特性・お子さまのこころの不調——ご家庭のペースを大切に、地域の皆さまとともにお子さまとご家族を支えます。お子さまを支えるお母さん、そして女性ご自身のこころのご相談にも力を入れています。
          </p>
          <p className="text-pretty text-base font-bold leading-relaxed text-[var(--ritanowa-blue)] sm:text-lg md:text-xl">
            営業時間は9:00〜21:00。夕方〜夜や週末の訪問にも対応し、学校のあとの時間帯も、ご家庭のリズムに合わせて伺えます。
          </p>
        </div>

        <nav
          aria-label="主要ガイド"
          className="flex flex-wrap gap-x-4 gap-y-2 border-t border-foreground/10 pt-5 text-sm sm:gap-x-6 sm:pt-6 sm:text-base"
        >
          <Link
            href="/visit-nursing"
            className="font-medium text-[var(--ritanowa-blue)] underline-offset-4 hover:underline"
          >
            小児精神科訪問看護とは
          </Link>
          <Link
            href="/adult"
            className="font-medium text-[var(--ritanowa-blue)] underline-offset-4 hover:underline"
          >
            大人・女性の精神科訪問看護
          </Link>
          <Link
            href="/for-whom"
            className="font-medium text-[var(--ritanowa-blue)] underline-offset-4 hover:underline"
          >
            お子さま・ご家族へ
          </Link>
          <Link
            href="/#concern-gateway"
            className="font-medium text-[var(--ritanowa-blue)] underline-offset-4 hover:underline"
          >
            お悩みから探す
          </Link>
        </nav>
      </div>
    </RevealSection>
  );
}
