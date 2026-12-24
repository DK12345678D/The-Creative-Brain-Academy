import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { TEACHERS } from "@/data/liveContent";

export function FacultyMarquee() {
  return (
    <section className="py-20 sm:py-24 bg-ivory border-t border-sand overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-2">
              Our Mentors · {TEACHERS.length} Educators
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-navy tracking-tight">
              Our Dedicated and Devoted Faculties
            </h2>
          </div>
          <Link
            href="/about/faculty"
            className="inline-flex items-center gap-2 rounded-full bg-navy text-white hover:bg-gold hover:text-navy-deep px-5 py-2.5 text-sm font-bold transition-colors shrink-0 self-start md:self-auto"
          >
            <span>View Full Faculty</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="animate-marquee gap-5 px-2.5">
          {[...TEACHERS, ...TEACHERS].map((teacher, idx) => (
            <article
              key={`${teacher.name}-${idx}`}
              className="w-64 shrink-0 rounded-3xl bg-white border border-sand p-5 text-center shadow-sm hover:border-gold transition-colors"
            >
              <div className="w-28 h-28 mx-auto rounded-full overflow-hidden bg-cream border-2 border-gold/40 mb-4 flex items-center justify-center">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-serif text-base font-semibold text-navy leading-snug">
                {teacher.name}
              </h3>
              {teacher.subjects && (
                <p className="text-xs font-semibold text-gold mt-1.5 line-clamp-2">
                  {teacher.subjects}
                </p>
              )}
              {teacher.qualification && (
                <p className="inline-flex items-center justify-center gap-1 text-[11px] text-teal font-medium mt-2">
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                  <span className="line-clamp-1">{teacher.qualification}</span>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
