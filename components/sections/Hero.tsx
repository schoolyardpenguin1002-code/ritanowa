import Image from "next/image";
import Link from "next/link";

import { CircleRing } from "@/components/decorative/CircleRing";
import { RevealSection } from "@/components/motion/RevealSection";
import { buttonVariants } from "@/lib/button-variants";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const heroImage = "/ritanowa-hero.png";

export function Hero() {
  return (
    <RevealSection className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[var(--background)]" aria-hidden>
        <Image src={heroImage} alt="" fill priority className="object-contain object-top lg:object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-[color-mix(in_srgb,var(--background)_65%,transparent)] lg:bg-gradient-to-r lg:from-[color-mix(in_srgb,var(--background)_88%,transparent)] lg:via-[color-mix(in_srgb,var(--background)_55%,transparent)] lg:to-transparent" />
      </div>

      <div className="pointer-events-none absolute -left-16 top-24 hidden text-[var(--ritanowa-gold)] opacity-40 sm:block md:top-32">
        <CircleRing size={180} strokeWidth={3} />
      </div>
      <div className="pointer-events-none absolute -right-10 bottom-16 hidden text-[var(--ritanowa-terracotta)] opacity-30 sm:block">
        <CircleRing size={140} strokeWidth={2} />
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-[1] h-32 bg-gradient-to-t from-[#faf5ec]/80 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute right-4 top-8 -z-[1] h-24 w-24 rounded-full bg-[#e8d9b4]/30 blur-xl md:right-12 md:h-40 md:w-40" />
      <div className="relative mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-8 px-4 py-16 sm:gap-10 sm:py-20 md:gap-14 md:px-8 md:py-32">
        <div className="grid min-w-0 items-end gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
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
          <p className="text-base font-semibold tracking-wide text-[var(--ritanowa-blue)] sm:text-lg md:text-xl">
            {siteConfig.concept}
          </p>
          <h1 className="text-balance text-[1.65rem] font-bold leading-[1.2] tracking-tight text-foreground min-[400px]:text-[1.85rem] sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="block">お子さまとご家族の</span>
            <span className="block">「利他の輪」を、日常の隣に。</span>
          </h1>
          <p className="text-pretty text-base leading-relaxed text-foreground/90 sm:text-lg md:text-2xl md:leading-relaxed">
            {siteConfig.primaryServiceAreaLabel}の{siteConfig.specialtyShort}訪問看護。不登校・発達の特性・お子さまのこころの不調——ご家庭のペースを大切に、地域の皆さまとともにお子さまとご家族を支えます。お子さまを支えるお母さん、そして女性ご自身のこころのご相談にも力を入れています。
          </p>
          <p className="text-pretty text-base font-bold leading-relaxed text-[var(--ritanowa-blue)] sm:text-lg md:text-xl">
            営業時間は9:00〜21:00。夕方〜夜や週末の訪問にも対応し、学校のあとの時間帯も、ご家庭のリズムに合わせて伺えます。
          </p>
        </div>

        <div className="pointer-events-none flex min-w-0 justify-end px-2 lg:pb-6" aria-hidden>
          <Image src="/ritanowa-handwriting.svg" alt="" width={1110} height={408} unoptimized className="h-auto w-64 max-w-full rotate-[-4deg] opacity-90 sm:w-80 lg:w-full" />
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
            ご家族の相談（無料）
          </Link>
          <div className="pointer-events-none ml-auto mr-4 flex justify-end sm:mr-8" aria-hidden>
            <Image src="/ritanowa-kuwagata.svg" alt="" width={250} height={200} unoptimized className="h-auto w-24 rotate-[-12deg] sm:w-32 lg:w-40" />
          </div>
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
