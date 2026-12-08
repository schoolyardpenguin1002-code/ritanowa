import type { Metadata } from "next";
import { Scissors, Trees, CookingPot, BookOpen, Dice5, Flower2 } from "lucide-react";
import Link from "next/link";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";
export const metadata: Metadata = { alternates: { canonical: "/daily" }, title: "りたのわの日常", description: "訪問看護での遊びや活動をご紹介します。" };
const activities = [
 { title: "折り紙・工作", icon: Scissors, color: "bg-[#f2e2df]", body: "好きなものを作ったり、色を選んだり。自分のペースで楽しむ時間です。" },
 { title: "お散歩・外遊び", icon: Trees, color: "bg-[#e3ebdb]", body: "身近な自然や季節を感じながら、無理のない範囲で体を動かします。" },
 { title: "クッキング", icon: CookingPot, color: "bg-[#f3e5cd]", body: "材料を選ぶ、混ぜる、作るなど、一緒に取り組みます。" },
 { title: "学習・宿題", icon: BookOpen, color: "bg-[#e3eaf0]", body: "お子さまの気持ちやペースに合わせて、学習に取り組む時間を支えます。" },
 { title: "ゲーム・遊び", icon: Dice5, color: "bg-[#ebe3f0]", body: "好きな遊びを通して、やり取りや一緒に楽しむ時間を大切にします。" },
 { title: "季節の活動", icon: Flower2, color: "bg-[#f2e8d8]", body: "季節に合わせた工作や遊びなどを楽しみます。" },
];
export default function DailyPage() {
 return <SiteLayout><SubpageHeader title="りたのわの日常" description="一人ひとりのペースを大切に。小さな日々の積み重ねをご紹介します。" />
 <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-16"><h2 className="mb-3 text-center text-2xl font-bold">訪問での活動例</h2><p className="mx-auto mb-8 max-w-2xl text-center leading-relaxed text-muted-foreground">活動は一例です。お子さまの気持ちや体調、看護計画に合わせて内容を考えています。</p><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{activities.map(({title,icon:Icon,color,body})=><article key={title} className="overflow-hidden rounded-3xl border border-border/60 bg-card"><div className={`flex flex-col items-center gap-3 p-6 text-[#52694f] ${color}`}><Icon aria-hidden className="size-12" strokeWidth={1.5}/><h3 className="text-lg font-bold">{title}</h3></div><p className="p-5 text-base leading-relaxed text-muted-foreground">{body}</p></article>)}</div><p className="mt-10 text-center"><Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-[#e3eadb] px-6 font-semibold text-[#52694f]">お問い合わせ</Link></p></section></SiteLayout>;
}