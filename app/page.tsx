import { SiteLayout } from "@/components/layout/SiteLayout";
import { ConcernGateway } from "@/components/sections/ConcernGateway";
import { DirectorMessage } from "@/components/sections/DirectorMessage";
import { Hero } from "@/components/sections/Hero";
import { RepresentativeNurseIntro } from "@/components/sections/RepresentativeNurseIntro";
import { Recruit } from "@/components/sections/Recruit";
import { Services } from "@/components/sections/Services";
import { SpecialtyPillars } from "@/components/sections/SpecialtyPillars";

function SoftWave() {
  return <div aria-hidden="true" className="pointer-events-none mx-auto h-5 w-full max-w-6xl px-4 text-[#d7c9a6] sm:h-7"><svg viewBox="0 0 1200 28" preserveAspectRatio="none" className="size-full"><path d="M0 14 Q75 2 150 14 T300 14 T450 14 T600 14 T750 14 T900 14 T1050 14 T1200 14" fill="none" stroke="currentColor" strokeWidth="2" opacity=".65"/></svg></div>;
}

export default function Home() {
  return (
    <SiteLayout>
      <Hero />
      <SpecialtyPillars />
      <SoftWave />
      <ConcernGateway />
      <Services />
      <SoftWave />
      <DirectorMessage />
      <RepresentativeNurseIntro />
      <Recruit />
    </SiteLayout>
  );
}
