"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { buttonVariants } from "@/lib/button-variants";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * 採用ページ専用のスリムなヘッダー。
 * 求職者にはサイト全体のナビ（ご利用案内など）がノイズになるため、
 * ロゴ・応募導線・採用内メニューだけを置いています（2026-12-15 狩野さん指示）。
 */
const RECRUIT_MENU = [
  { href: "/recruit#wanted", label: "求める人物像" },
  { href: "/recruit#openings", label: "募集要項" },
  { href: "/recruit#benefits", label: "働く魅力" },
  { href: "/recruit#day", label: "職員の1日" },
  { href: "/recruit#team", label: "スタッフ" },
  { href: "/recruit#apply", label: "応募・見学" },
] as const;

export function SlimRecruitHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-[#fdfbf6]/95 backdrop-blur-md dark:bg-background">
      <div className="flex w-full items-center justify-between gap-2 px-3 py-2.5 sm:px-4 sm:py-3 md:px-8">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2 rounded-2xl py-1 pr-1.5 text-left transition-colors hover:bg-secondary/50 sm:gap-3"
          aria-label={`${siteConfig.headerBrandTitle} トップへ`}
        >
          <Image
            src="/apple-icon.png"
            alt=""
            width={180}
            height={180}
            className="size-10 shrink-0 rounded-xl object-cover shadow-sm sm:size-11"
            sizes="(max-width: 640px) 40px, 44px"
            priority
          />
          <span className="min-w-0 flex-1 break-words text-pretty text-[0.7rem] font-bold leading-snug tracking-tight text-foreground min-[360px]:text-xs sm:text-sm md:text-base">
            {siteConfig.headerBrandTitle}
            <span className="mt-0.5 block text-[0.65rem] font-semibold text-muted-foreground sm:text-xs">
              採用情報
            </span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Link
            href="/contact?topic=recruit"
            className={cn(
              buttonVariants({ variant: "default" }),
              "rounded-full px-3 py-2 text-xs sm:px-6 sm:text-base"
            )}
          >
            見学・面談を申し込む
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon-lg" }),
              "rounded-full md:hidden"
            )}
            aria-expanded={open}
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* PC：画面左端にカーソルを寄せると、ふわっと出る目次 */}
      <div className="group fixed left-0 top-0 z-30 hidden h-dvh w-5 md:block">
        <div
          aria-hidden
          className="absolute left-0 top-1/2 h-24 w-1.5 -translate-y-1/2 rounded-r-full bg-[var(--ritanowa-gold)]/35 transition-opacity duration-300 group-hover:opacity-0"
        />
        <nav
          aria-label="採用ページ内メニュー（サイド）"
          className="pointer-events-none absolute left-0 top-1/2 w-56 -translate-x-4 -translate-y-1/2 rounded-r-3xl border border-l-0 border-border/60 bg-[#fdfbf6]/90 py-4 pl-5 pr-4 opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100 dark:bg-background/90"
        >
          <ul className="space-y-1">
            {RECRUIT_MENU.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block rounded-xl px-3 py-2 text-sm font-semibold text-foreground/80 hover:bg-secondary/60 hover:text-foreground"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-border/50 pt-2">
              <Link
                href="/contact?topic=recruit"
                className="block rounded-xl px-3 py-2 text-sm font-bold text-[var(--ritanowa-terracotta)] hover:bg-secondary/60"
              >
                見学・面談を申し込む
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div
        className={cn(
          "max-h-[min(75vh,calc(100dvh-5rem))] overflow-y-auto overscroll-contain border-t border-border/50 bg-background md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav aria-label="採用ページ内メニュー" className="px-4 py-3">
          <ul>
            {RECRUIT_MENU.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base font-semibold text-foreground hover:bg-secondary/60"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-border/50 pt-2">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary/60"
              >
                ご利用者様・ご家族様向けトップページへ
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
