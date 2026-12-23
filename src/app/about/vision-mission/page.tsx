import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ABOUT_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "Vision & Mission",
};

export default function VisionMissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Purpose & Direction"
        title={ABOUT_CONTENT.visionMission.title}
        description="Integrating conceptual technology and dedicated mentorship to empower every student."
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Vision & Mission" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-3xl bg-white border border-sand p-8 sm:p-12 shadow-sm space-y-6 max-w-5xl">
            <div className="w-12 h-12 rounded-2xl bg-gold-pale text-gold flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            {ABOUT_CONTENT.visionMission.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 1
                    ? "font-serif italic text-xl sm:text-2xl text-teal border-l-4 border-teal pl-5"
                    : "text-base sm:text-lg leading-relaxed text-ink"
                }
              >
                {p}
              </p>
            ))}
          </div>

          <PhotoGrid
            columns={3}
            images={ABOUT_CONTENT.visionMission.images.map((src, i) => ({
              src,
              caption: `Vision & Mission in Action ${i + 1}`,
            }))}
          />
        </div>
      </section>
    </>
  );
}
