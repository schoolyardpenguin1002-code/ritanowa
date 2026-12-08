import type { Metadata } from "next";
import Link from "next/link";
import { School, Users, HeartHandshake, BookOpen, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";

export const metadata: Metadata = { title: "学校・関係機関の皆さまへ｜高崎市・前橋市の訪問看護", description: "不登校や発達特性のあるお子さまを、学校・福祉・医療と連携して支える訪問看護ステーションりたのわ。関係機関からのご相談も承ります。", alternates: { canonical: "/partnership" } };
const partners = ["保育園・幼稚園・小学校・中学校・高校","スクールカウンセラー・スクールソーシャルワーカー","教育支援センター・フリースクール","児童発達支援・放課後等デイサービス","相談支援専門員","医療機関・行政・児童相談所"];
const supports = ["ご家庭での心身の状態や生活状況の把握","不登校のお子さまへの継続的な支援","発達特性に合わせた関わり方の検討","ご家族への相談支援","ご本人・ご家族の同意に基づく情報共有","必要に応じたケース会議や支援方針の検討への参加"];
const concerns = ["不登校が続き、ご家庭での様子が分からない","学校以外にも安心できる支援者が必要","保護者の負担が大きくなっている","福祉サービスと医療の連携が必要","お子さまへの関わり方を一緒に考えてほしい"];
const steps = ["学校・関係機関からのお問い合わせ","同意に配慮したお子さまの状況や課題の共有","ご本人・ご家族の意向確認","主治医との連携・訪問看護の利用調整","継続的な支援・関係機関との連携"];
export default function PartnershipPage() {
 return <SiteLayout><SubpageHeader title="学校・関係機関の皆さまへ" description="お子さまを、地域で一緒に支えていく。" />
 <div className="mx-auto w-full max-w-5xl space-y-10 px-4 py-10 md:px-8 md:py-16">
 <p className="mx-auto max-w-3xl text-center leading-loose text-muted-foreground">学校と家庭、それぞれの場所で見せるお子さまの姿を共有し、支援の方向性を一緒に考えていきます。お子さまの気持ちとご家族の意向を大切に、医療・教育・福祉のつながりを育てます。</p>
 <div className="grid gap-5 md:grid-cols-2">{[{title:"連携する関係機関",icon:School,items:partners,color:"bg-[#e5edf2]"},{title:"りたのわができること",icon:HeartHandshake,items:supports,color:"bg-[#e5eddf]"}].map(({title,icon:Icon,items,color})=><section key={title} className={color+" rounded-3xl p-5 text-[#35443a] sm:p-8"}><h2 className="flex items-center gap-3 text-xl font-bold"><Icon aria-hidden className="size-8 shrink-0" strokeWidth={1.5}/>{title}</h2><ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed">{items.map(item=><li key={item}>{item}</li>)}</ul></section>)}</div>
 <section className="rounded-3xl bg-[#f4e6d8] p-5 text-[#514737] sm:p-8"><h2 className="flex items-center gap-3 text-xl font-bold"><Users aria-hidden className="size-8 shrink-0" strokeWidth={1.5}/>こんなときはご相談ください</h2><ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed">{concerns.map(item=><li key={item}>{item}</li>)}</ul></section>
 <section><h2 className="mb-6 text-center text-2xl font-bold">ご相談から連携までの流れ</h2><ol className="mx-auto max-w-3xl space-y-4">{steps.map((step,i)=><li key={step} className="flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-4 sm:p-5"><span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e5eddf] font-bold text-[#52694f]">{i+1}</span><span className="font-medium">{step}</span></li>)}</ol><p className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">訪問看護の利用には主治医の指示書が必要です。個人情報の共有はご本人・ご家族の同意に基づき行います。</p></section>
 <section className="rounded-3xl border border-border/60 bg-card p-5 sm:p-8"><h2 className="flex items-center gap-3 text-xl font-bold"><BookOpen aria-hidden className="size-7 text-[#789477]"/>関連するページ</h2><div className="mt-4 grid gap-3 sm:grid-cols-2">{[{href:"/futoko",title:"不登校のご家庭へ"},{href:"/age-support",title:"年齢別の支援内容"},{href:"/visit-nursing",title:"小児精神科訪問看護とは"},{href:"/flow",title:"利用の流れ"}].map(item=><Link key={item.href} href={item.href} className="flex items-center justify-between gap-2 rounded-xl border border-border/60 p-4 font-medium">{item.title}<ArrowRight aria-hidden className="size-4 shrink-0"/></Link>)}</div></section>
 <section className="rounded-3xl bg-[#e5eddf] p-6 text-center text-[#35443a] sm:p-10"><h2 className="text-xl font-bold">関係機関の皆さまからのご相談</h2><p className="mt-4 leading-relaxed">利用につながるかどうかにかかわらず、まずはお気軽にご相談ください。</p><Link href="/contact" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[#52694f] px-6 py-3 font-semibold text-white">お問い合わせ</Link></section>
 </div></SiteLayout>;
}
