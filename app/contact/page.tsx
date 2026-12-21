import type { Metadata } from "next";
import { Mail, MessageCircle, Phone, ArrowDown } from "lucide-react";

import { ContactGoogleForm } from "@/components/contact/ContactGoogleForm";
import { ContactLinePrimary } from "@/components/contact/ContactLinePrimary";
import { EmailCopyButton } from "@/components/EmailCopyButton";
import { RevealSection } from "@/components/motion/RevealSection";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SocialLinks } from "@/components/SocialLinks";
import { SubpageHeader } from "@/components/SubpageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { alternates: { canonical: "/contact" },
  title: "お問い合わせ",
  description: `${siteConfig.name}へのご相談・お問い合わせ。LINEが便利です。フォーム・お電話も承ります。`,
};

export default function ContactPage() {
  return (
    <SiteLayout>
      <SubpageHeader
        title="お問い合わせ"
        description="ご利用を迷っている段階でも大丈夫です。お気軽にご相談ください。"
      />
      <RevealSection className="mx-auto max-w-4xl px-4 py-10 md:px-8 md:py-14">
        <nav aria-label="お問い合わせ方法を選ぶ" className="mb-7 grid w-full min-w-0 gap-3 sm:grid-cols-3">
          <a href="#line-consult" className="flex min-h-[60px] items-center gap-3 rounded-2xl bg-[#e4efe1] px-4 py-3 text-[#315f43] hover:bg-[#d6e8d1] sm:flex-col sm:justify-center sm:text-center">
            <MessageCircle className="size-6 shrink-0" aria-hidden /><span className="min-w-0 flex-1 font-bold sm:flex-none">LINEで相談</span><ArrowDown className="size-4 shrink-0" aria-hidden />
          </a>
          <a href="#inquiry-form" className="flex min-h-[60px] items-center gap-3 rounded-2xl bg-[#fbece6] px-4 py-3 text-[#91434d] hover:bg-[#f8dfd7] sm:flex-col sm:justify-center sm:text-center">
            <Mail className="size-6 shrink-0" aria-hidden /><span className="min-w-0 flex-1 font-bold sm:flex-none">フォームで相談</span><ArrowDown className="size-4 shrink-0" aria-hidden />
          </a>
          <a href="#phone-consult" className="flex min-h-[60px] items-center gap-3 rounded-2xl bg-[#e6eff5] px-4 py-3 text-[#40647b] hover:bg-[#dae8f1] sm:flex-col sm:justify-center sm:text-center">
            <Phone className="size-6 shrink-0" aria-hidden /><span className="min-w-0 flex-1 font-bold sm:flex-none">電話で相談</span><ArrowDown className="size-4 shrink-0" aria-hidden />
          </a>
        </nav>
        <ContactLinePrimary />

        <ContactGoogleForm />

        <div className="mt-6 rounded-3xl border border-border/60 bg-card p-5 sm:p-8">
          <p className="flex items-center gap-2 font-semibold text-foreground"><Mail aria-hidden className="size-5 text-[#58755d]" />メール</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={`mailto:${siteConfig.email}`}
              className="min-h-[48px] break-all text-lg font-medium text-[var(--ritanowa-terracotta)] underline-offset-4 hover:underline"
            >
              {siteConfig.email}
            </a>
            <EmailCopyButton email={siteConfig.email} />
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-border/60 bg-card p-6">
          <SocialLinks showCaption instanceId="contact" />
        </div>
      </RevealSection>
    </SiteLayout>
  );
}
