"use client";

import { useState, useMemo } from "react";
import { Search, MapPin, Quote } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import {
  ALUMNI,
  ALUMNI_CATEGORIES,
  ALUMNI_LEGACY_SLIDES,
  type AlumniCategory,
} from "@/data/alumni";

export default function AlumniPage() {
  const [category, setCategory] = useState<AlumniCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALUMNI.filter((m) => {
      const catMatch = category === "All" || m.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.institution.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <>
      <PageHero
        eyebrow="Hall of Pride"
        title="Our Alumni"
        description={`${ALUMNI.length} featured achievers excelling across AIIMS, IITs, IIMs, SRCC, Delhi University, NLU, and top global companies.`}
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Alumni" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Controls */}
          <div className="rounded-2xl bg-white border border-sand p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
            <div className="flex flex-wrap gap-2">
              {ALUMNI_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    category === cat
                      ? "bg-navy text-white shadow-sm"
                      : "bg-cream text-navy hover:bg-gold-pale"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, college, city..."
                className="w-full rounded-full border border-sand bg-ivory pl-10 pr-4 py-2.5 text-sm focus:border-gold focus:bg-white"
              />
            </div>
          </div>

          {/* Count */}
          <p className="text-sm text-muted">
            Showing <span className="font-bold text-navy">{filtered.length}</span> of {ALUMNI.length} alumni
          </p>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((member) => (
              <article
                key={`${member.name}-${member.institution}`}
                className="rounded-2xl bg-white border border-sand hover:border-gold p-6 shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-16 h-16 rounded-full object-cover object-top border-2 border-gold/50 bg-cream shrink-0"
                      loading="lazy"
                    />
                    <div className="min-w-0">
                      <h2 className="font-serif text-xl font-semibold text-navy truncate">
                        {member.name}
                      </h2>
                      {member.location && (
                        <p className="inline-flex items-center gap-1 text-xs text-muted mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{member.location}</span>
                        </p>
                      )}
                      <span className="mt-1 inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cream text-navy">
                        {member.category}
                      </span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-cream/70 border border-sand/60 px-3.5 py-2.5 mb-3.5">
                    <p className="text-xs sm:text-sm font-semibold text-navy">
                      {member.institution}
                    </p>
                  </div>
                  {member.quote && (
                    <p className="text-sm text-muted leading-relaxed">
                      <Quote className="w-3.5 h-3.5 inline mr-1 text-gold -mt-1" />
                      {member.quote}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Legacy Alumni Feature Slides */}
          <div className="pt-10 border-t border-sand">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-6">
              Alumni Feature Posters
            </h2>
            <PhotoGrid
              columns={3}
              aspectClass="aspect-[4/3]"
              images={ALUMNI_LEGACY_SLIDES.map((src, i) => ({
                src,
                caption: `Alumni Highlight Poster ${i + 1}`,
              }))}
            />
          </div>
        </div>
      </section>
    </>
  );
}
