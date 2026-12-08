import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import { RevealSection } from "@/components/motion/RevealSection";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";
import { buttonVariants } from "@/lib/button-variants";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { alternates: { canonical: "/about" },
  title: "私たちについて",
  description: `${siteConfig.name}の理念、名称の由来、小児精神科訪問看護としての想い。高崎市を拠点に群馬県内で在宅療養を支えます。`,
};

export default function AboutPage() {
  return (
    <SiteLayout>
      <div className="grid items-center bg-[color-mix(in_srgb,var(--ritanowa-sand)_25%,var(--background))] grid-cols-[minmax(0,1fr)_auto] border-b border-border/60 [&>header]:border-b-0 [&>header]:bg-transparent">
        <SubpageHeader
          title="私たちについて"
          description="お子さまとご家族に寄り添う、小児精神科の訪問看護を、地域の日常のなかで。"
        />
        <Image src="/ritanowa-smile-flower.svg" alt="" width={100} height={97} unoptimized className="pointer-events-none mr-4 h-auto w-12 brightness-125 saturate-125 sm:mr-8 sm:w-16 lg:mr-16 lg:w-28" />
      </div>
      <RevealSection className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-lg leading-[1.9] md:px-8 md:py-16">
        <section className="space-y-4 rounded-3xl border border-border/80 bg-card p-5 sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight">りたのわとは</h2>
          <p className="text-muted-foreground">
            {siteConfig.name}は、群馬県高崎市を拠点に、{" "}
            <strong className="font-semibold text-foreground">
              {siteConfig.specialtyShort}の訪問看護
            </strong>
            を提供しています。不登校、発達の特性、お子さまのこころの不調など、ご家庭のペースを大切にし、ご家族・主治医・地域の公的機関・行政・NPOと連携しながら、在宅での療養生活を支えます。
          </p>
          <p className="text-muted-foreground">
            記録や事務に追われすぎないよう ICT を活用し、看護師が{" "}
            <strong className="font-semibold text-foreground">対話と観察に時間をかけられる</strong>{" "}
            運営を目指しています。医師によるバックアップのもと、安心してご相談いただける体制を整えています。
          </p>
        </section>

        <section className="space-y-4 rounded-3xl border border-border/60 bg-[#f5ecd9] p-5 dark:bg-card sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight">名称の由来</h2>
          <p className="text-muted-foreground">
            <strong className="font-semibold text-foreground">「利他」</strong>
            は、他者の幸せを願い、支え合う心です。お子さま・ご家族、地域の医療・介護・教育の仲間たちとのあいだに、小さな優しさと信頼が{" "}
            <strong className="font-semibold text-foreground">「輪」</strong>{" "}
            のように広がっていく——そんなケアを大切にしています。
          </p>
          <p className="text-muted-foreground">
            一方通行のサービスではなく、想いと時間がめぐる関係性のなかで、心が少しずつ整っていく。それが私たちの描く訪問看護です。
          </p>
        </section>

        <section className="space-y-4 rounded-3xl border border-border/60 bg-[#e8efe4] p-5 dark:bg-card sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight">主な対応エリア</h2>
          <p className="text-muted-foreground">
            {siteConfig.serviceAreaMunicipalities.join("、")}
            などを中心に、お住まいの地域・状況に応じて訪問可能かどうかをご案内します。詳しくは
            <Link
              href="/area"
              className="font-medium text-[var(--ritanowa-terracotta)] underline-offset-4 hover:underline"
            >
              対応地域・アクセス
            </Link>
            をご覧ください。
          </p>
        </section>

        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <Link
            href="/visit-nursing"
            className={cn(
              buttonVariants({ variant: "default" }),
              "inline-flex justify-center rounded-3xl px-8 py-6 text-lg"
            )}
          >
            小児精神科訪問看護とは
          </Link>
          <Link
            href="/staff"
            className={cn(
              buttonVariants({ variant: "secondary" }),
              "inline-flex justify-center rounded-3xl px-8 py-6 text-lg"
            )}
          >
            スタッフ紹介
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[52px] items-center justify-center text-lg font-medium text-[var(--ritanowa-terracotta)] underline-offset-4 hover:underline"
          >
            お問い合わせ
          </Link>
        </div>
      </RevealSection>
    </SiteLayout>
  );
}
