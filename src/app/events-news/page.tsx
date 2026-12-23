import type { Metadata } from "next";
import { Bell, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { EVENTS_AND_NEWS, SLIDER_NOTICES } from "@/data/liveContent";

export const metadata: Metadata = {
  title: "Events and News",
};

export default function EventsNewsPage() {
  return (
    <>
      <PageHero
        eyebrow="School Bulletin"
        title="Events and News"
        description="Latest announcements, festival wishes, academic achievements, board results, and campus highlights from The Creative Brain Academy."
        breadcrumbs={[{ label: "Events & News" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* News Grid */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-11 h-11 rounded-2xl bg-gold-pale text-gold flex items-center justify-center shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                  Latest Updates ({EVENTS_AND_NEWS.length})
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {EVENTS_AND_NEWS.map((item, idx) => (
                <article
                  key={idx}
                  className="rounded-2xl bg-white border border-sand hover:border-gold p-6 shadow-sm transition-colors flex items-start gap-3.5"
                >
                  <Sparkles className="w-5 h-5 text-gold shrink-0 mt-1" />
                  <p className="text-sm sm:text-base text-ink leading-relaxed whitespace-pre-line">
                    {item}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Highlight & Notice Posters */}
          <div className="pt-12 border-t border-sand">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-2">
              Notices &amp; Result Highlights ({SLIDER_NOTICES.length})
            </h2>
            <p className="text-sm text-muted mb-8">
              Click any poster to zoom in full screen.
            </p>
            <PhotoGrid
              columns={3}
              aspectClass="aspect-[3/4]"
              images={SLIDER_NOTICES.map((s) => ({
                src: s.image,
                caption: s.title,
              }))}
            />
          </div>
        </div>
      </section>
    </>
  );
}
