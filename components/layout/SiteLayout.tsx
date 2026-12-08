import { FloatingConsultDock } from "@/components/FloatingConsultDock";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex min-h-[50vh] w-full min-w-0 max-w-[100vw] flex-1 flex-col overflow-x-clip pb-8 sm:pb-12">
        {children}
      </main>
      <Footer />
      <FloatingConsultDock />
    </>
  );
}
