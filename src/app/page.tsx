import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { LandingPage } from "@/components/landing/landing-page";

export default function HomePage() {
  return (
    <>
      <SiteHeader variant="landing" />
      <LandingPage />
      <SiteFooter />
    </>
  );
}
