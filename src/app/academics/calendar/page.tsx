import type { Metadata } from "next";
import { Calendar, Download, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "School Calendar",
};

export default function SchoolCalendarPage() {
  return (
    <>
      <PageHero
        eyebrow="Academic Schedule"
        title="School Calendar"
        description="Access the official Academic Calendar for The Creative Brain Academy."
        breadcrumbs={[{ label: "Academic" }, { label: "School Calendar" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-sand p-8 sm:p-12 shadow-sm text-center">
            <div className="w-16 h-16 rounded-2xl bg-gold-pale text-gold flex items-center justify-center mx-auto mb-5">
              <Calendar className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-navy">
              Academic Calendar 2025-26
            </h2>
            <p className="text-muted mt-3 max-w-xl mx-auto leading-relaxed">
              The latest official Academic Calendar PDF published in the school&apos;s Mandatory Disclosure section is available for direct viewing and download below.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={SITE_INFO.academicCalendarPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-7 py-3.5 text-sm font-bold hover:bg-gold hover:text-navy-deep transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Academic Calendar PDF</span>
              </a>
              <a
                href={SITE_INFO.feeStructurePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cream border border-sand text-navy px-7 py-3.5 text-sm font-semibold hover:border-gold transition-colors"
              >
                <span>View Fee Structure</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
