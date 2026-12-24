"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import { Lightbox } from "./Lightbox";

interface PhotoGridProps {
  images: { src: string; caption?: string }[];
  columns?: 2 | 3 | 4;
  aspectClass?: string;
}

export function PhotoGrid({
  images,
  columns = 3,
  aspectClass = "aspect-[4/3]",
}: PhotoGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const gridCols =
    columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <div className={`grid ${gridCols} gap-4 sm:gap-5`}>
        {images.map((img, idx) => (
          <button
            key={`${img.src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative rounded-2xl overflow-hidden bg-cream border border-sand hover:border-gold transition-all shadow-sm text-left"
          >
            <div className={`${aspectClass} w-full overflow-hidden`}>
              <img
                src={img.src}
                alt={img.caption || `Gallery photo ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-navy-deep/0 group-hover:bg-navy-deep/35 transition-colors flex items-center justify-center">
              <span className="w-11 h-11 rounded-full bg-white/90 text-navy flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all shadow-lg">
                <Expand className="w-4 h-4" />
              </span>
            </div>
            {img.caption && (
              <div className="p-3 bg-white border-t border-sand/60">
                <p className="text-xs sm:text-sm font-semibold text-navy truncate">
                  {img.caption}
                </p>
              </div>
            )}
          </button>
        ))}
      </div>

      <Lightbox
        images={images}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </>
  );
}
