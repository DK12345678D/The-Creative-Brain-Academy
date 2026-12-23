import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ResultsClient } from "@/components/ResultsClient";

export const metadata: Metadata = {
  title: "Board Results",
};

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academic Track Record"
        title="Our Remarkable Results"
        description="Explore verified board result sheets and analysis across Classes 5th, 8th, 10th, and 12th from 2012-13 to 2023-24."
        breadcrumbs={[{ label: "Result" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-3xl bg-white border border-sand p-12 text-center text-muted">
                Loading board results...
              </div>
            }
          >
            <ResultsClient />
          </Suspense>
        </div>
      </section>
    </>
  );
}
