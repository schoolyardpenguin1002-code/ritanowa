import { ChevronDown } from "lucide-react";
import Link from "next/link";

import { RevealSection } from "@/components/motion/RevealSection";
import { buttonVariants } from "@/lib/button-variants";
import { faqCornerItems } from "@/lib/faq-corner-data";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function FaqCornerContent() {
  return (
    <>
      <section className="border-b border-border/60 bg-[#f5f1e7] dark:bg-card">
        <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
          <p className="text-sm font-semibold tracking-wide text-[var(--ritanowa-gold)] sm:text-base">
            FAQ
          </p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
            よくある質問
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            料金・対象・利用の流れなど、ご家族からよくいただく質問をまとめました。くわしいご状況は、お気軽にご相談ください。
          </p>
        </div>
      </section>

      <RevealSection className="border-b border-border/50 bg-[color-mix(in_srgb,var(--ritanowa-sand)_28%,var(--background))] py-8 md:py-10">
        <nav
          aria-label="質問一覧"
          className="mx-auto grid max-w-4xl gap-2 px-4 sm:grid-cols-2 md:px-8"
        >
          {faqCornerItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-xl border border-border/80 bg-card px-4 py-3 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-[var(--ritanowa-gold)]/60 hover:bg-[color-mix(in_srgb,var(--ritanowa-gold)_10%,var(--card))] sm:px-4 sm:text-base"
            >
              <span className="mr-1.5 text-[var(--ritanowa-terracotta)]">Q{index + 1}</span>
              {item.q}
            </a>
          ))}
        </nav>
      </RevealSection>

      <RevealSection className="mx-auto max-w-4xl space-y-4 px-4 py-10 md:px-8 md:py-14">
        {faqCornerItems.map((item) => (
          <article key={item.id} id={item.id} className="scroll-mt-28 rounded-3xl border border-border/70 bg-card p-5 sm:p-7">
            <details open className="group">
              <summary className="flex cursor-pointer list-none items-start gap-3 text-lg font-bold [&::-webkit-details-marker]:hidden">
                <span className="shrink-0 text-[#58755d]">Q.</span><span className="flex-1">{item.q}</span><ChevronDown aria-hidden className="size-5 shrink-0 group-open:rotate-180" />
              </summary>
              <div className="mt-4 flex gap-3 rounded-2xl bg-[#edf2e9] p-4 dark:bg-muted">
                <span className="shrink-0 font-bold text-[#58755d]">A.</span><p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{item.a}</p>
              </div>
            </details>
          </article>
        ))}
      </RevealSection>

      <RevealSection className="border-t border-border/60 bg-[color-mix(in_srgb,var(--ritanowa-terracotta)_8%,var(--background))] py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
          <p className="text-lg font-semibold text-foreground md:text-xl">
            ご不明点は、お電話またはお問い合わせフォームで承ります
          </p>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            受付時間の目安：{siteConfig.officeHoursLine}
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "default" }),
                "inline-flex min-h-[3.25rem] justify-center rounded-3xl px-8 py-6 text-lg"
              )}
            >
              相談してみる（無料）
            </Link>
            <Link
              href="/flow"
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "inline-flex min-h-[3.25rem] justify-center rounded-3xl px-8 py-6 text-lg"
              )}
            >
              ご利用の流れ
            </Link>
            <a
              href={siteConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[3.25rem] items-center justify-center text-lg font-semibold text-[var(--ritanowa-blue)] underline-offset-4 hover:underline"
            >
              公式LINEで相談する
            </a>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
