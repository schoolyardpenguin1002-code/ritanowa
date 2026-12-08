import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, HeartHandshake, MessageCircle, Phone, Stethoscope, Users } from "lucide-react";

import { RevealSection } from "@/components/motion/RevealSection";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";
import { siteConfig } from "@/lib/site-config";

const { regionalPartners, regionalPartnersHonorific } = siteConfig;

const stepColors = ["bg-[#f4e6d8]", "bg-[#e5eddf]", "bg-[#e5edf2]", "bg-[#f3e4e1]"];

const steps = [
  {
    title: "ご相談・お問い合わせ",
    body: `お問い合わせフォームやLINEなどより、ご状況やご不安をお聞かせください。訪問看護が適切かどうかは、かかりつけ医や${regionalPartnersHonorific}と相談のうえ決まります。`,
    icon: Phone,
  },
  {
    title: "ケアプランと契約",
    body: "居宅サービス計画（ケアプラン）に訪問看護が位置づけられれば、サービスが始まります。必要な手続きは地域の窓口や担当機関がご案内します。",
    icon: Users,
  },
  {
    title: "訪問看護の開始",
    body: "計画に基づき、看護師がご自宅を訪問します。病状の観察・服薬支援、生活や対人の相談など、内容はお一人おひとり異なります。",
    icon: Stethoscope,
  },
  {
    title: `主治医・${regionalPartners}との連携`,
    body: `利用者様を中心に、医療・${regionalPartners}・ご家族が情報を共有し、安心して療養が続くよう連携します。`,
    icon: MessageCircle,
  },
] as const;

export const metadata: Metadata = { alternates: { canonical: "/flow" },
  title: "ご利用の流れ",
  description: `訪問看護の利用までの流れの概要です。${siteConfig.nameShort}`,
};

export default function FlowPage() {
  return (
    <SiteLayout>
      <SubpageHeader
        title="ご利用の流れ"
        description={`実際の手続きは、かかりつけ医・${regionalPartnersHonorific}の説明を優先してください。ここでは一般的な流れを示します。`}
      />
      <RevealSection className="mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
        <ol className="space-y-3">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            return (
            <li
              key={step.title}
              className="min-w-0"
            >
              <div className={`flex items-start gap-3 rounded-3xl border border-border/60 p-5 sm:gap-5 sm:p-7 dark:bg-card ${stepColors[index]}`}>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-card text-[#82765e] sm:size-16"><StepIcon className="size-7" strokeWidth={1.75} aria-hidden /></span>
              <div className="min-w-0 flex-1 pt-1 md:pt-0">
                <div className="mb-3 space-y-1">
                  <p className="text-sm font-semibold tracking-wider text-muted-foreground">STEP {String(index + 1).padStart(2, "0")}</p>
                  <h2 className="text-xl font-bold md:text-2xl">{step.title}</h2>
                </div>
                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {step.body}
                </p>
              </div>
              </div>
              {index < steps.length - 1 ? <div className="flex justify-center pt-3"><ArrowDown aria-hidden className="size-6 text-muted-foreground" /></div> : null}
            </li>
            );
          })}
        </ol>
        <section className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-border/60 bg-card p-6 text-center sm:p-8">
          <HeartHandshake aria-hidden className="size-10 text-[#789781]" strokeWidth={1.5} />
          <h2 className="text-xl font-bold">お問い合わせ</h2>
          <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
            <a href={siteConfig.lineUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#dce8d5] px-6 py-3 font-semibold text-[#354c38] hover:opacity-80">LINEで相談する</a>
            <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full border border-border px-6 py-3 font-semibold hover:bg-muted">お問い合わせフォーム</Link>
          </div>
        </section>
      </RevealSection>
    </SiteLayout>
  );
}
