"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Quote } from "lucide-react";
import { ALUMNI, ALUMNI_CATEGORIES, type AlumniCategory } from "@/data/alumni";
import { SmartAvatar } from "@/components/SmartAvatar";

export function AlumniShowcase() {
  const [activeCategory, setActiveCategory] = useState<AlumniCategory>("All");

  const visibleAlumni = useMemo(() => {
    const filtered =
      activeCategory === "All"
        ? ALUMNI
        : ALUMNI.filter((a) => a.category === activeCategory);
    return filtered.slice(0, 8);
  }, [activeCategory]);

  return (
    <section className="py-20 sm:py-24 bg-navy-deep text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-editorial-grid opacity-60 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-teal/15 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light mb-3">
              Proud Legacy · {ALUMNI.length} Featured Achievers
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-tight">
              Our Alumni
            </h2>
            <p className="mt-3 text-white/70 text-base leading-relaxed">
              From AIIMS, IITs, IIMs, SRCC, Delhi University, and NLU to leading global organizations like PwC, KPMG, TCS, Infosys, and Accenture.
            </p>
          </div>
          <Link
            href="/about/alumni"
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full bg-gold text-navy-deep px-6 py-3 text-sm font-bold hover:bg-gold-light transition-colors shrink-0"
          >
            <span>Explore All {ALUMNI.length} Alumni</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {ALUMNI_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-white text-navy-deep shadow-md"
                    : "bg-white/10 text-white/80 hover:bg-white/20 border border-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Alumni Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleAlumni.map((member) => (
            <article
              key={`${member.name}-${member.institution}`}
              className="group rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/12 p-5 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gold/60 bg-navy shrink-0">
                    <SmartAvatar
                      src={member.image}
                      name={member.name}
                      fallbackClassName="w-full h-full text-base font-serif font-semibold"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-semibold text-white truncate">
                      {member.name}
                    </h3>
                    {member.location && (
                      <p className="inline-flex items-center gap-1 text-xs text-white/60 mt-0.5">
                        <MapPin className="w-3 h-3 text-gold-light shrink-0" />
                        <span className="truncate">{member.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="rounded-xl bg-navy/70 border border-white/10 px-3 py-2 mb-3.5">
                  <p className="text-xs font-semibold text-gold-light leading-snug line-clamp-2">
                    {member.institution}
                  </p>
                </div>

                {member.quote ? (
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed line-clamp-4">
                    <Quote className="w-3.5 h-3.5 inline mr-1 text-gold-light/70 -mt-1" />
                    {member.quote}
                  </p>
                ) : (
                  <p className="text-xs italic text-white/45">Proud CBA Alumnus</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
