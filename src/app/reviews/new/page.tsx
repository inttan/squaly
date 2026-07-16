import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { NewReviewForm } from "@/components/reviews/new-review-form";

export const metadata = {
  title: "Review baru",
};

export default function NewReviewPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="mb-8">
            <h1 className="font-heading text-2xl font-semibold tracking-tight">
              Review baru
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manual atau AI · ISO 9126
            </p>
          </div>
          <NewReviewForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
