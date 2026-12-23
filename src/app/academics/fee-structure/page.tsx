import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Download, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Fee Structure",
};

export default function FeeStructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Academic Information"
        title="Fee Structure"
        description="View or download the official fee structure PDF documents for The Creative Brain Academy."
        breadcrumbs={[{ label: "Academic" }, { label: "Fee Structure" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="rounded-3xl bg-white border border-sand p-8 sm:p-10 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gold-pale text-gold flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-teal">
                  Latest Disclosure Document
                </span>
                <h2 className="font-serif text-2xl font-semibold text-navy mt-0.5">
                  Updated Fee Structure PDF
                </h2>
                <p className="text-sm text-muted mt-1">
                  Published under CBSE Mandatory Public Disclosure.
                </p>
              </div>
            </div>
            <a
              href={SITE_INFO.feeStructurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-navy text-white hover:bg-gold hover:text-navy-deep px-6 py-3 text-sm font-bold transition-colors shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>

          <div className="rounded-3xl bg-white border border-sand p-8 sm:p-10 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-cream text-navy flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy">
                  Website Reference Fee Structure
                </h2>
                <p className="text-sm text-muted mt-1">
                  Direct link to the school&apos;s `fees_structure.pdf` file.
                </p>
              </div>
            </div>
            <a
              href={SITE_INFO.legacyFeeStructurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-sand bg-cream hover:border-gold text-navy px-6 py-3 text-sm font-semibold transition-colors shrink-0"
            >
              <span>Open PDF</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="rounded-3xl bg-navy text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-base text-white/90">
              For admission queries or fee assistance, please contact the school office or apply online.
            </p>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-1.5 rounded-full bg-gold text-navy-deep hover:bg-gold-light px-6 py-2.5 text-sm font-bold transition-colors shrink-0"
            >
              <span>Online Admission</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
