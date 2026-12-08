import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, ArrowRight } from "lucide-react";

import { RevealSection } from "@/components/motion/RevealSection";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";
import { getAllNews } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { alternates: { canonical: "/news" },
  title: "お知らせ",
  description: `${siteConfig.name}からのお知らせ・更新情報です。`,
};

export default function NewsPage() {
  const items = getAllNews();

  return (
    <SiteLayout>
      <SubpageHeader
        title="お知らせ"
        description="最新のお知らせを掲載しています。"
      />
      <RevealSection className="mx-auto max-w-4xl px-4 py-10 md:px-8 md:py-16">
        <ul className="flex flex-col gap-4 sm:gap-6">
          {items.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/news/${item.slug}`}
                className="group block rounded-3xl border border-[#d4decd] bg-card p-5 transition-colors hover:bg-[#e8efe4]/40 sm:p-7"
              >
                <time
                  dateTime={item.frontmatter.date}
                  className="inline-flex items-center gap-2 rounded-full bg-[#e8efe4] px-3 py-1 text-sm font-medium text-[#52694f]"
                >
                  <CalendarDays aria-hidden className="size-4" />{item.frontmatter.date}
                </time>
                <h2 className="mt-3 break-words text-lg font-semibold leading-snug sm:text-xl">
                  {item.frontmatter.title}
                </h2>
                <p className="mt-2 break-words text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {item.frontmatter.excerpt}
                </p>
                <ArrowRight aria-hidden className="ml-auto mt-3 size-5 text-[#58755d] transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </RevealSection>
    </SiteLayout>
  );
}
