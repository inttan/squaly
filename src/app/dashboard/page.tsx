import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { DashboardClient } from "@/components/dashboard/dashboard-client";

export const metadata = {
  title: "Panel skor",
};

export default function DashboardPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="app-shell py-8 sm:py-10 lg:py-12">
          <DashboardClient />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
