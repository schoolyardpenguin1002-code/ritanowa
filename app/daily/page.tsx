import type { Metadata } from "next";
import { Scissors, Trees, CookingPot, BookOpen, Dice5, Flower2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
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
const toys = [
  { title: "ドブル", image: "/daily/dobble.webp", body: "同じ絵を見つけるカードゲーム。よく見て探すことや、ルールを共有して楽しむ時間に。" },
  { title: "かおづくり", image: "/daily/face-magnets.webp", body: "目や口のパーツを組み合わせて、いろいろな表情を作ります。気持ちについて話すきっかけにも。" },
  { title: "絵あわせきしゃポッポ", image: "/daily/hiragana-train.webp", body: "絵とひらがなを合わせながら、文字やことばに親しむ遊びです。" },
  { title: "図形パズル", image: "/daily/shapes-puzzle.webp", body: "色や形を組み合わせて、自由に考えたり試したりする時間を楽しみます。" },
  { title: "トランプ", image: "/daily/playing-cards.webp", body: "神経衰弱やババ抜きなど、年齢や好みに合わせて遊び方を選びます。" },
  { title: "オセロ（リバーシ）", image: "/daily/reversi.webp", body: "どこに置こうか一緒に考えながら、順番や相手とのやり取りを楽しみます。" },
  { title: "バランスウッド", image: "/daily/balance-wood.webp", body: "木の人形を積み重ねて、バランスを考えながら遊びます。崩れても、もう一度試すことを一緒に楽しみます。" },
  { title: "ぐらぐらブロック", image: "/daily/wobbly-blocks.webp", body: "倒れないようにブロックを積むゲーム。どこに置くか考えたり、順番を守って一緒に遊んだりします。" },
  { title: "ナインタイル ポケモンドコダ！", image: "/daily/nine-tiles-pokemon.webp", body: "お題に合わせてポケモンのタイルを並べるゲーム。絵をよく見たり、向きや位置を考えたりしながら楽しく取り組みます。" },
];

export default function DailyPage() {
 return <SiteLayout><SubpageHeader title="りたのわの日常" description="一人ひとりのペースを大切に。小さな日々の積み重ねをご紹介します。" />

 <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14">
   <h2 className="mb-7 text-center text-2xl font-bold md:text-3xl"><span className="inline-block border-b-4 border-[#eac66e] pb-2">一緒に楽しむ、訪問のひとこま</span></h2>
   <article className="mx-auto grid max-w-3xl items-center gap-5 rounded-[28px] bg-[#f8ede3] p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-7 sm:p-6 dark:bg-card">
     <div className="relative aspect-square overflow-hidden rounded-[20px] bg-[#fffdf9]">
       <Image src="/daily/omurice.webp" alt="ケチャップで笑顔を描いた、手作りのオムライス" fill unoptimized sizes="(max-width: 640px) 90vw, 340px" className="object-cover" />
     </div>
     <div className="flex flex-col gap-3 px-2 pb-3 sm:pb-0">
       <p className="text-sm font-bold text-[#9f644d]">クッキング</p>
       <h3 className="text-xl font-bold leading-snug md:text-2xl">一緒に作ったオムライス</h3>
       <p className="leading-relaxed text-muted-foreground">ケチャップでにっこり笑顔を描いたオムライス。作る楽しさや、小さな「できた！」を大切にしながら、一緒に過ごす時間を楽しんでいます。</p>
     </div>
   </article>
 </section>

 <section className="bg-[#faf5e9] py-10 dark:bg-background md:py-16">
   <div className="mx-auto max-w-5xl px-4 sm:px-6">
     <h2 className="mb-3 text-center text-2xl font-bold md:text-3xl"><span className="inline-block border-b-4 border-[#eac66e] pb-2">訪問で使っているおもちゃ</span></h2>
     <p className="mx-auto mb-8 max-w-2xl text-center leading-relaxed text-muted-foreground">りたのわのおもちゃをご紹介します。好きな遊びをきっかけに、お子さまと一緒に楽しむ時間を大切にしています。</p>
     <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
       {toys.map(({ title, image, body }) => (
         <article key={title} className="flex min-w-0 flex-col overflow-hidden rounded-[24px] bg-[#fffdf9] p-2.5 shadow-[0_3px_12px_#6346240b] sm:p-3 dark:bg-card">
           <div className="relative aspect-square overflow-hidden rounded-[16px] bg-[#ece7df]">
             <Image src={image} alt={title + "（りたのわで使用しているおもちゃ）"} fill unoptimized sizes="(max-width: 640px) 44vw, (max-width: 1024px) 45vw, 30vw" className="object-contain" />
           </div>
           <div className="flex flex-1 flex-col gap-2 px-2 pb-3 pt-4 sm:px-3">
             <h3 className="text-base font-bold leading-snug sm:text-lg">{title}</h3>
             <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{body}</p>
           </div>
         </article>
       ))}
     </div>
     <p className="mt-7 text-center"><Link href="/blog/play-as-nursing-support" className="inline-flex min-h-11 items-center rounded-full border border-[#a48970] bg-[#fffdf9] px-5 py-2 text-sm font-bold text-[#644630] hover:bg-[#f4ecde]">遊びを通した訪問看護について読む</Link></p>
   </div>
 </section>
 <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-16"><h2 className="mb-3 text-center text-2xl font-bold">訪問での活動例</h2><p className="mx-auto mb-8 max-w-2xl text-center leading-relaxed text-muted-foreground">活動は一例です。お子さまの気持ちや体調、看護計画に合わせて内容を考えています。</p><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{activities.map(({title,icon:Icon,color,body})=><article key={title} className="overflow-hidden rounded-3xl border border-border/60 bg-card"><div className={`flex flex-col items-center gap-3 p-6 text-[#52694f] ${color}`}><Icon aria-hidden className="size-12" strokeWidth={1.5}/><h3 className="text-lg font-bold">{title}</h3></div><p className="p-5 text-base leading-relaxed text-muted-foreground">{body}</p></article>)}</div><p className="mt-10 text-center"><Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-[#e3eadb] px-6 font-semibold text-[#52694f]">お問い合わせ</Link></p></section></SiteLayout>;
}