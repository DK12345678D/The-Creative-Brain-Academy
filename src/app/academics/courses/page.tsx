import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ACADEMICS_CONTENT, SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Academic Courses",
};

export default function AcademicCoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Academic Courses"
        description="Subjects offered across Primary, Middle, Secondary, and Senior Secondary wings at The Creative Brain Academy."
        breadcrumbs={[{ label: "Academic" }, { label: "Academic Courses" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          {ACADEMICS_CONTENT.courses.map((course) => (
            <div
              key={course.level}
              className="rounded-3xl bg-white border border-sand p-8 sm:p-10 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gold-pale text-gold flex items-center justify-center">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                      {course.label}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                      {course.level}
                    </h2>
                  </div>
                </div>
              </div>

              {course.subjects && (
                <p className="text-base sm:text-lg text-ink leading-relaxed mb-5">
                  {course.subjects}
                </p>
              )}

              {course.tags && (
                <div className="flex flex-wrap gap-2">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-cream border border-sand text-xs sm:text-sm font-semibold text-navy"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {course.streams && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4">
                  {course.streams.map((stream) => (
                    <div
                      key={stream.name}
                      className="rounded-2xl bg-ivory border border-sand p-6"
                    >
                      <h3 className="font-serif text-xl font-semibold text-navy mb-2">
                        {stream.name}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {stream.subjects}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Bottom CTA */}
          <div className="rounded-3xl bg-navy text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl font-semibold">
                Interested in Fee Structure or Admissions?
              </h3>
              <p className="text-sm text-white/75 mt-1">
                Download the latest fee structure PDF or submit an online admission form.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE_INFO.feeStructurePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/25 hover:bg-white/20 px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                <span>Fee Structure PDF</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-1.5 rounded-full bg-gold text-navy-deep hover:bg-gold-light px-5 py-2.5 text-sm font-bold transition-colors"
              >
                <span>Admission Open</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
