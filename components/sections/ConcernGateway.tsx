import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Backpack, Blocks, Clock, HeartHandshake, Stethoscope, MessageCircle } from "lucide-react";

import { RevealSection } from "@/components/motion/RevealSection";
import { concernGatewayCards } from "@/lib/concern-gateway-cards";

const concernIllustrations = [
  { icon: Backpack, paper: "bg-[#ffe4a3] text-[#8a5f18]", rotation: "-rotate-6" },
  { icon: Blocks, paper: "bg-[#f9d2d9] text-[#9d485c]", rotation: "rotate-3" },
  { icon: Clock, paper: "bg-[#d7ecc8] text-[#547a43]", rotation: "-rotate-3" },
  { icon: HeartHandshake, paper: "bg-[#fce0cb] text-[#a26142]", rotation: "rotate-6" },
  { icon: Stethoscope, paper: "bg-[#d3eaf8] text-[#346a86]", rotation: "-rotate-3" },
  { icon: MessageCircle, paper: "bg-[#e8daf6] text-[#70548f]", rotation: "rotate-3" },
] as const;

export function ConcernGateway() {
  return (
    <RevealSection
      id="concern-gateway"
      className="border-t border-border/50 bg-[color-mix(in_srgb,var(--background)_92%,var(--ritanowa-sand))] py-12 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-5 md:px-8">
        <div className="relative">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <p className="text-sm font-semibold tracking-wide text-[var(--ritanowa-gold-text)] sm:text-base md:text-lg">For children &amp; families</p>
            <div className="relative mt-3 inline-block sm:mt-4">
              <Image src="/ritanowa-faces-upright.svg" alt="" width={1080} height={670} unoptimized className="pointer-events-none absolute right-full top-[calc(50%_-_52px)] mr-4 hidden h-auto w-40 -translate-y-1/2 rotate-[-5deg] xl:block" />
              <h2 className="text-balance text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl md:text-4xl">こんなことで困っていませんか</h2>
            </div>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg md:text-xl">不登校や発達の特性、こころの不調など、お子さまのこと、ご家族のこと。一人で抱え込まず、まずはお気軽にご相談ください。</p>
            <Image src="/ritanowa-faces-upright.svg" alt="" width={1080} height={670} unoptimized className="pointer-events-none mt-2 h-auto w-24 xl:hidden" />
          </div>
        </div>

        <ul className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {concernGatewayCards.map((c, index) => {
            const illustration = concernIllustrations[index % concernIllustrations.length];
            const Icon = illustration.icon;
            return (
            <li key={c.href} className="min-w-0">
              <Link
                href={c.href}
                className="group flex h-full min-h-[100px] flex-col justify-between rounded-3xl border border-border/80 bg-card p-4 transition-colors hover:border-[var(--ritanowa-gold)]/50 sm:min-h-[120px] sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <span aria-hidden="true" className={`flex size-16 shrink-0 items-center justify-center rounded-[44%_56%_47%_53%] border-2 border-white/90 shadow-sm sm:size-[70px] ${illustration.paper} ${illustration.rotation}`}>
                    <Icon className="size-9" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1 text-base font-bold leading-snug text-foreground sm:text-lg">
                    {c.title}
                  </span>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[var(--ritanowa-gold-text)] sm:mt-4 sm:text-base">
                  コラムへ
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </li>
            );
          })}
        </ul>

        <div className="mt-8 flex w-full min-w-0 flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link
            href="/for-whom"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-[var(--ritanowa-gold)] bg-transparent px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-[color-mix(in_srgb,var(--ritanowa-gold)_12%,transparent)] sm:px-8 sm:py-4 sm:text-lg"
          >
            お子さま・ご家族へ
          </Link>
          <Link
            href="/guide"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-border/80 bg-card px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary sm:px-8 sm:py-4 sm:text-lg"
          >
            ご相談のヒント（一覧）
          </Link>
          <Link
            href="/faq"
            className="text-lg font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            よくある質問へ
          </Link>
        </div>
      </div>
    </RevealSection>
  );
}
