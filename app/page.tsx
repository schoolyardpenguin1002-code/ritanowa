import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import Link from "next/link";
import { HeartHandshake, Flower2, ArrowRight, Blocks, Backpack, BookOpen, Sprout } from "lucide-react";
import { getAllBlogPosts } from "@/lib/content";
import { ColumnCard } from "@/components/ColumnCard";
import { alternateColumnCovers } from "@/lib/column-order";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ConcernGateway } from "@/components/sections/ConcernGateway";
import { DirectorMessage } from "@/components/sections/DirectorMessage";
import { Hero } from "@/components/sections/Hero";
import { RepresentativeNurseIntro } from "@/components/sections/RepresentativeNurseIntro";
import { Recruit } from "@/components/sections/Recruit";
import { Services } from "@/components/sections/Services";
import { SpecialtyPillars } from "@/components/sections/SpecialtyPillars";

export const metadata: Metadata = { alternates: { canonical: "/" } };
const businessSchema = { "@context": "https://schema.org", "@type": "MedicalBusiness", "@id": "https://ritanowa.jp/#organization", name: siteConfig.name, url: "https://ritanowa.jp/", image: "https://ritanowa.jp/ritanowa-hero.png", telephone: siteConfig.phoneDisplay, address: { "@type": "PostalAddress", streetAddress: "浜尻町209-5", addressLocality: "高崎市", addressRegion: "群馬県", addressCountry: "JP" }, areaServed: siteConfig.serviceAreaMunicipalities.map(name => ({ "@type": "AdministrativeArea", name })), sameAs: [siteConfig.instagramUrl], description: siteConfig.concept };
function SoftWave() {
  return <div aria-hidden="true" className="pointer-events-none mx-auto h-5 w-full max-w-6xl px-4 text-[#d7c9a6] sm:h-7"><svg viewBox="0 0 1200 28" preserveAspectRatio="none" className="size-full"><path d="M0 14 Q75 2 150 14 T300 14 T450 14 T600 14 T750 14 T900 14 T1050 14 T1200 14" fill="none" stroke="currentColor" strokeWidth="2" opacity=".65"/></svg></div>;
}

export default function Home() {
  const latestColumns = alternateColumnCovers(getAllBlogPosts().slice(0, 6)).slice(0, 3);
  return (
    <SiteLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema).replace(/</g, "\\u003c") }} />
      <Hero />
      <section aria-label="新規ご利用のご相談" className="mx-auto w-full max-w-5xl px-4 py-5 md:px-8">
        <div className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-card p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="min-w-0"><h2 className="flex items-center gap-2 text-base font-bold"><span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-[#829677]"/>新規ご利用のご相談受付中</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">訪問可能な曜日・時間帯については、お住まいの地域やご希望に合わせてご相談させていただきます。</p></div>
          <Link href="/contact" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#e5eddf] px-5 py-2 text-sm font-semibold text-[#52694f]">お気軽にご相談ください<ArrowRight aria-hidden className="size-4"/></Link>
        </div>
      </section>
      <SpecialtyPillars />
      <SoftWave />
      <ConcernGateway />
      <Services />
      <section className="mx-auto w-full max-w-5xl px-4 py-10 md:px-8 md:py-14">
        <h2 className="text-center text-2xl font-bold md:text-3xl">年齢別の支援内容</h2>
        <p className="mt-3 text-center leading-relaxed text-muted-foreground">成長の段階に合わせて、一人ひとりに寄り添います。</p>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[{id:"preschool",title:"未就学児",body:"生活習慣・発達・就学準備",icon:Blocks,color:"bg-[#f5e8e3]"},{id:"elementary",title:"小学生",body:"不登校・感情・お友達との関わり",icon:Backpack,color:"bg-[#e5eddf]"},{id:"junior",title:"中学生",body:"思春期・対人関係・生活リズム",icon:BookOpen,color:"bg-[#e5edf2]"},{id:"high",title:"高校生世代",body:"こころの安定・進路・自立",icon:Sprout,color:"bg-[#f4e6d8]"}].map(({id,title,body,icon:Icon,color})=><Link key={id} href={"/age-support#"+id} className={color+" flex flex-col items-center gap-3 rounded-3xl p-4 text-center text-[#52694f] sm:p-6"}><Icon aria-hidden className="size-10" strokeWidth={1.5}/><h3 className="font-bold">{title}</h3><p className="text-sm leading-relaxed">{body}</p></Link>)}</div>
      </section>
      <SoftWave />

      {latestColumns.length > 0 && (
        <section id="latest-columns" className="bg-[#faf6ed] py-12 dark:bg-background md:py-20">
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <div className="relative mx-auto mb-9 max-w-5xl text-center">
              <div aria-hidden="true" className="pointer-events-none absolute -left-2 top-0 hidden h-24 w-40 bg-contain bg-left bg-no-repeat mix-blend-multiply lg:block dark:hidden" style={{ backgroundImage: "url(/columns/column-flower.webp)", filter: "brightness(1.10)" }} />
              <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-4 hidden h-28 w-28 bg-contain bg-right bg-no-repeat mix-blend-multiply lg:block dark:hidden" style={{ backgroundImage: "url(/columns/column-sun.webp)", filter: "brightness(1.10)" }} />
              <h2 className="inline-block border-b-4 border-[#eac66e] pb-2 font-bold text-3xl md:text-4xl">りたのわのコラム</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">お子さまとの暮らしや、こころのケアのヒントをお届けします。</p>
            </div>
            <ul aria-label="新着コラム" className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3 lg:gap-6">
              {latestColumns.map((item) => (
                <li key={item.slug} className="w-[82%] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none">
                  <ColumnCard slug={item.slug} frontmatter={item.frontmatter} />
                </li>
              ))}
            </ul>
            <div className="mt-6 text-center">
              <Link href="/blog" className="inline-flex min-h-12 items-center gap-3 rounded-full border border-[#a48970] bg-card px-7 py-3 font-bold hover:bg-secondary">コラム一覧を見る<ArrowRight aria-hidden className="size-4" /></Link>
            </div>
          </div>
        </section>
      )}
      <DirectorMessage />
      <RepresentativeNurseIntro />
      <section className="mx-auto w-full max-w-5xl px-4 py-10 md:px-8 md:py-14"><h2 className="mb-6 text-center text-2xl font-bold">もっと、りたのわを知る</h2><div className="grid gap-3 sm:grid-cols-2">{[{href:"/daily",title:"りたのわの日常",body:"訪問での遊びや活動をご紹介します。",icon:Flower2,color:"bg-[#e8efe4]"},{href:"/family-voices",title:"ご家族の声",body:"現在、掲載準備中です。",icon:HeartHandshake,color:"bg-[#f3e4e1]"}].map(({href,title,body,icon:Icon,color})=><Link key={href} href={href} className={`group flex items-center gap-4 rounded-3xl p-5 text-[#52694f] sm:p-7 ${color}`}><Icon aria-hidden className="size-10 shrink-0" strokeWidth={1.5}/><div className="min-w-0 flex-1"><h2 className="text-lg font-bold">{title}</h2><p className="mt-1 text-sm leading-relaxed">{body}</p></div><ArrowRight aria-hidden className="size-5 shrink-0 transition-transform group-hover:translate-x-1"/></Link> )}<Link href="/partnership" className="group flex items-center gap-4 rounded-3xl bg-[#e5edf2] p-5 text-[#35443a] sm:col-span-2 sm:p-6"><HeartHandshake aria-hidden className="size-10 shrink-0" strokeWidth={1.5}/><div className="min-w-0 flex-1"><h2 className="text-lg font-bold">学校・関係機関の皆さまへ</h2><p className="mt-1 text-sm leading-relaxed">お子さまを、地域で一緒に支えていく。</p></div><ArrowRight aria-hidden className="size-5 shrink-0 transition-transform group-hover:translate-x-1"/></Link></div></section>
      <Recruit />
    </SiteLayout>
  );
}
