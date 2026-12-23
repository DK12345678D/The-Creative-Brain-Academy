import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ABOUT_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "Our History",
};

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Est. 2007"
        title="Our History & Philosophy"
        description={ABOUT_CONTENT.history.title}
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Our History" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 rounded-3xl bg-navy text-white p-8">
              <p className="font-serif text-6xl font-semibold text-gold-light leading-none">
                2007
              </p>
              <p className="text-sm uppercase tracking-[0.18em] text-white/70 font-semibold mt-3">
                Founded in Rajsamand
              </p>
              <p className="text-sm text-white/80 mt-5 leading-relaxed">
                Continuously leading new pathways of success and development in the Rajsamand and Nathdwara region.
              </p>
            </div>
            <div className="lg:col-span-8 rounded-3xl bg-white border border-sand p-8 sm:p-10 shadow-sm space-y-5">
              {ABOUT_CONTENT.history.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base sm:text-lg leading-relaxed text-ink">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <PhotoGrid
            columns={2}
            images={ABOUT_CONTENT.history.images.map((src, i) => ({
              src,
              caption: `CBA Heritage Gallery ${i + 1}`,
            }))}
          />
        </div>
      </section>
    </>
  );
}
