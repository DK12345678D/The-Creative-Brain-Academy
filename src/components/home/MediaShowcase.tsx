"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, ArrowUpRight, Images } from "lucide-react";
import { PHOTO_ALBUMS, VIDEOS } from "@/data/media";

export function MediaShowcase() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const featuredVideo = VIDEOS[0];
  const secondaryVideos = VIDEOS.slice(1);
  const marqueeAlbums = PHOTO_ALBUMS.slice(0, 12);

  return (
    <section id="campus-film" className="py-20 sm:py-24 bg-cream border-t border-sand overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Video Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-3">
              Campus Films
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-navy tracking-tight">
              Life at CBA in Motion
            </h2>
          </div>
          <Link
            href="/gallery/videos"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-gold transition-colors"
          >
            <span>Open Video Gallery</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-20">
          {/* Primary Campus Video */}
          <div className="lg:col-span-8 rounded-3xl overflow-hidden bg-navy-deep shadow-lg border border-navy/10">
            <div className="relative aspect-video w-full">
              {playingId === featuredVideo.id ? (
                <iframe
                  src={`${featuredVideo.embedUrl}?autoplay=1&rel=0`}
                  title={featuredVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingId(featuredVideo.id)}
                  className="w-full h-full relative group text-left"
                >
                  <img
                    src={featuredVideo.thumbnail}
                    alt={featuredVideo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-navy-deep/45 group-hover:bg-navy-deep/30 transition-colors flex flex-col items-center justify-center p-6">
                    <span className="w-20 h-20 rounded-full bg-gold text-navy-deep flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 fill-current ml-1" />
                    </span>
                    <p className="mt-4 text-white font-serif text-xl sm:text-2xl font-semibold text-center">
                      {featuredVideo.title}
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Secondary Videos */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {secondaryVideos.map((vid) => (
              <div
                key={vid.id}
                className="flex-1 rounded-2xl overflow-hidden bg-navy-deep border border-navy/10 relative min-h-[190px]"
              >
                {playingId === vid.id ? (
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
                    onClick={() => setPlayingId(vid.id)}
                    className="w-full h-full relative group"
                  >
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/30 to-transparent p-4 flex flex-col justify-between items-start text-left">
                      <span className="w-11 h-11 rounded-full bg-gold text-navy-deep flex items-center justify-center shadow-lg self-center my-auto group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-gold-light font-semibold">
                          {vid.subtitle}
                        </p>
                        <p className="font-serif text-lg font-semibold text-white">
                          {vid.title}
                        </p>
                      </div>
                    </div>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Photo Gallery Marquee Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-2">
              Memories &amp; Celebrations
            </p>
            <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-navy">
              Photo Gallery ({PHOTO_ALBUMS.length} Albums)
            </h3>
          </div>
          <Link
            href="/gallery/photos"
            className="inline-flex items-center gap-2 rounded-full bg-white border border-sand hover:border-gold px-5 py-2.5 text-sm font-semibold text-navy transition-colors"
          >
            <Images className="w-4 h-4 text-gold" />
            <span>View All Albums</span>
          </Link>
        </div>
      </div>

      {/* Infinite Smooth Album Strip */}
      <div className="relative w-full overflow-hidden">
        <div className="animate-marquee gap-5 px-2.5">
          {[...marqueeAlbums, ...marqueeAlbums].map((album, idx) => (
            <Link
              key={`${album.id}-${idx}`}
              href="/gallery/photos"
              className="group w-72 shrink-0 rounded-2xl overflow-hidden bg-white border border-sand hover:border-gold transition-colors shadow-sm"
            >
              <div className="h-48 overflow-hidden bg-cream">
                <img
                  src={album.cover}
                  alt={album.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-3.5">
                <p className="text-sm font-semibold text-navy truncate">
                  {album.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
