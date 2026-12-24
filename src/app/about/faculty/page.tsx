import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SmartAvatar } from "@/components/SmartAvatar";
import { TEACHERS } from "@/data/liveContent";

export const metadata: Metadata = {
  title: "Faculty",
};

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Educators"
        title="Our Dedicated and Devoted Faculties"
        description="Meet the experienced mentors and lifelong learners guiding every student at The Creative Brain Academy."
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Faculty" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-2">
                  Teaching Staff Directory
                </p>
                <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-navy">
                  Faculty Members ({TEACHERS.length})
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TEACHERS.map((teacher, idx) => (
                <article
                  key={`${teacher.name}-${idx}`}
                  className="rounded-3xl bg-white border border-sand hover:border-gold p-6 text-center shadow-sm hover:shadow-lg transition-all flex flex-col items-center"
                >
                  <div className="w-28 h-28 rounded-full overflow-hidden bg-cream border-2 border-gold/40 mb-4 shrink-0">
                    <SmartAvatar
                      src={teacher.image}
                      name={teacher.name}
                      fallbackClassName="w-full h-full text-2xl font-serif font-semibold"
                    />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-navy leading-snug">
                    {teacher.name}
                  </h3>
                  {teacher.subjects && (
                    <p className="text-xs font-semibold text-gold mt-2 leading-relaxed">
                      {teacher.subjects}
                    </p>
                  )}
                  {teacher.qualification && (
                    <p className="inline-flex items-center justify-center gap-1.5 text-xs text-teal font-medium mt-3 px-3 py-1 rounded-full bg-teal-pale">
                      <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                      <span>{teacher.qualification}</span>
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
