import Image from "next/image";
import Link from "next/link";

import { RevealSection } from "@/components/motion/RevealSection";
import { RepresentativeNurseCard } from "@/components/staff/RepresentativeNurseCard";
import { SectionTitle } from "@/components/SectionTitle";
import { buttonVariants } from "@/lib/button-variants";
import { representativeNurse } from "@/lib/staff-data";
import { cn } from "@/lib/utils";

export function RepresentativeNurseIntro() {
  return (
    <RevealSection
      id="representative-nurse"
      className="border-t border-border/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="relative">
          <Image src="/ritanowa-donut.svg" alt="" width={850} height={950} unoptimized className="pointer-events-none absolute -right-4 -top-12 hidden h-auto w-[calc((100%_-_48rem)/2)] max-w-48 xl:block 2xl:-right-16 2xl:w-48" />
        <SectionTitle
          eyebrow="Staff"
          title="管理者／代表看護師"
          lead="訪問看護の現場をまとめる代表看護師をご紹介します。"
        />
          <Image src="/ritanowa-donut.svg" alt="" width={850} height={950} unoptimized className="pointer-events-none ml-auto mt-3 h-auto w-28 xl:hidden" />
        </div>
        <div className="mt-10 md:mt-14">
          <RepresentativeNurseCard nurse={representativeNurse} showStaffLink />
        </div>
        <div className="mt-8 flex justify-center">
          <Link
            href="/staff"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "text-base text-muted-foreground underline-offset-4 hover:underline"
            )}
          >
            スタッフ紹介ページへ
          </Link>
        </div>
      </div>
    </RevealSection>
  );
}
