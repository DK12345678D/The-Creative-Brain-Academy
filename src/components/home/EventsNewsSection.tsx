"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Expand, ArrowUpRight, Sparkles } from "lucide-react";
import { EVENTS_AND_NEWS, SLIDER_NOTICES } from "@/data/liveContent";
import { Lightbox } from "@/components/Lightbox";

export function EventsNewsSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [expandedAll, setExpandedAll] = useState(false);

  const visibleNews = expandedAll ? EVENTS_AND_NEWS : EVENTS_AND_NEWS.slice(0, 6);
  const highlightPosters = SLIDER_NOTICES.slice(0, 8);
  const lightboxImages = SLIDER_NOTICES.map((s) => ({
    src: s.image,
    caption: s.title,
  }));

  return (
    <section className="py-20 sm:py-24 bg-cream border-y border-sand">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Latest Notices & 2024-25 Result Posters */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-2">
                Latest Highlights &amp; Achievements
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy">
                Board Results &amp; Notices
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {highlightPosters.map((item, idx) => (
                <button
                  key={`${item.title}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative rounded-2xl overflow-hidden bg-white border border-sand hover:border-gold shadow-sm hover:shadow-lg transition-all text-left"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-ivory">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-navy-deep/0 group-hover:bg-navy-deep/30 transition-colors flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-white/95 text-navy flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-2.5 bg-white border-t border-sand/60">
                    <p className="text-xs font-semibold text-navy truncate">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <Link
              href="/results"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-gold transition-colors"
            >
              <span>View All Board Results &amp; Analysis</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right: Events and News */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-navy-deep text-white p-7 sm:p-9 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gold/15 blur-3xl pointer-events-none" />
              <div className="relative">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-gold/20 border border-gold/30 flex items-center justify-center text-gold-light shrink-0">
                      <Bell className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
                        School Bulletin
                      </p>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                        Events and News
                      </h2>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-white/60">
                    {EVENTS_AND_NEWS.length} updates
                  </span>
                </div>

                <div className="space-y-3.5 max-h-[680px] overflow-y-auto pr-1">
                  {visibleNews.map((item, idx) => (
                    <article
                      key={idx}
                      className="rounded-2xl bg-white/[0.06] border border-white/10 p-4 sm:p-5 hover:bg-white/[0.1] transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-4 h-4 text-gold-light shrink-0 mt-1" />
                        <p className="text-sm text-white/90 leading-relaxed whitespace-pre-line">
                          {item}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  {EVENTS_AND_NEWS.length > 6 && (
                    <button
                      type="button"
                      onClick={() => setExpandedAll(!expandedAll)}
                      className="flex-1 rounded-full border border-white/25 bg-white/5 hover:bg-white/15 py-2.5 text-sm font-bold transition-all"
                    >
                      {expandedAll
                        ? "Show Fewer"
                        : `Expand All (${EVENTS_AND_NEWS.length})`}
                    </button>
                  )}
                  <Link
                    href="/events-news"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gold text-navy-deep hover:bg-gold-light py-2.5 px-4 text-sm font-bold transition-all"
                  >
                    <span>Events &amp; News Page</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Lightbox
        images={lightboxImages}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </section>
  );
}
