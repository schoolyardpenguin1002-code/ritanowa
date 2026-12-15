import { FloatingConsultDock } from "@/components/FloatingConsultDock";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SlimRecruitHeader } from "@/components/layout/SlimRecruitHeader";

export function SiteLayout({
  children,
  header = "default",
}: {
  children: React.ReactNode;
  /** "slim" は採用ページ用：サイト全体ナビを出さず、ロゴと応募導線だけにする */
  header?: "default" | "slim";
}) {
  return (
    <>
      {header === "slim" ? <SlimRecruitHeader /> : <Header />}
      <main className="flex min-h-[50vh] w-full min-w-0 max-w-[100vw] flex-1 flex-col overflow-x-clip pb-8 sm:pb-12">
        {children}
      </main>
      <Footer />
      <FloatingConsultDock />
    </>
  );
}
