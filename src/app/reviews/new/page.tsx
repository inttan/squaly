import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { NewReviewForm } from "@/components/reviews/new-review-form";

export const metadata = {
  title: "Asesmen baru",
};

export default function NewReviewPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="app-shell max-w-4xl py-8 sm:py-10 lg:py-12">
          <div className="mb-8">
            <p className="mb-1 text-[11px] font-bold tracking-[0.12em] text-brand uppercase">
              Meja kerja
            </p>
            <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
              Asesmen baru
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manual atau AI · model ISO/IEC 9126
            </p>
          </div>
          <NewReviewForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
