import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FACILITIES } from "@/data/facilities";

export function FacilitiesExplorer() {
  const featured = FACILITIES.slice(0, 6);
  const more = FACILITIES.slice(6);

  return (
    <section className="py-20 sm:py-24 bg-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-3">
              Campus &amp; Ecosystem
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-navy tracking-tight">
              Facilities Built for{" "}
              <span className="italic font-normal text-teal">All-Round Growth</span>
            </h2>
          </div>
          <Link
            href="/facilities/infrastructure"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-gold transition-colors shrink-0"
          >
            <span>Explore Campus Infrastructure</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((item) => (
            <Link
              key={item.slug}
              href={`/facilities/${item.slug}`}
              className="group rounded-3xl overflow-hidden bg-white border border-sand hover:border-gold hover:shadow-xl hover:shadow-navy/8 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-cream">
                <img
                  src={item.heroImage}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 rounded-full bg-navy-deep/85 backdrop-blur-sm text-gold-light px-3 py-1 text-[11px] font-semibold">
                  {item.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-navy group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed line-clamp-2">
                    {item.tagline}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy group-hover:text-gold transition-colors">
                  <span>View Details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Compact Pills for Remaining Facilities */}
        <div className="mt-8 rounded-2xl bg-cream border border-sand p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted mb-3.5">
            More Campus Facilities
          </p>
          <div className="flex flex-wrap gap-2.5">
            {more.map((item) => (
              <Link
                key={item.slug}
                href={`/facilities/${item.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sand hover:border-gold hover:bg-gold-pale px-4 py-2 text-sm font-semibold text-navy transition-colors"
              >
                <span>{item.shortTitle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gold" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
