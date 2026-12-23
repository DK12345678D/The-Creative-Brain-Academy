import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FACILITIES } from "@/data/facilities";

export const metadata: Metadata = {
  title: "Facilities & Infrastructure",
};

export default function FacilitiesHubPage() {
  return (
    <>
      <PageHero
        eyebrow="Campus Ecosystem"
        title="Facilities & Infrastructure"
        description="Discover modern laboratories, 7-acre playgrounds, 3D theatre cum auditorium, library, smart classrooms, and safe transport."
        breadcrumbs={[{ label: "Facilities" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((item) => (
            <Link
              key={item.slug}
              href={`/facilities/${item.slug}`}
              className="group rounded-3xl overflow-hidden bg-white border border-sand hover:border-gold hover:shadow-xl hover:shadow-navy/8 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-cream">
                <img
                  src={item.heroImage}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 rounded-full bg-navy-deep/85 text-gold-light px-3 py-1 text-[11px] font-semibold">
                  {item.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-xl font-semibold text-navy group-hover:text-gold transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-sm text-muted mt-2 leading-relaxed line-clamp-2">
                    {item.tagline}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy group-hover:text-gold">
                  <span>Explore Facility</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
