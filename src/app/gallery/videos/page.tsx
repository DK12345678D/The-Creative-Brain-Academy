"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { VIDEOS } from "@/data/media";

export default function VideoGalleryPage() {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Campus Films"
        title="Video Gallery"
        description="Watch official campus tours, sports celebrations, and cultural programs from The Creative Brain Academy."
        breadcrumbs={[{ label: "Gallery" }, { label: "Video Gallery" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIDEOS.map((vid) => (
            <div
              key={vid.id}
              className="rounded-3xl overflow-hidden bg-white border border-sand shadow-sm flex flex-col"
            >
              <div className="relative aspect-video bg-navy-deep">
                {playing === vid.id ? (
                  <iframe
                    src={`${vid.embedUrl}?autoplay=1&rel=0`}
                    title={vid.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(vid.id)}
                    className="w-full h-full relative group"
                  >
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-navy-deep/40 group-hover:bg-navy-deep/25 transition-colors flex items-center justify-center">
                      <span className="w-16 h-16 rounded-full bg-gold text-navy-deep flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </div>
                  </button>
                )}
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-gold">
                  {vid.subtitle}
                </p>
                <h2 className="font-serif text-xl font-semibold text-navy mt-1">
                  {vid.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
