import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

import { siteConfig } from "@/lib/site-config";

const LINE_GREEN = "#06C755";

const lineReady =
  siteConfig.lineUrl.trim().length > 0 && /^https?:\/\//i.test(siteConfig.lineUrl);

export function ContactLinePrimary() {
  return (
    <div className="space-y-6">
      <div id="line-consult" className="scroll-mt-4 md:scroll-mt-44 rounded-3xl border border-[#cbd6c3] bg-[#e8efe4] p-5 dark:bg-card sm:p-8">
        <p className="text-sm font-semibold tracking-wide text-[#52694f] dark:text-foreground">
          LINEでのご相談
        </p>
        <p className="mt-3 text-pretty text-lg leading-relaxed text-foreground sm:text-xl">
          <strong className="font-bold">LINEからのお問い合わせが便利です。</strong>
          相談だけでも大歓迎です。お子さまやご家族のお困りごとをお聞かせください。
        </p>

        {lineReady ? (
          <Link
            href={siteConfig.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 flex min-h-[4.25rem] w-full items-center justify-center gap-3 rounded-full px-4 py-4 text-lg font-bold text-white shadow-none transition-[filter,transform] hover:brightness-105 active:scale-[0.99] sm:text-xl"
            style={{ backgroundColor: LINE_GREEN }}
          >
            <span
              className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-sm font-bold"
              aria-hidden
            >
              LINE
            </span>
            公式LINEで相談する
            <ArrowRight
              className="size-5 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        ) : (
          <p className="mt-6 rounded-2xl border border-dashed border-border/80 bg-background/80 px-4 py-3 text-center text-muted-foreground">
            公式LINEの準備中です。お電話または下記フォームをご利用ください。
          </p>
        )}
      </div>

      <div id="phone-consult" className="scroll-mt-4 md:scroll-mt-44 rounded-3xl border border-border/60 bg-card p-5 sm:p-8">
        <p className="flex items-center gap-2 text-base font-semibold text-foreground sm:text-lg">
          <Phone className="size-5 shrink-0 text-[var(--ritanowa-terracotta)]" aria-hidden />
          お急ぎの方はお電話ください
        </p>
        <ul className="mt-4 space-y-2">
          <li>
            <a href={`tel:${siteConfig.phone}`} className="flex min-h-[64px] w-full flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#e6eff5] px-4 py-3 text-[#315b76] hover:bg-[#d8e9f2]">
              <span className="min-w-0"><span className="block text-sm font-medium">携帯電話（優先）</span><span className="block text-xl font-bold">{siteConfig.phoneDisplay}</span></span>
              <Phone className="size-5 shrink-0" aria-hidden />
            </a>
          </li>
          <li>
            <a
              href={`tel:${siteConfig.phoneLandline}`}
              className="-mx-2 block min-h-[52px] rounded-2xl px-2 py-3 font-semibold text-[var(--ritanowa-terracotta)] transition-colors hover:bg-secondary/80 hover:underline"
            >
              <span className="block text-sm font-normal text-muted-foreground">固定</span>
              <span className="text-lg sm:text-xl">{siteConfig.phoneLandlineDisplay}</span>
            </a>
            <p className="mt-1 px-2 text-sm text-muted-foreground">
              ※固定電話は出られない可能性があります
            </p>
          </li>
        </ul>
        <p className="mt-4 text-sm text-muted-foreground sm:text-base">
          受付時間の目安：{siteConfig.officeHoursLine}
        </p>
      </div>
    </div>
  );
}
