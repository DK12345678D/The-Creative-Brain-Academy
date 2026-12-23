"use client";

import { useState, useMemo } from "react";
import { Search, ExternalLink, Expand } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Lightbox } from "@/components/Lightbox";
import { PHOTO_ALBUMS } from "@/data/media";

export default function PhotoGalleryPage() {
  const [query, setQuery] = useState("");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PHOTO_ALBUMS;
    return PHOTO_ALBUMS.filter((a) => a.title.toLowerCase().includes(q));
  }, [query]);

  const lightboxImages = useMemo(
    () => filtered.map((a) => ({ src: a.cover, caption: a.title })),
    [filtered]
  );

  return (
    <>
      <PageHero
        eyebrow="Campus Memories"
        title="Photo Gallery"
        description={`Browse all ${PHOTO_ALBUMS.length} official event, celebration, tour, sports, and campus infrastructure albums.`}
        breadcrumbs={[{ label: "Gallery" }, { label: "Photo Gallery" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-2xl bg-white border border-sand p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <p className="text-sm text-muted">
              Showing <span className="font-bold text-navy">{filtered.length}</span> of{" "}
              {PHOTO_ALBUMS.length} photo albums
            </p>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search albums (e.g. Sports, Annual, Navratri)..."
                className="w-full rounded-full border border-sand bg-ivory pl-10 pr-4 py-2 text-sm focus:border-gold focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((album, idx) => (
              <article
                key={album.id}
                className="group rounded-2xl overflow-hidden bg-white border border-sand hover:border-gold shadow-sm hover:shadow-xl hover:shadow-navy/8 transition-all flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="relative h-60 w-full overflow-hidden bg-cream text-left"
                >
                  <img
                    src={album.cover}
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-navy-deep/0 group-hover:bg-navy-deep/30 transition-colors flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-white/95 text-navy flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                </button>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <h2 className="font-serif text-lg font-semibold text-navy leading-snug">
                    {album.title}
                  </h2>
                  <a
                    href={album.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal hover:text-gold transition-colors self-start"
                  >
                    <span>Open Full Album</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <Lightbox
            images={lightboxImages}
            index={lightboxIdx}
            onClose={() => setLightboxIdx(null)}
            onNavigate={setLightboxIdx}
          />
        </div>
      </section>
    </>
  );
}
