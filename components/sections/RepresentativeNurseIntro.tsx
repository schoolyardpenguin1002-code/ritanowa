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
        <SectionTitle
          eyebrow="Staff"
          title="管理者／代表看護師"
          lead="訪問看護の現場をまとめる代表看護師をご紹介します。"
        />
          <Image src="/ritanowa-manager-face.svg" alt="" width={320} height={190} unoptimized className="pointer-events-none absolute right-0 top-1/2 hidden h-auto w-[15%] -translate-y-1/2 lg:block xl:w-[18%]" />
        </div>
        <div className="relative mt-6 md:mt-8">
          <RepresentativeNurseCard nurse={representativeNurse} showStaffLink />
          <Image src="/ritanowa-manager-face.svg" alt="" width={320} height={190} unoptimized className="pointer-events-none ml-auto mt-2 h-auto w-24 sm:w-28 lg:hidden" />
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
