import type { Metadata } from "next";
import { HeartHandshake, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ACADEMICS_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "Suggestions to Parents",
};

export default function SuggestionsToParentsPage() {
  const { title, suggestions, remember, closing, images } =
    ACADEMICS_CONTENT.suggestionsToParents;

  return (
    <>
      <PageHero
        eyebrow="Parent Partnership"
        title={title}
        description="Working together with families to nurture discipline, curiosity, and confidence in every child."
        breadcrumbs={[{ label: "Academic" }, { label: "Suggestions to Parents" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Guidelines */}
            <div className="rounded-3xl bg-white border border-sand p-8 sm:p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-gold-pale text-gold flex items-center justify-center">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                  Guidelines for Parents
                </h2>
              </div>
              <ol className="space-y-4">
                {suggestions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-navy text-gold-light text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-sm sm:text-base text-ink leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Remember */}
            <div className="rounded-3xl bg-navy text-white p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-gold/20 border border-gold/30 text-gold-light flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                  Remember
                </h2>
              </div>
              <ol className="space-y-4">
                {remember.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-gold text-navy-deep text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-sm sm:text-base text-white/90 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Closing Banner */}
          <div className="rounded-3xl bg-gold-pale border border-gold/40 p-8 text-center">
            <p className="font-serif text-xl sm:text-2xl font-semibold text-navy tracking-wide">
              {closing}
            </p>
          </div>

          <PhotoGrid
            columns={2}
            images={images.map((src, i) => ({
              src,
              caption: `Parent-School Partnership ${i + 1}`,
            }))}
          />
        </div>
      </section>
    </>
  );
}
