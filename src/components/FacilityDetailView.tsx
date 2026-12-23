import Link from "next/link";
import { CheckCircle2, ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { FACILITIES, type FacilityItem } from "@/data/facilities";

export function FacilityDetailView({ facility }: { facility: FacilityItem }) {
  const others = FACILITIES.filter((f) => f.slug !== facility.slug).slice(0, 6);

  return (
    <>
      <PageHero
        eyebrow={facility.category}
        title={facility.title}
        description={facility.tagline}
        breadcrumbs={[
          { label: "Facilities", href: "/facilities" },
          { label: facility.shortTitle },
        ]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Main Content Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              {facility.paragraphs.length > 0 && (
                <div className="rounded-3xl bg-white border border-sand p-8 sm:p-10 shadow-sm space-y-5">
                  {facility.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? "font-serif text-xl sm:text-2xl leading-relaxed text-navy"
                          : "text-base sm:text-lg leading-relaxed text-ink"
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>
              )}

              {facility.sections && facility.sections.length > 0 && (
                <div className="grid grid-cols-1 gap-5">
                  {facility.sections.map((sec) => (
                    <div
                      key={sec.heading}
                      className="rounded-3xl bg-white border border-sand p-7 sm:p-9 shadow-sm"
                    >
                      <h2 className="font-serif text-2xl font-semibold text-navy mb-3">
                        {sec.heading}
                      </h2>
                      <p className="text-base leading-relaxed text-ink">{sec.body}</p>
                      {sec.bullets && (
                        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {sec.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2.5 text-sm text-navy font-medium"
                            >
                              <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar Highlights */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
              {facility.highlights && facility.highlights.length > 0 && (
                <div className="rounded-3xl bg-navy text-white p-7">
                  <h2 className="font-serif text-xl font-semibold text-gold-light mb-4">
                    Key Highlights
                  </h2>
                  <ul className="space-y-3">
                    {facility.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-3 text-sm text-white/90 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-gold-light shrink-0 mt-1" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-3xl bg-white border border-sand p-7">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-muted mb-4">
                  Other Facilities
                </h3>
                <ul className="space-y-2">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={`/facilities/${o.slug}`}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-navy hover:bg-cream transition-colors"
                      >
                        <span>{o.shortTitle}</span>
                        <ArrowUpRight className="w-4 h-4 text-gold" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/facilities"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal hover:text-navy"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Facilities</span>
                </Link>
              </div>
            </aside>
          </div>

          {/* Photo Gallery */}
          {facility.images.length > 0 && (
            <div className="pt-8 border-t border-sand">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-6">
                {facility.shortTitle} Gallery
              </h2>
              <PhotoGrid
                columns={facility.images.length <= 2 ? 2 : 3}
                images={facility.images.map((src, i) => ({
                  src,
                  caption: `${facility.title} — Photo ${i + 1}`,
                }))}
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
