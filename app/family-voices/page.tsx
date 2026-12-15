import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";

export const metadata: Metadata = {
  alternates: { canonical: "/family-voices" },
  robots: { index: false, follow: true },
  title: "利用者様・ご家族の声",
  description:
    "りたのわをご利用いただいている皆さまの声。掲載の同意をいただいたお声から、順次ご紹介していきます。",
};

/**
 * 声は捏造しない。掲載の同意をいただいた実際のお声が集まるまで、
 * カテゴリごとのプレースホルダー（Coming Soon）を置いておく（2026-12-15 狩野さん指示）。
 */
const placeholders = [
  {
    category: "お子さまの声",
    image: "/ritanowa-yellow-drawing.svg",
    note: "訪問のなかで生まれた言葉や作品を、ご本人とご家族の了承をいただいて紹介していきます。",
  },
  {
    category: "ご家族の声",
    image: "/ritanowa-smile-flower.svg",
    note: "お母さん・お父さんからいただいたメッセージを、同意をいただいたうえで掲載します。",
  },
  {
    category: "連携先・支援者の方の声",
    image: "/ritanowa-donut.svg",
    note: "主治医・学校・相談支援事業所など、一緒に支えてくださる方々の声も集めていきます。",
  },
] as const;

export default function FamilyVoicesPage() {
  return (
    <SiteLayout>
      <SubpageHeader
        title="利用者様・ご家族の声"
        description="掲載の同意をいただいたお声から、順次ご紹介していきます。"
      />
      <section className="mx-auto max-w-5xl px-4 py-10 md:px-8 md:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {placeholders.map((item) => (
            <div
              key={item.category}
              className="flex flex-col items-center rounded-3xl border border-border/80 bg-card p-7 text-center shadow-sm"
            >
              <div className="flex size-28 items-center justify-center rounded-full bg-[#f5eee5] dark:bg-secondary">
                <Image
                  src={item.image}
                  alt=""
                  width={88}
                  height={88}
                  className="size-22 object-contain"
                />
              </div>
              <h2 className="mt-5 text-lg font-bold">{item.category}</h2>
              <p className="mt-2 rounded-full bg-[#e3eadb] px-4 py-1 text-xs font-semibold tracking-widest text-[#52694f]">
                COMING SOON
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {item.note}
              </p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-2xl rounded-3xl bg-[#f5eee5] p-6 text-center dark:bg-card sm:p-8">
          <p className="leading-relaxed text-muted-foreground">
            声の掲載は、ご本人・ご家族の同意をいただいたものだけに限っています。少しずつ、このページが賑やかになっていく予定です。
          </p>
        </div>

        <p className="mt-8 text-center">
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center rounded-full bg-[#e3eadb] px-6 font-semibold text-[#52694f]"
          >
            お問い合わせ
          </Link>
        </p>
      </section>
    </SiteLayout>
  );
}
