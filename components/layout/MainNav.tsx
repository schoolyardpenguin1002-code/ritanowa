"use client";

import { ChevronDown, Mail } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/lib/button-variants";
import {
  contactNavLink,
  headerNavGroups,
  recruitNavLink,
} from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

function DesktopDropdown({
  groupId,
  label,
  items,
}: {
  groupId: string;
  label: string;
  items: readonly { href: string; label: string }[];
}) {
  return (
    <div className="group/nav relative">
      <button
        type="button"
        className="inline-flex items-center gap-0.5 rounded-full px-2 py-1.5 text-base font-medium text-foreground/90 transition-colors hover:bg-secondary hover:text-foreground xl:px-2.5 xl:text-lg"
        aria-expanded={false}
        aria-haspopup="menu"
        aria-controls={`nav-menu-${groupId}`}
        id={`nav-trigger-${groupId}`}
      >
        {label}
        <ChevronDown
          className="size-4 shrink-0 opacity-70 transition-transform duration-200 group-hover/nav:rotate-180"
          aria-hidden
        />
      </button>
      <div
        id={`nav-menu-${groupId}`}
        role="menu"
        aria-labelledby={`nav-trigger-${groupId}`}
        className="pointer-events-none invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-[opacity,visibility] duration-150 group-hover/nav:pointer-events-auto group-hover/nav:visible group-hover/nav:opacity-100 group-focus-within/nav:pointer-events-auto group-focus-within/nav:visible group-focus-within/nav:opacity-100"
      >
        <ul className="min-w-[220px] rounded-2xl border border-[#e6e0d5] bg-card p-2 shadow-sm">
          {items.map((item) => (
            <li key={item.href} role="none">
              <Link
                role="menuitem"
                href={item.href}
                className="block whitespace-nowrap rounded-xl px-3 py-2 text-sm text-foreground/95 transition-colors hover:bg-secondary xl:text-base"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function MainNav({
  variant,
  onNavigate,
}: {
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  if (variant === "desktop") {
    return (
      <nav
        className="hidden w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 xl:flex"
        aria-label="メインナビゲーション"
      >
        {headerNavGroups.map((g) => (
          <DesktopDropdown
            key={g.id}
            groupId={g.id}
            label={g.label}
            items={g.items}
          />
        ))}
        <Link
          href={contactNavLink.href}
          className={cn(
            buttonVariants({ variant: "default" }),
            "ml-1.5 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#e3eadb] px-5 py-2.5 text-base font-semibold text-[#52694f] shadow-none hover:bg-[#d5e2ce]"
          )}
        >
          <Mail className="size-4 shrink-0 xl:size-5" aria-hidden />
          {contactNavLink.label}
        </Link>
        <Link
          href={recruitNavLink.href}
          className={cn(
            "ml-2 shrink-0 rounded-full border border-[#ded5c5] px-4 py-2.5 text-base font-medium text-foreground hover:bg-secondary"
          )}
        >
          <span className="relative z-10">{recruitNavLink.label}</span>
        </Link>
      </nav>
    );
  }

  return (
    <nav
      className="flex flex-col gap-3 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] xl:hidden"
      aria-label="メインナビゲーション"
    >
      <Link
        href={contactNavLink.href}
        onClick={onNavigate}
        className="rounded-2xl border border-[#d5e2ce] bg-[#e3eadb] px-5 py-4 text-left text-[#52694f] hover:bg-[#d5e2ce]"
      >
        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#52694f]">
          <Mail className="size-4" aria-hidden />
          Contact
        </span>
        <span className="mt-1 block text-xl font-bold">{contactNavLink.label}</span>
        <span className="mt-2 block text-base leading-snug text-[#52694f]">
          LINE・フォームから、お気軽にご相談ください
        </span>
      </Link>

      <Accordion multiple className="rounded-2xl border border-border/60 bg-card/50">
        {headerNavGroups.map((g) => (
          <AccordionItem key={g.id} value={g.id} className="border-border/60 px-2">
            <AccordionTrigger className="py-4 text-lg font-semibold hover:no-underline">
              {g.label}
            </AccordionTrigger>
            <AccordionContent className="pb-3">
              <ul className="flex flex-col gap-1">
                {g.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-2xl px-3 py-2.5 text-lg text-foreground/95 hover:bg-secondary"
                      onClick={onNavigate}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <Link
        href={recruitNavLink.href}
        className="rounded-2xl border border-[#ded5c5] bg-card px-5 py-4 text-left hover:bg-secondary"
        onClick={onNavigate}
      >
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--ritanowa-gold)]">
          Recruit LP
        </span>
        <span className="mt-1 block text-xl font-bold text-foreground">
          {recruitNavLink.label}
        </span>
        <span className="mt-2 block text-base leading-snug text-muted-foreground">
          ビジョン・職場環境・働き方を掲載しています（求職者向け）
        </span>
      </Link>

      <Link
        href={pathname === "/" ? "#contact" : "/#contact"}
        className="rounded-3xl px-4 py-3 text-lg font-medium hover:bg-secondary"
        onClick={onNavigate}
      >
        地図・会社情報（フッター）
      </Link>
      <a
        href={siteConfig.lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-3xl px-4 py-3 text-lg font-semibold text-[var(--ritanowa-blue)]"
        onClick={onNavigate}
      >
        公式LINEで相談する
      </a>
      <div className="rounded-3xl px-4 py-2 text-sm text-muted-foreground">
        <Link
          href={`tel:${siteConfig.phoneLandline}`}
          className="font-medium text-[var(--ritanowa-terracotta)] underline"
          onClick={onNavigate}
        >
          固定 {siteConfig.phoneLandlineDisplay}
        </Link>
        <span className="mt-1 block">※出られない可能性があります</span>
      </div>
    </nav>
  );
}
