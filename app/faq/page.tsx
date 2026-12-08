import type { Metadata } from "next";

import { FaqCornerContent } from "@/components/faq/FaqCornerContent";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { alternates: { canonical: "/faq" },
  title: "よくある質問",
  description: `${siteConfig.nameShort}のよくある質問。料金・対象・利用の流れ・訪問内容など、ご家族からよくいただく質問にお答えします。`,
};

export default function FaqPage() {
  return (
    <SiteLayout>
      <SubpageHeader
        title="よくある質問"
        description="小児精神科訪問看護について、ご家族からよくいただく質問をわかりやすくまとめました。"
      />
      <FaqCornerContent />
    </SiteLayout>
  );
}
