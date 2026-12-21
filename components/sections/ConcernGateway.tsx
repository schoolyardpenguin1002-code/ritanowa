import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake } from "lucide-react";

import { RevealSection } from "@/components/motion/RevealSection";

const concerns = [
  { title: "学校に行けない", href: "/blog/school-morning-refusal", image: "/concerns/school.webp", paper: "#fff1d5", accent: "#8a601d" },
  { title: "癇癪が多い", href: "/blog/tantrum-response", image: "/concerns/tantrum.webp", paper: "#fbe7e7", accent: "#a4565a" },
  { title: "ゲームがやめられない", href: "/blog/helping-children-stop-gaming", image: "/concerns/game.webp", paper: "#e7f0dc", accent: "#4f7048" },
  { title: "生活リズムが乱れている", href: "/blog/sleep-rhythm", image: "/concerns/rhythm.webp", paper: "#e8f0f7", accent: "#4a6d86" },
  { title: "お友達との関係が難しい", href: "/blog/understanding-friends-feelings", image: "/concerns/friends.webp", paper: "#f3eaf7", accent: "#795c88" },
  { title: "子育てに疲れてしまった", href: "/blog/exhausted-by-child-mood", image: "/concerns/parent.webp", paper: "#f8e8df", accent: "#95634a" },
] as const;

export function ConcernGateway() {
  return (
    <RevealSection
      id="concern-gateway"
      className="bg-[#faf6ed] py-12 md:py-20 dark:bg-background"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 md:px-8">
        <div className="relative mx-auto max-w-3xl px-4 text-center">
          <div className="relative inline-block">
            <Image src="/ritanowa-faces-upright.svg" alt="" width={1080} height={670} unoptimized className="pointer-events-none absolute right-full top-[calc(50%_-_52px)] mr-4 hidden h-auto w-40 -translate-y-1/2 rotate-[-5deg] xl:block" />
            <h2 className="inline-block border-b-4 border-[#eac66e] pb-2 text-balance text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl md:text-4xl">こんなお悩みはありませんか？</h2>
          </div>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">気になるお悩みを選んで、りたのわのコラムをお読みください。</p>
          <Image src="/ritanowa-faces-upright.svg" alt="" width={1080} height={670} unoptimized className="pointer-events-none mt-2 h-auto w-24 xl:hidden" />
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-3">
          {concerns.map((c) => (
            <li key={c.href} className="min-w-0">
              <Link
                href={c.href}
                className="group flex h-full min-h-[174px] flex-col items-center justify-center gap-2 rounded-[26px] p-3 text-center text-[#49372d] shadow-[0_3px_12px_#6346240b] transition-transform hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 sm:min-h-[126px] md:flex-row md:gap-4 md:p-5 md:text-left"
                style={{ backgroundColor: c.paper }}
              >
                <Image src={c.image} alt="" width={256} height={256} unoptimized className="size-[76px] shrink-0 select-none object-contain mix-blend-multiply sm:size-24" style={{ filter: "brightness(1.12) contrast(1.04)", maskImage: "linear-gradient(to right, transparent, black 7%, black 93%, transparent), linear-gradient(to bottom, transparent, black 7%, black 93%, transparent)", maskComposite: "intersect" }} />
                <div className="flex min-w-0 flex-1 flex-col items-center gap-2 md:items-start">
                  <div className="w-full text-[.95rem] font-bold leading-snug sm:text-lg">{c.title}</div>
                  <div className="inline-flex items-center gap-1 text-xs font-bold sm:text-sm" style={{ color: c.accent }}>
                    コラムを読む <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex w-full min-w-0 flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link href="/for-whom" className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-[var(--ritanowa-gold)] bg-transparent px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-[color-mix(in_srgb,var(--ritanowa-gold)_12%,transparent)]">お子さま・ご家族へ</Link>
          <Link href="/blog/consult-before-diagnosis" className="inline-flex min-h-12 items-center justify-center rounded-full border border-border/80 bg-card px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary">診断前のご相談について</Link>
          <Link href="/guide" className="inline-flex min-h-12 items-center justify-center rounded-full border border-border/80 bg-card px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary">ご相談のヒント（一覧）</Link>
          <Link href="/faq" className="text-center text-base font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline">よくある質問へ</Link>
        </div>
        <div className="mx-auto mt-7 flex w-full max-w-3xl flex-col items-center justify-between gap-4 rounded-[24px] border border-[#e7ccbe] bg-[#fffaf5] px-5 py-5 text-center sm:flex-row sm:px-7 sm:text-left">
          <div className="min-w-0">
            <p className="flex items-center justify-center gap-2 font-bold text-[#684b40] sm:justify-start"><HeartHandshake className="size-5 shrink-0 text-[#a76b66]" aria-hidden /> ひとりで抱え込まなくて大丈夫。</p>
            <p className="mt-1 text-sm leading-relaxed text-[#68554b]">まずは今のお悩みを聞かせてください。</p>
          </div>
          <Link href="/contact" className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#a43e5a] px-5 py-3 text-base font-bold text-white hover:bg-[#91344e] focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto">
            無料で相談する <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </RevealSection>
  );
}
