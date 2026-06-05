import { DashboardShell } from "@/components/layout/DashboardShell";
import { WelcomeHeader } from "@/components/dashboard/WelcomeHeader";
import { LatestCard } from "@/components/dashboard/LatestCard";
import { ProductDemoCard } from "@/components/dashboard/ProductDemoCard";
import { GridsSection } from "@/components/dashboard/GridsSection";
import { FadeIn } from "@/components/ui/FadeIn";

export default function DashboardPage() {
  return (
    <DashboardShell>
      <div className="space-y-8">
        <FadeIn>
          <WelcomeHeader />
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <LatestCard />
            <ProductDemoCard />
          </div>
        </FadeIn>

        <FadeIn delay={0.16}>
          <GridsSection />
        </FadeIn>
      </div>
    </DashboardShell>
  );
}
