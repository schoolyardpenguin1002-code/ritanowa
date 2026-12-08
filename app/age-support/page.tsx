import type { Metadata } from "next";
import Link from "next/link";
import { Blocks, Backpack, BookOpen, Sprout, HeartHandshake, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";
import { getAllBlogPosts } from "@/lib/content";

export const metadata: Metadata = { title: "年齢別の支援内容｜高崎市・前橋市の小児精神科訪問看護", description: "未就学児・小学生・中学生・高校生世代の発達や不登校、こころのお悩みに合わせた訪問看護の支援例をご紹介します。", alternates: { canonical: "/age-support" } };
const ages = [
 {id:"preschool",title:"未就学児",icon:Blocks,color:"bg-[#f5e8e3]",tag:"成長の土台を、一緒に育てる。", worries:["癇癪や気持ちの切り替えが難しい","こだわりや感覚過敏がある","食事・着替え・トイレが苦手","集団生活や就学が心配"], support:"遊びを通したコミュニケーション、絵カードなどの視覚的支援、生活習慣や就学準備、ご家族への関わり方の提案。",match:/感覚|こだわり|予定変更|切り替え/},
 {id:"elementary",title:"小学生",icon:Backpack,color:"bg-[#e5eddf]",tag:"小さな「できた」を積み重ねる。",worries:["学校に行けない・行き渋りがある","ゲームやタブレットをやめられない","負けたり失敗したりすると怒ってしまう","お友達との距離感や宿題・準備が難しい","自信が持てない"],support:"生活リズムの調整、本人の気持ちに合わせた学校生活への支援、感情の整理、対人関係や学習への取り組み、成功体験を積み重ねる関わり。",match:/ゲーム|負け|友達|不登校/},
 {id:"junior",title:"中学生",icon:BookOpen,color:"bg-[#e5edf2]",tag:"揺れ動くこころに寄り添う。",worries:["不登校や昼夜逆転が続いている","人と関わることに疲れてしまう","気持ちをうまく伝えられない","不安や気分の落ち込みがある","家族との衝突や将来への不安がある"],support:"安心して話せる関係づくり、心身の状態の観察、生活リズムの支援、気持ちの整理、学校や関係機関との連携、ご家族へのサポート。",match:/不登校|睡眠|気持ち|不安/},
 {id:"high",title:"高校生世代",icon:Sprout,color:"bg-[#f4e6d8]",tag:"自分らしい未来への一歩を支える。",worries:["学校生活や進路に不安がある","外出や人との関わりが難しい","自分を否定してしまう","こころや体調が安定しない","将来の自立が心配"],support:"こころの安定に向けた支援、セルフケア、生活習慣の調整、進路や将来についての気持ちの整理、自立に向けた段階的なサポート。",match:/不安|不登校|ひきこもり|気持ち/},
];
export default function AgeSupportPage(){
 const posts=getAllBlogPosts();
 return <SiteLayout><SubpageHeader title="年齢別の支援内容" description="成長の段階や一人ひとりの気持ちに合わせて、お子さまとご家族に寄り添います。" />
 <div className="mx-auto w-full max-w-5xl space-y-10 px-4 py-10 md:px-8 md:py-16">
 <nav aria-label="年齢から探す" className="grid grid-cols-2 gap-3 md:grid-cols-4">{ages.map(({id,title,icon:Icon,color})=><a key={id} href={"#"+id} className={color+" flex flex-col items-center gap-2 rounded-3xl p-4 font-bold text-[#52694f]"}><Icon aria-hidden className="size-9" strokeWidth={1.5}/>{title}</a>)}</nav>
 {ages.map(({id,title,icon:Icon,color,tag,worries,support,match})=><section key={id} id={id} className={color+" scroll-mt-40 rounded-3xl p-5 text-[#35443a] sm:p-8"}><div className="flex items-center gap-4"><Icon aria-hidden className="size-12 shrink-0" strokeWidth={1.5}/><div><h2 className="text-2xl font-bold">{title}</h2><p className="mt-1">{tag}</p></div></div><div className="mt-6 grid gap-5 md:grid-cols-2"><div><h3 className="font-bold">こんなお悩みはありませんか？</h3><ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">{worries.map(w=><li key={w}>{w}</li>)}</ul></div><div className="rounded-2xl bg-[#fffdf9] p-5"><h3 className="font-bold">りたのわでできること</h3><p className="mt-3 leading-relaxed">{support}</p></div></div><div className="mt-5 space-y-2"><h3 className="text-sm font-bold">関連コラム</h3>{posts.filter(p=>match.test(p.frontmatter.title)).slice(0,2).map(p=><Link key={p.slug} href={"/blog/"+p.slug} className="flex items-center gap-2 text-sm underline underline-offset-4"><ArrowRight aria-hidden className="size-4 shrink-0"/>{p.frontmatter.title}</Link>)}</div></section>)}
 <section className="rounded-3xl border border-border/60 bg-card p-6 sm:p-8"><h2 className="flex items-center gap-3 text-xl font-bold"><HeartHandshake aria-hidden className="size-8 text-[#789477]"/>すべての年齢に共通して大切にしていること</h2><ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed"><li>お子さまの気持ちとペースを尊重する</li><li>苦手なことだけでなく、得意なことにも目を向ける</li><li>安心できるご自宅で関係を築く</li><li>ご家族にも寄り添い、学校・放デイ・主治医などと必要に応じて連携する</li></ul><p className="mt-5 leading-relaxed">登校することだけを目標にせず、お子さまが安心して過ごせることを大切にします。</p><p className="mt-4 text-sm leading-relaxed text-muted-foreground">年齢区分は目安です。実際の支援は発達段階や体調、ご本人の気持ち、主治医の指示、看護計画に合わせて考えます。</p></section>
 <div className="flex flex-wrap justify-center gap-3"><Link href="/daily" className="rounded-full border border-border px-6 py-3 font-semibold">りたのわの日常</Link><Link href="/contact" className="rounded-full bg-[#e3eadb] px-6 py-3 font-semibold text-[#52694f]">お気軽にご相談ください</Link></div></div></SiteLayout>;
}
