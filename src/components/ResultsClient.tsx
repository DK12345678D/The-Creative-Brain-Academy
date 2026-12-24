"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Expand, Trophy } from "lucide-react";
import { RESULTS, RESULT_CLASSES, type ResultClass } from "@/data/results";
import { Lightbox } from "./Lightbox";

export function ResultsClient() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("class") as ResultClass | null;
  const validInitial: ResultClass | "all" =
    initialParam && ["5th", "8th", "10th", "12th"].includes(initialParam)
      ? initialParam
      : "all";

  const [selectedClass, setSelectedClass] = useState<ResultClass | "all">(validInitial);
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const availableYears = useMemo(() => {
    const base =
      selectedClass === "all"
        ? RESULTS
        : RESULTS.filter((r) => r.classLevel === selectedClass);
    return Array.from(new Set(base.map((r) => r.year)))
      .filter((y) => y !== "Archive")
      .sort()
      .reverse();
  }, [selectedClass]);

  const filtered = useMemo(() => {
    return RESULTS.filter((r) => {
      const classOk = selectedClass === "all" || r.classLevel === selectedClass;
      const yearOk = selectedYear === "all" || r.year === selectedYear;
      return classOk && yearOk;
    });
  }, [selectedClass, selectedYear]);

  const lightboxImages = useMemo(
    () =>
      filtered.map((r) => ({
        src: r.image,
        caption: `Class ${r.classLevel} · ${r.year} — ${r.title}`,
      })),
    [filtered]
  );

  return (
    <div className="space-y-8">
      {/* Class Filter Bar */}
      <div className="rounded-3xl bg-white border border-sand p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedClass("all");
              setSelectedYear("all");
            }}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              selectedClass === "all"
                ? "bg-navy text-white shadow-sm"
                : "bg-cream text-navy hover:bg-gold-pale"
            }`}
          >
            All Classes ({RESULTS.length})
          </button>
          {RESULT_CLASSES.map((rc) => {
            const count = RESULTS.filter((r) => r.classLevel === rc.key).length;
            return (
              <button
                key={rc.key}
                type="button"
                onClick={() => {
                  setSelectedClass(rc.key);
                  setSelectedYear("all");
                }}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  selectedClass === rc.key
                    ? "bg-navy text-white shadow-sm"
                    : "bg-cream text-navy hover:bg-gold-pale"
                }`}
              >
                {rc.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        {/* Year Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-sand/70">
          <span className="text-xs font-bold uppercase tracking-wider text-muted mr-2">
            Session:
          </span>
          <button
            type="button"
            onClick={() => setSelectedYear("all")}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
              selectedYear === "all"
                ? "bg-gold text-navy-deep"
                : "bg-ivory border border-sand text-navy hover:border-gold"
            }`}
          >
            All Years
          </button>
          {availableYears.map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setSelectedYear(yr)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                selectedYear === yr
                  ? "bg-gold text-navy-deep"
                  : "bg-ivory border border-sand text-navy hover:border-gold"
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center gap-2 text-sm text-muted">
        <Trophy className="w-4 h-4 text-gold" />
        <span>
          Showing <span className="font-bold text-navy">{filtered.length}</span> result sheets. Click any sheet to zoom in.
        </span>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-sand p-12 text-center text-muted">
          No result sheets found for this filter combination.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <button
              key={`${item.classLevel}-${item.image}-${idx}`}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group rounded-2xl overflow-hidden bg-white border border-sand hover:border-gold shadow-sm hover:shadow-xl hover:shadow-navy/8 transition-all text-left flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full bg-cream overflow-hidden">
                <img
                  src={item.image}
                  alt={`Class ${item.classLevel} Result ${item.year}`}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-navy-deep/0 group-hover:bg-navy-deep/30 transition-colors flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white/95 text-navy flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <Expand className="w-5 h-5" />
                  </span>
                </div>
                <span className="absolute top-3 left-3 rounded-full bg-navy-deep/85 text-gold-light px-3 py-1 text-xs font-bold">
                  Class {item.classLevel}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-white/90 text-navy px-2.5 py-1 text-[11px] font-bold">
                  {item.year}
                </span>
              </div>
              <div className="p-4 border-t border-sand/60">
                <p className="text-sm font-semibold text-navy truncate">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      <Lightbox
        images={lightboxImages}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
}
