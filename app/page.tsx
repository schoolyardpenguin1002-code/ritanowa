import Link from "next/link";
import { HeartHandshake, Flower2, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { ConcernGateway } from "@/components/sections/ConcernGateway";
import { DirectorMessage } from "@/components/sections/DirectorMessage";
import { Hero } from "@/components/sections/Hero";
import { RepresentativeNurseIntro } from "@/components/sections/RepresentativeNurseIntro";
import { Recruit } from "@/components/sections/Recruit";
import { Services } from "@/components/sections/Services";
import { SpecialtyPillars } from "@/components/sections/SpecialtyPillars";

function SoftWave() {
  return <div aria-hidden="true" className="pointer-events-none mx-auto h-5 w-full max-w-6xl px-4 text-[#d7c9a6] sm:h-7"><svg viewBox="0 0 1200 28" preserveAspectRatio="none" className="size-full"><path d="M0 14 Q75 2 150 14 T300 14 T450 14 T600 14 T750 14 T900 14 T1050 14 T1200 14" fill="none" stroke="currentColor" strokeWidth="2" opacity=".65"/></svg></div>;
}

export default function Home() {
  return (
    <SiteLayout>
      <Hero />
      <SpecialtyPillars />
      <SoftWave />
      <ConcernGateway />
      <Services />
      <SoftWave />
      <DirectorMessage />
      <RepresentativeNurseIntro />
      <section className="mx-auto max-w-5xl px-4 py-10 md:px-8 md:py-14"><div className="grid gap-4 sm:grid-cols-2">{[{href:"/daily",title:"りたのわの日常",body:"訪問での遊びや活動をご紹介します。",icon:Flower2,color:"bg-[#e8efe4]"},{href:"/family-voices",title:"ご家族の声",body:"現在、掲載準備中です。",icon:HeartHandshake,color:"bg-[#f3e4e1]"}].map(({href,title,body,icon:Icon,color})=><Link key={href} href={href} className={`group flex items-center gap-4 rounded-3xl p-5 text-[#52694f] sm:p-7 ${color}`}><Icon aria-hidden className="size-10 shrink-0" strokeWidth={1.5}/><div className="min-w-0 flex-1"><h2 className="text-lg font-bold">{title}</h2><p className="mt-1 text-sm leading-relaxed">{body}</p></div><ArrowRight aria-hidden className="size-5 shrink-0 transition-transform group-hover:translate-x-1"/></Link>)}</div></section>
      <Recruit />
    </SiteLayout>
  );
}
