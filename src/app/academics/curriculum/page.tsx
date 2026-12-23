import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ACADEMICS_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Curriculum",
};

export default function CurriculumPage() {
  const { title, paragraphs, images } = ACADEMICS_CONTENT.curriculum;

  return (
    <>
      <PageHero
        eyebrow="Holistic Education"
        title={title}
        description="A world-class destination for holistic education, delivered through concepts and multiple intelligence modules."
        breadcrumbs={[{ label: "Academic" }, { label: "Our Curriculum" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-3xl bg-white border border-sand p-8 sm:p-12 shadow-sm space-y-5 max-w-5xl">
            {paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "font-serif text-xl sm:text-2xl leading-relaxed text-navy"
                    : "text-base sm:text-lg leading-relaxed text-ink"
                }
              >
                {p}
              </p>
            ))}

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 rounded-full bg-gold text-navy-deep px-6 py-3 text-sm font-bold hover:bg-gold-light transition-colors"
              >
                <span>Admissions Open — Apply Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-6 py-3 text-sm font-semibold hover:bg-navy-soft transition-colors"
              >
                <span>Enquire Now</span>
              </Link>
            </div>
          </div>

          <PhotoGrid
            columns={3}
            images={images.map((src, i) => ({
              src,
              caption: `Curriculum & Learning ${i + 1}`,
            }))}
          />
        </div>
      </section>
    </>
  );
}
