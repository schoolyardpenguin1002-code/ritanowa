import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarHeart,
  Stethoscope, Moon, Smartphone, BookOpen,
  Users,
} from "lucide-react";

import { RevealSection } from "@/components/motion/RevealSection";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { RepresentativeNurseCard } from "@/components/staff/RepresentativeNurseCard";
import { buttonVariants } from "@/lib/button-variants";
import { jobCommonTerms, jobOpenings } from "@/lib/job-openings";
import { nurses, representativeNurse } from "@/lib/staff-data";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { alternates: { canonical: "/recruit" },
  title: "採用情報",
  description: `${siteConfig.nameShort}の採用情報。高崎市で小児精神科訪問看護に携わる仲間を募集しています。カジュアル面談・事務所見学も承ります。`,
};

function CtaBlock({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-[var(--ritanowa-gold)]/35 bg-[color-mix(in_srgb,var(--ritanowa-sand)_40%,var(--card))] p-8 text-center shadow-sm md:p-10",
        className
      )}
    >
      <p className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
        まずはカジュアル面談・事務所見学から
      </p>
      <p className="mx-auto mt-3 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
        見学だけ、お話を聞くだけでも大歓迎です。お気軽にご連絡ください。
      </p>
      <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-wrap">
        <Link
          href="/contact?topic=recruit"
          className={cn(
            buttonVariants({ variant: "default" }),
            "min-h-14 justify-center rounded-full px-4 py-4 text-base sm:px-8 sm:text-lg"
          )}
        >
          お問い合わせ（採用・見学）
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
    </div>
  );
}

/**
 * Google しごと検索・Indeed などに拾ってもらうための構造化データ（JobPosting）。
 * 内容は lib/job-openings.ts から生成しているので、条件を直すときはそちらを編集してください。
 */
function JobPostingJsonLd() {
  const hiringOrganization = {
    "@type": "Organization",
    name: siteConfig.name,
    sameAs: siteConfig.instagramUrl,
  };
  const jobLocation = {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.addressLine,
      addressLocality: "高崎市",
      addressRegion: "群馬県",
      addressCountry: "JP",
    },
  };

  const data = jobOpenings.map((job) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `${job.summary}\n\n【応募資格】${job.qualification}\n【勤務時間】${job.hours}\n【勤務日数】${job.days}\n【待遇】${jobCommonTerms.benefits.join(
      "／"
    )}`,
    datePosted: jobCommonTerms.datePosted,
    validThrough: jobCommonTerms.validThrough,
    employmentType: jobCommonTerms.employmentType,
    hiringOrganization,
    jobLocation,
    occupationalCategory: job.occupation,
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "JPY",
      value: {
        "@type": "QuantitativeValue",
        value: job.hourlyWage,
        unitText: "HOUR",
      },
    },
  }));

  return (
    <script
      type="application/ld+json"
      // 静的に生成した JSON のみを埋め込みます（ユーザー入力は含みません）
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function OpeningsSection() {
  if (jobOpenings.length === 0) return null;

  return (
    <RevealSection id="openings" className="scroll-mt-44 border-y border-[var(--ritanowa-terracotta)]/40 bg-[#e8efe4] dark:bg-background py-10 md:py-16">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <p className="text-center text-lg font-semibold tracking-wide text-[var(--ritanowa-terracotta)] md:text-xl">
          いま募集しています
        </p>
        <h2 className="mt-3 text-balance text-center text-2xl font-bold tracking-tight md:text-4xl">
          看護師・准看護師・作業療法士を
          <br className="md:hidden" />
          募集しています
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-center text-lg leading-relaxed text-muted-foreground">
          働き方は2つ。
          <strong className="font-semibold text-foreground">
            1件ずつはたらくスポットと、月給の常勤
          </strong>
          です。日中だけ、夕方だけ、週1件だけ——働ける時間に合わせて組みます。別のお仕事と掛け持ちの方、ブランクのある方も歓迎します。
        </p>

        {/* 簡素版まとめ（詳細版と見比べ用・2026-12-15） */}
        <div className="mt-10 rounded-3xl border border-border/80 bg-card p-5 sm:p-7 md:p-8">
          <h3 className="text-center text-lg font-bold md:text-xl">りたのわの働き方</h3>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="font-bold text-[var(--ritanowa-terracotta)]">A. スポット（1件ずつ）</p>
              <ul className="mt-3 space-y-2 text-base leading-relaxed text-muted-foreground">
                <li>・1件4,000円〜（移動・記録の時間込み）</li>
                <li>・週1件からOK。曜日・時間帯はご希望で</li>
                <li>・直行直帰／Wワーク可</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-[var(--ritanowa-sage-deep)]">B. 常勤（月給）</p>
              <ul className="mt-3 space-y-2 text-base leading-relaxed text-muted-foreground">
                <li>・月給30万円〜（看護師）</li>
                <li>・年間休日115日</li>
                <li>・オンコールなし・夜勤なし</li>
                <li>・働き方の調整可（条件は一例です）</li>
              </ul>
            </div>
          </div>
          <p className="mt-6 border-t border-border/60 pt-4 text-center text-sm leading-relaxed text-muted-foreground">
            共通：オンコール・夜勤なし／直行直帰OK／最初はしばらく同行訪問
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {jobOpenings.map((job) => (
            <div
              key={job.id}
              className="overflow-hidden rounded-3xl border border-border/80 bg-card shadow-none"
            >
              <div className="bg-[#647e60] px-7 py-6 md:px-10 md:py-7">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/85">
                  Open Positions
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {job.occupation.split("・").map((o) => (
                    <span
                      key={o}
                      className="rounded-full bg-white/95 px-4 py-1.5 text-base font-bold text-[var(--ritanowa-terracotta)] shadow-sm md:px-5 md:text-lg"
                    >
                      {o}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm font-semibold text-white md:text-base">
                  {jobCommonTerms.employmentTypeLabel}／週1件から
                </p>
              </div>

              <div className="grid gap-3 px-4 pt-6 sm:px-7 sm:grid-cols-3 md:px-10">
                <div className="rounded-2xl bg-[color-mix(in_srgb,var(--ritanowa-terracotta)_8%,var(--background))] p-5 text-center">
                  <p className="text-xs font-semibold tracking-widest text-[var(--ritanowa-terracotta)]">
                    スポット（1件ずつ）
                  </p>
                  <p className="mt-1 text-2xl font-bold text-foreground">
                    1件 4,000
                    <span className="text-base font-semibold">円〜</span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    移動・記録の時間を含みます
                  </p>
                </div>
                <div className="rounded-2xl bg-[color-mix(in_srgb,var(--ritanowa-sage)_10%,var(--background))] p-5 text-center">
                  <p className="text-xs font-semibold tracking-widest text-[var(--ritanowa-sage-deep)]">
                    常勤（月給）
                  </p>
                  <p className="mt-1 text-2xl font-bold text-foreground">
                    30<span className="text-base font-semibold">万円〜</span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    昇給の階段を公開しています
                  </p>
                </div>
                <div className="rounded-2xl bg-[color-mix(in_srgb,var(--ritanowa-gold)_14%,var(--background))] p-5 text-center">
                  <p className="text-xs font-semibold tracking-widest text-[color-mix(in_srgb,var(--ritanowa-gold)_70%,var(--foreground))]">
                    オンコール
                  </p>
                  <p className="mt-1 text-2xl font-bold text-foreground">
                    なし
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    夜勤もありません
                  </p>
                </div>
              </div>

              <div className="space-y-5 px-4 py-6 sm:px-7 md:px-10 md:py-8">
                <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                  {job.summary}
                </p>
                <div className="rounded-2xl border border-border/70 bg-background/60 p-5">
                  <p className="text-sm font-bold text-foreground">応募資格</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {job.qualification}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-[var(--ritanowa-terracotta)]/40 bg-card p-5 sm:p-7 md:p-8">
          <h3 className="text-lg font-bold md:text-xl">スポットという働き方</h3>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
            訪問1件ごとにはたらく形です。1件は30〜60分で、移動と記録の時間を含めて1件4,000円からです。
          </p>
          <ul className="mt-5 space-y-3 text-base leading-relaxed text-muted-foreground">
            <li>
              <span className="font-semibold text-foreground">週1件から始められます。</span>
              日中は別のお仕事、すきまの時間だけりたのわ。そんな働き方ができます。曜日・時間帯はご希望に合わせて組みます。
            </li>
            <li>
              <span className="font-semibold text-foreground">常勤への入口にもなります。</span>
              まずスポットで現場を見てから、常勤に切り替えた方もいます。どの段階でも相談できます。
            </li>
          </ul>
          <div className="mt-6 rounded-2xl border border-border/70 bg-background/60 p-5 sm:p-6">
            <p className="text-sm font-bold text-foreground">スポットの始まり方（マッチング式）</p>
            <ol className="mt-3 space-y-2 text-base leading-relaxed text-muted-foreground">
              <li>
                <span className="mr-2 font-bold text-[var(--ritanowa-terracotta)]">1.</span>
                働ける曜日・時間帯を、先に教えてください
              </li>
              <li>
                <span className="mr-2 font-bold text-[var(--ritanowa-terracotta)]">2.</span>
                その時間に合う訪問が出たら、その都度こちらからご相談します
              </li>
              <li>
                <span className="mr-2 font-bold text-[var(--ritanowa-terracotta)]">3.</span>
                お互いの合意がとれたら訪問確定。最初は必ず2名で同行するので、はじめてでも安心です
              </li>
            </ol>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-[var(--ritanowa-terracotta)]/40 bg-card p-5 sm:p-7 md:p-8">
          <h3 className="text-lg font-bold md:text-xl">常勤という働き方</h3>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
            フルタイムの常勤は、看護師で月給30万円から。年間休日は115日です。勤務の時間帯や日数は、ご事情に合わせて調整できます。ここに書いた条件はあくまで一例ですので、まずはご希望を聞かせてください。
          </p>
        </div>

        <div className="mt-6 rounded-3xl border border-[var(--ritanowa-gold)]/40 bg-card p-5 sm:p-7 md:p-8">
          <h3 className="text-lg font-bold md:text-xl">共通の待遇</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {jobCommonTerms.benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex gap-2 text-base leading-relaxed text-muted-foreground"
              >
                <span aria-hidden className="text-[var(--ritanowa-terracotta)]">
                  ●
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-pretty text-center text-lg leading-relaxed text-muted-foreground">
          応募を決めていなくて大丈夫です。
          <strong className="font-semibold text-foreground">
            まずは見学だけでも歓迎します。
          </strong>
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-wrap">
          <Link
            href="/contact?topic=recruit"
            className={cn(
              buttonVariants({ variant: "default" }),
              "min-h-14 justify-center rounded-full px-4 py-4 text-base sm:px-8 sm:text-lg shadow-none"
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
              "min-h-14 justify-center rounded-full border-2 border-[var(--ritanowa-gold)]/60 bg-card/90 px-4 py-4 text-base sm:px-8 sm:text-lg"
            )}
          >
            公式LINEで気軽に質問
          </a>
        </div>
      </div>
    </RevealSection>
  );
}

export default function RecruitPage() {
  return (
    <SiteLayout header="slim">
      <JobPostingJsonLd />
      <header className="relative overflow-x-clip overflow-y-visible border-b border-[var(--ritanowa-gold)]/35 bg-gradient-to-b from-[color-mix(in_srgb,var(--ritanowa-gold)_22%,var(--background))] via-[color-mix(in_srgb,var(--ritanowa-sand)_45%,var(--background))] to-[color-mix(in_srgb,var(--ritanowa-terracotta)_8%,var(--background))] px-4 pb-16 pt-10 sm:px-5 md:px-8 md:pb-24 md:pt-14">
        <div className="pointer-events-none absolute -right-20 top-10 size-80 rounded-full bg-[color-mix(in_srgb,var(--ritanowa-gold)_25%,transparent)] blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 size-72 rounded-full bg-[color-mix(in_srgb,var(--ritanowa-terracotta)_18%,transparent)] blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-lg font-semibold tracking-wide text-[var(--ritanowa-gold)] md:text-xl">
            採用情報（求職者向け）
          </p>
          <h1 className="mt-4 text-balance text-2xl font-bold leading-tight tracking-tight text-foreground min-[400px]:text-3xl md:text-5xl md:leading-tight">
            地域と長く、
            <br className="md:hidden" />
            看護の本質に向き合うチームへ
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            高崎市を拠点に、小児精神科訪問看護でお子さまとご家族に寄り添う。ICTで記録の負担を減らし、対話に時間をかけられる職場づくりを大切にしています。
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact?topic=recruit"
              className={cn(
                buttonVariants({ variant: "default" }),
                "min-h-14 justify-center rounded-full px-4 py-4 text-base sm:px-8 sm:text-lg shadow-none"
              )}
            >
              カジュアル面談・見学を申し込む
            </Link>
            <a
              href={siteConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "min-h-14 justify-center rounded-full border-2 border-[var(--ritanowa-gold)]/60 bg-card/90 px-4 py-4 text-base sm:px-8 sm:text-lg"
              )}
            >
              公式LINEで気軽に質問
            </a>
          </div>
          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            <Link href="/" className="font-medium text-[var(--ritanowa-terracotta)] underline-offset-4 hover:underline">
              トップページ
            </Link>
            はご利用者様・ご家族様向けです。ご利用のご相談はお問い合わせへ。
          </p>
        </div>
      </header>

      <nav aria-label="採用ページ内メニュー" className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2 px-4 py-5">{[{id:"wanted",label:"求める人物像"},{id:"openings",label:"募集要項"},{id:"benefits",label:"働く魅力"},{id:"day",label:"1日の流れ"},{id:"team",label:"スタッフ"},{id:"apply",label:"応募・見学"}].map(({id,label})=><a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full border border-[#cbd6c3] bg-card px-4 text-sm font-semibold text-foreground hover:bg-secondary">{label}</a>)}</nav>
      <RevealSection id="wanted" className="scroll-mt-44 mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-[var(--ritanowa-gold)]">
          Who We Want
        </p>
        <h2 className="mt-3 text-center text-2xl font-bold tracking-tight md:text-3xl">
          求める人物像
        </h2>
        <div className="mt-8 space-y-5 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            りたのわを一緒につくってくれる方を探しています。ただ、正直に書くと、誰でもいいわけではありません。考え方が違いすぎると、お互いに不幸になるからです。訪問看護はひとりで動く時間が多い仕事。だからこそ、チームの空気を何より大切にしています。経験よりも、あなたの人柄と想いを大切にしたいです。
          </p>
        </div>
        <div className="mt-8 rounded-3xl border border-[var(--ritanowa-terracotta)]/30 bg-card p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold tracking-wide text-[var(--ritanowa-terracotta)]">
            なぜ、この仕事をしているのか——代表の原点
          </p>
          <div className="mt-4 space-y-4 text-pretty text-base leading-relaxed text-muted-foreground">
            <p>
              もともと代表の狩野は、産婦人科医でした。忘れられない妊婦さんがいます。上に4人のお子さんがいて、次の妊娠は双子。本来なら「おめでとうございます」のはずが、その方の一言目は「双子なら、おろします」でした。
            </p>
            <p>
              実家は遠く、頼れる人がいない。その人に足りなかったのは医療ではなく、支えてくれる誰かでした。人が家族から、地域から切り離されて、命まで軽くなっていく。その憤りが、りたのわの始まりです。
            </p>
            <p>
              どんな状況でも、本当の家族のようなつながりがひとつあれば、人は希望を持って生きられる。子どもが好きで、誰の人生も楽しくあってほしい。だから私たちは、看護を届けるだけの仕事ではなく、つながりをつくる仕事をしています。
            </p>
          </div>
        </div>
        <ul className="mt-8 space-y-3">
          {[
            "前向きな人。スマイル、ハッスル、チャレンジを一緒に面白がれる方",
            "嘘をつかない人。悪口や陰口で場の空気を重くしない方",
            "与える側に回れる人。もらうことばかり考える人（テイカー）には、居心地が悪い職場だと思います",
            "指示を待つより、自分で考えて動くのが好きな方",
            "「訪問看護師」の枠に収まりたくない人。私たちは自分たちの仕事を、地域の子どもたちの未来を創る「未来創造業」だと考えています",
          ].map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-2xl border border-border/70 bg-card p-5 text-base leading-relaxed text-muted-foreground shadow-sm"
            >
              <span aria-hidden className="text-[var(--ritanowa-terracotta)]">
                ●
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>
            ※Wワークを歓迎しているのは、いろんな体験がとても大事だと思っているからです。別の職場での経験も、子育ても、趣味も、訪問看護の現場では全部活きます。
          </p>
        </div>
      </RevealSection>

      <OpeningsSection />
      <RevealSection id="benefits" className="scroll-mt-44 mx-auto max-w-5xl px-4 py-10 md:px-8 md:py-16"><h2 className="mb-6 text-center text-2xl font-bold">りたのわで働く魅力</h2><div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">{[{title:"柔軟な働き方",icon:CalendarHeart,color:"bg-[#e4ecdf]"},{title:"医師のバックアップ",icon:Stethoscope,color:"bg-[#f3e3df]"},{title:"オンコールなし",icon:Moon,color:"bg-[#e4eaf1]"},{title:"ICT・記録の効率化",icon:Smartphone,color:"bg-[#f4ead7]"},{title:"同行・教育体制",icon:BookOpen,color:"bg-[#ebe4f1]"},{title:"チームで支え合う",icon:Users,color:"bg-[#e5eddf]"}].map(({title,icon:Icon,color})=><div key={title} className={`flex flex-col items-center gap-3 rounded-3xl p-4 text-center text-[#52694f] sm:p-6 ${color}`}><Icon aria-hidden className="size-9" strokeWidth={1.5}/><h3 className="text-sm font-semibold sm:text-lg">{title}</h3></div>)}</div></RevealSection>

      <RevealSection className="mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
        <div className="overflow-hidden rounded-3xl border border-[var(--ritanowa-terracotta)]/30 bg-card shadow-sm">
          <div className="bg-[color-mix(in_srgb,var(--ritanowa-terracotta)_8%,var(--background))] px-8 pb-6 pt-8 md:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--ritanowa-terracotta)]">
              Message
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
              「仕事だから」で終わらせない場所を、つくりたい。
            </h2>
          </div>
          <div className="space-y-5 px-5 py-6 sm:px-8 text-pretty text-base leading-relaxed text-muted-foreground md:px-10 md:text-lg">
            <p>
              りたのわは、すこし変わった訪問看護ステーションです。訪問して看護を届けるだけでなく、地域に
              <strong className="font-semibold text-foreground">
                「大きな家族」のようなつながり
              </strong>
              をつくっていきたいと、本気で考えています。
            </p>
            <p>
              これまで、地域のこうした活動の多くは、NPOやボランティアの善意が支えてきました。ボランティアは尊い行動です。でも私は、同じことを
              <strong className="font-semibold text-foreground">
                「本業」としてやれたら、もっと多くの人を、もっと長く支えられる
              </strong>
              と考えています。
            </p>
            <p>
              そして、もうひとつ大切にしたいことがあります。人に親切にすること。信頼関係を築くこと。新しいことに挑戦すること——本当はこんなにハッピーなことが、お給料をもらった途端に「これは仕事だから」と、つまらなくなってしまうことがあります。私は、それが嫌なのです。
            </p>
            <p>
              ここでは、楽しんでほしい。人との関わり、信頼、誰かの役に立てた実感——
              <strong className="font-semibold text-foreground">
                お金では測れない「本当の豊かさ」をここで得ながら、きちんとお給料も受け取ってほしい。
              </strong>
              働くあなた自身に、人生の素晴らしい時間を過ごしてもらいたいのです。
            </p>
            <p>そういう場所を、仲間と一緒につくっていきます。</p>
            <p className="text-right font-semibold text-foreground">
              代表・医師　狩野 遊太
            </p>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
        <div className="overflow-hidden rounded-3xl border border-[var(--ritanowa-gold)]/40 bg-card shadow-sm">
          <div className="bg-[color-mix(in_srgb,var(--ritanowa-gold)_14%,var(--background))] px-8 pb-6 pt-8 md:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color-mix(in_srgb,var(--ritanowa-gold)_70%,var(--foreground))]">
              Mission
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
              私たちは「未来創造業」です
            </h2>
          </div>
          <div className="space-y-5 px-8 py-8 text-pretty text-base leading-relaxed text-muted-foreground md:px-10 md:text-lg">
            <p>
              職種でいえば、訪問看護師です。でも、自分たちの仕事をそう狭くは考えていません。学校や社会から離れて、家の中にいる子どもたちのところへ会いに行き、その子の未来の選択肢を一緒に増やしていく——
              <strong className="font-semibold text-foreground">
                地域の子どもたちの未来を創る仕事、「未来創造業」
              </strong>
              だと考えています。
            </p>
            <div className="rounded-2xl border border-[var(--ritanowa-terracotta)]/30 bg-[color-mix(in_srgb,var(--ritanowa-sand)_40%,var(--background))] px-6 py-7 text-center">
              <p className="text-xs font-semibold tracking-[0.25em] text-[var(--ritanowa-terracotta)]">
                ステーション理念
              </p>
              <p className="mt-3 text-pretty text-lg font-bold leading-relaxed text-foreground md:text-xl">
                子供とその家族を幸せに導き、
                <br className="hidden sm:block" />
                それにより私たちも幸せになる
              </p>
            </div>
            <p>
              順番が大事だと思っています。先に、子どもとご家族を幸せに導く。その結果として、私たち自身も幸せになる。幸せにする側が擦り減っていくやり方では、この仕事は続きません。だからオンコールをなくし、給与を公開し、お互い様を約束にする——理念を気合いではなく、仕組みに落とし込んでいます。
            </p>
            <p className="text-sm">
              会社としての社是・理念は
              <Link
                href="/philosophy"
                className="font-medium text-[var(--ritanowa-terracotta)] underline-offset-4 hover:underline"
              >
                経営理念のページ
              </Link>
              にまとめています。
            </p>
          </div>
        </div>
      </RevealSection>



      <RevealSection className="py-10 md:py-16">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-[var(--ritanowa-gold)]">
            How We Grow
          </p>
          <h2 className="mt-3 text-center text-2xl font-bold tracking-tight md:text-3xl">
            りたのわの育ちかた・評価のしくみ
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-pretty text-lg leading-relaxed text-muted-foreground">
            評価と給与のしくみは、入職前に全部お見せします。基準が見えないまま働く不安を、私たちはつくりたくありません。
          </p>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                title: "昇格・昇給の基準が、はっきり見える",
                body: "C から始まり、CC、CCC…と文字が増えていく昇格制度をつくりました。判定は3ヶ月ごと。基準は全員に公開されたチェックリストだけで決まるので、上司の気分で左右されません。ランクは偉さの序列ではなく、仕事を分かりやすくする道具。誰もが同じ発言権を持つチームです。",
              },
              {
                title: "成長図鑑（300項目の行動リスト）",
                body: "「挨拶を自分からする」から「拠点の運営を任される」まで、できることがひとつずつ増えていく図鑑があります。読んだとおりにやれば誰でもできる行動だけを書いた、マニュアル兼スタンプ帳。なお、集めるかどうかは自由です。落ち着いたペースで働きたい方の働き方も、同じように尊重します。",
              },
              {
                title: "勘ではなく、型で守られる",
                body: "「この様子が見えたら、こう動く。ここから先は医師に相談する」——観察と判断の型を、WHOの国際プログラム（mhGAP）に準拠して整備しています。訪問はひとりでも、判断はひとりで背負いません。代表が医師なので、迷ったらその場で電話できます。精神科が未経験の方に、安心して始めてもらうための仕組みです。",
              },
              {
                title: "お互い様の約束",
                body: "会社は、契約した勤務枠と収入を守ります。シフトの変更をお願いすることはあっても、それは相談であって命令ではなく、断っても不利益はありません。子どもの行事も、急な用事も、お互い様。この約束は制度として文章になっています。",
              },
              {
                title: "記録は音声とAIで",
                body: "訪問後の記録は、音声入力とAIが下書きまで作ります。夜まで記録に追われる訪問看護の常識を、仕組みで変えているところです。浮いた時間は、利用者様との対話と、あなた自身の暮らしに返します。",
              },
              {
                title: "AIで学べるステーション",
                body: "利用者役のAIを相手にした会話のトレーニングなど、新しい学び方を取り入れています。「同行できる先輩の数」に縛られず、失敗を気にせず何度でも練習できる環境を整えていきます。新しい道具を面白がれる方、大歓迎です。",
              },
            ].map((item) => (
              <li
                key={item.title}
                className="rounded-3xl border border-border/80 bg-card p-5 sm:p-7"
              >
                <h3 className="text-lg font-bold text-[var(--ritanowa-terracotta)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            主な数字は下にそのまま載せています。さらに細かい条件は、カジュアル面談で資料を見ながらご説明します。
          </p>
        </div>
      </RevealSection>

      <RevealSection className="border-t border-border/50 bg-[color-mix(in_srgb,var(--background)_94%,var(--ritanowa-sand))] py-10 md:py-16">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-[var(--ritanowa-gold)]">
            Money Talks
          </p>
          <h2 className="mt-3 text-center text-2xl font-bold tracking-tight md:text-3xl">
            お金の話を、先にぜんぶ
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-pretty text-lg leading-relaxed text-muted-foreground">
            「詳細は面談で」と隠すお金の話が、応募の一番のブレーキだと思っています。だから先に載せます。
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-border/80 bg-card p-5 sm:p-7">
              <h3 className="text-lg font-bold">スポット（1件ずつ）</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                訪問1件4,000円〜（30〜60分・移動と記録の時間を含む）。
                <strong className="font-semibold text-foreground">
                  週1件から、ご希望の曜日・時間帯で。
                </strong>
              </p>
            </div>
            <div className="rounded-3xl border border-border/80 bg-card p-5 sm:p-7">
              <h3 className="text-lg font-bold">常勤（月給）</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                看護師は月給30万円から。フルタイム常勤の年間休日は115日。その先は45万円まで昇格の階段が公開されています。週4日勤務のご希望など、働き方はあわせます。
                <strong className="font-semibold text-foreground">
                  オンコール・夜間待機はありません。
                </strong>
              </p>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            昇格の基準はチェックリストとして全員に公開。社会保険は法定どおり完備です。
          </p>
        </div>
      </RevealSection>

      <RevealSection className="border-t border-border/50 py-10 md:py-16">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <h2 id="day" className="scroll-mt-44 text-center text-2xl font-bold tracking-tight md:text-3xl">
            職員の1日
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-pretty text-lg leading-relaxed text-muted-foreground">
            常勤の2人の1日と、スポットの働き方の例を2つ。自分ならどれが近いか、想像しながら読んでください。
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                name: "みくりんの1日",
                tag: "管理者・常勤",
                note: "管理者としてステーション全体も見る日の例です。",
                href: "/recruit/interview/mikurin",
                rows: [
                  ["9:00", "事務所で朝の確認。今日の訪問と気になる利用者様を共有"],
                  ["9:30", "午前の訪問2件。あいだの移動で記録を音声入力"],
                  ["13:00", "お昼。午後イチで学校・相談支援事業所と連絡調整"],
                  ["15:00", "夕方の訪問1件と、新しいご相談の調整"],
                  ["17:30", "AIの記録下書きを確認して退勤"],
                ],
              },
              {
                name: "ましちゃんの1日",
                tag: "看護師・常勤",
                note: "家庭と両立しながら働く日の例です。",
                href: "/recruit/interview/mashichan",
                rows: [
                  ["9:15", "自宅から1件目へ直行"],
                  ["11:00", "2件目。移動の車内で記録を音声入力"],
                  ["13:00", "お昼休み"],
                  ["14:00", "3件目・4件目の訪問"],
                  ["16:30", "記録を確認してそのまま直帰。夕方は家族の時間"],
                ],
              },
              {
                name: "スポット・がっつり型",
                tag: "1日4〜5件",
                note: "1件4,000円なので、1日4件で16,000円。週5日なら月32万円のペースです。",
                rows: [
                  ["10:00", "1件目。日中の訪問からスタート"],
                  ["11:30", "2件目"],
                  ["14:00", "3件目。合間の移動で記録は済んでいく"],
                  ["16:00", "4件目を終えて直帰"],
                ],
              },
              {
                name: "スポット・副業型",
                tag: "週1件から",
                note: "ふだんは病院やクリニックで勤務。すきまの時間だけ、りたのわで訪問する形です。",
                rows: [
                  ["土曜", "午前に2件だけ。これで8,000円"],
                  ["平日", "本業が休みの日に1〜2件入れる方も"],
                  ["", "訪問看護を試してみたい方の入口としても使えます。合うと感じたら、件数を増やすのも常勤に切り替えるのも自由です"],
                ],
              },
            ].map((d) => (
              <div
                key={d.name}
                className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm sm:p-7"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold">{d.name}</h3>
                  <span className="rounded-full bg-[color-mix(in_srgb,var(--ritanowa-terracotta)_12%,var(--background))] px-3 py-1 text-xs font-semibold text-[var(--ritanowa-terracotta)]">
                    {d.tag}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {d.note}
                </p>
                <div className="mt-5 space-y-0">
                  {d.rows.map(([time, body], i) => (
                    <div
                      key={`${d.name}-${i}`}
                      className="flex gap-3 border-l-2 border-[var(--ritanowa-gold)]/50 pb-5 pl-3 last:pb-0"
                    >
                      <span className="w-12 shrink-0 text-sm font-bold text-[var(--ritanowa-terracotta)]">
                        {time}
                      </span>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {body}
                      </p>
                    </div>
                  ))}
                </div>
                {"href" in d && d.href ? (
                  <p className="mt-5 text-right">
                    <Link
                      href={d.href}
                      className="font-semibold text-[var(--ritanowa-terracotta)] underline-offset-4 hover:underline"
                    >
                      詳しく見る →
                    </Link>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm leading-relaxed text-muted-foreground">
            ※いずれも一例です。件数や時間帯は、ご希望に合わせて組みます。
          </p>
        </div>
      </RevealSection>

      <RevealSection className="border-t border-border/50 py-10 md:py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
            正直に、大変なこともあります
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-pretty text-lg leading-relaxed text-muted-foreground">
            いいことばかり書いて入職後にがっかりされるのが、いちばん悲しいので。
          </p>
          <ul className="mt-10 space-y-4">
            {[
              "こころの揺れに付き合う仕事です。うまく言葉が届かない日、帰り道に考え込んでしまう日もあります。だからこそ、ひとりで抱えない仕組み（チームでの相談・医師のバックアップ・観察の型）を整えています。",
              "訪問はひとりで伺う場面が中心です。同行期間をしっかり取り、「ひとりで行ける」とお互いに思えるまで先に立ちませんが、最初は緊張すると思います。",
              "車での移動が毎日あります。雨の日も、暑い日もあります。",
              "立ち上げ期のステーションです。仕組みが毎月のように良くなっていく面白さと、まだ整っていないものに出会う不便さの両方があります。",
            ].map((body) => (
              <li
                key={body}
                className="rounded-3xl border border-border/80 bg-card p-6 text-base leading-relaxed text-muted-foreground shadow-sm"
              >
                {body}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-2xl text-center text-pretty text-base leading-relaxed text-muted-foreground">
            決まった正解だけをこなしたい方には、揺らぎの多い仕事かもしれません。逆に、目の前の人に合わせて考えることが好きな方には、これ以上ない仕事だと思っています。
          </p>
        </div>
      </RevealSection>

      <RevealSection className="border-t border-border/50 py-10 md:py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
            訪問看護がはじめての方・一度離れた方へ
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-pretty text-lg leading-relaxed text-muted-foreground">
            看護師さんが訪問看護をためらう理由、離れていく理由は、だいたい決まっています。りたのわは、それをひとつずつ設計で消してきました。いまの正直な答えを書きます。
          </p>
          <ul className="mt-10 space-y-4">
            {[
              ["「夜のオンコールが不安」", "りたのわに、オンコールはありません。夜中に携帯が鳴る生活は、ここにはありません。"],
              ["「ひとりで訪問する責任が重い」", "代表が医師です。判断に迷ったら、その場で医師に連絡し、対応の指示を仰ぐことができます。最初のひと月は必ず同行から始めます。"],
              ["「記録と書類を、家に持ち帰りたくない」", "ICTを重視しています。書類のための残業や持ち帰りをなくす仕組みづくりを続けています。"],
              ["「教育がないまま現場に出されるのが怖い」", "うちでは、ありえません。成長図鑑という300項目のリストで、できることが増えるのが目に見えます。いきなりひとりでは行かせません。"],
              ["「子どもの熱で休みにくいのでは」", "うちは休みやすい職場です。お互い様を約束にしています。それでも正直、小さな所帯なので調整をお願いする日はあります。それにあわせて働きやすさを大きくあげる働き方も用意しました。"],
            ].map(([q, a]) => (
              <li
                key={q}
                className="rounded-3xl border border-border/80 bg-card p-6 shadow-sm"
              >
                <p className="font-bold">{q}</p>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {a}
                </p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-2xl text-center text-pretty text-base leading-relaxed text-muted-foreground">
            気になることは、見学のときに今のスタッフへ直接聞いてください。
          </p>
        </div>
      </RevealSection>

      <RevealSection className="border-t border-border/50 bg-[color-mix(in_srgb,var(--background)_94%,var(--ritanowa-sand))] py-10 md:py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
            応募から入職まで
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-pretty text-lg leading-relaxed text-muted-foreground">
            全部で2週間ほど。最短1週間です。どの段階でやめても大丈夫です。
          </p>
          <ol className="mt-10 space-y-0">
            {[
              ["1", "LINEか電話で連絡", "「質問だけ」「話を聞くだけ」で大丈夫です。履歴書は要りません。"],
              ["2", "カジュアル面談（30分・オンライン可)", "働き方とお金の話を、資料を見ながら正直にします。志望動機は聞きません。"],
              ["3", "同行見学（半日）", "実際の訪問に一緒に伺います。現場を見てから決めてください。条件のすり合わせもここで。"],
              ["4", "内定・入職", "書類はこちらで整えます。社会保険や扶養の相談もお任せください。"],
            ].map(([step, title, body]) => (
              <li
                key={step}
                className="flex gap-3 border-l-2 border-[var(--ritanowa-terracotta)]/40 pb-8 pl-3 sm:pl-6 last:pb-0"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--ritanowa-terracotta)] font-bold text-white">
                  {step}
                </span>
                <div>
                  <h3 className="font-bold text-foreground">{title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </RevealSection>


      <RevealSection className="border-t border-border/50 bg-[color-mix(in_srgb,var(--ritanowa-terracotta)_8%,var(--background))] py-10 md:py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <CtaBlock />
        </div>
      </RevealSection>

      <RevealSection className="mx-auto max-w-3xl px-4 py-14 md:px-8 md:py-20">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          募集職種・勤務の目安
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
          詳細の条件は変更になる場合があります。最新の募集状況はお問い合わせください。
        </p>
        <div className="-mx-1 overflow-x-auto rounded-3xl border border-border/80 bg-card shadow-sm sm:mx-0">
          <table className="w-full min-w-[280px] text-left text-sm sm:text-base md:text-lg">
            <tbody className="divide-y divide-border/70">
              <tr>
                <th className="w-[34%] min-w-[5.5rem] bg-secondary/50 px-3 py-3 font-semibold text-foreground sm:w-[32%] sm:px-5 sm:py-4 md:w-[32%]">
                  職種
                </th>
                <td className="min-w-0 break-words px-3 py-3 text-muted-foreground sm:px-5 sm:py-4">
                  看護師・准看護師・作業療法士（常勤・スポット）
                </td>
              </tr>
              <tr>
                <th className="bg-secondary/50 px-3 py-3 font-semibold text-foreground sm:px-5 sm:py-4">
                  勤務地
                </th>
                <td className="min-w-0 break-words px-3 py-3 text-muted-foreground sm:px-5 sm:py-4">
                  {siteConfig.addressLines[0]}
                  <span className="mt-1 block text-base">
                    （訪問エリアは主に高崎市周辺。詳細は面談時にご案内します）
                  </span>
                </td>
              </tr>
              <tr>
                <th className="bg-secondary/50 px-3 py-3 font-semibold text-foreground sm:px-5 sm:py-4">
                  応募資格
                </th>
                <td className="min-w-0 break-words px-3 py-3 text-muted-foreground sm:px-5 sm:py-4">
                  看護師・准看護師・作業療法士いずれかの免許をお持ちの方。訪問看護の経験は不問です。子どもが好きな方、人の役に立つのが好きな方、人とのコミュニケーションが好きな方、同じビジョンを持てる方を歓迎します。
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </RevealSection>


      <RevealSection className="border-t border-border/50 bg-[color-mix(in_srgb,var(--background)_94%,var(--ritanowa-sand))] py-10 md:py-16">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <h2 id="team" className="scroll-mt-44 text-center text-2xl font-bold tracking-tight md:text-3xl">
            一緒に働く仲間
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-pretty text-lg leading-relaxed text-muted-foreground">
            どんな人と働くのかが、いちばん気になるところだと思います。まずは2人、紹介させてください。
          </p>
          <div className="mt-10 space-y-8">
            <RepresentativeNurseCard nurse={representativeNurse} />
            {nurses.map((nurse) => (
              <RepresentativeNurseCard key={nurse.id} nurse={nurse} />
            ))}
          </div>
          <p className="mt-8 text-center text-base text-muted-foreground">
            <Link
              href="/staff"
              className="font-medium text-[var(--ritanowa-terracotta)] underline-offset-4 hover:underline"
            >
              スタッフ紹介ページはこちら
            </Link>
          </p>
        </div>
      </RevealSection>


      <RevealSection className="border-t border-border/60 bg-[color-mix(in_srgb,var(--ritanowa-sand)_30%,var(--background))] py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <div className="flex items-center justify-center gap-3 text-[var(--ritanowa-gold)]">
            <CalendarHeart className="size-8" strokeWidth={1.75} aria-hidden />
            <h2 id="apply" className="scroll-mt-44 text-2xl font-bold md:text-3xl">ご応募・お問い合わせ</h2>
          </div>
          <p className="mx-auto mt-4 max-w-xl text-center text-pretty text-lg leading-relaxed text-muted-foreground">
            採用に関するご質問、カジュアル面談、事務所見学のご希望は、お電話またはフォームよりお気軽にどうぞ。
          </p>
          <CtaBlock className="mt-10" />
          <p className="mt-8 text-center text-base text-muted-foreground">
            <Link
              href="/faq#recruit"
              className="font-medium text-[var(--ritanowa-terracotta)] underline-offset-4 hover:underline"
            >
              採用・見学に関するよくある質問（FAQ）
            </Link>
          </p>
        </div>
      </RevealSection>
    </SiteLayout>
  );
}

// Deployment retry: no functional changes.
