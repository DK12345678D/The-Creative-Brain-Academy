"use client";

import { useState, useMemo } from "react";
import { FileText, Download, Search, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { DISCLOSURE_DOCUMENTS } from "@/data/media";

export default function MandatoryDisclosurePage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DISCLOSURE_DOCUMENTS;
    return DISCLOSURE_DOCUMENTS.filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <PageHero
        eyebrow="CBSE Compliance"
        title="Mandatory Disclosure"
        description="Official certificates, annual reports, fee structure, academic calendar, SMC, PTA, and statutory compliance documents."
        breadcrumbs={[{ label: "Mandatory Disclosure" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Search & Info Bar */}
          <div className="rounded-2xl bg-white border border-sand p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-navy">
              <ShieldCheck className="w-5 h-5 text-teal shrink-0" />
              <span>{DISCLOSURE_DOCUMENTS.length} Official Public Disclosure Documents</span>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search document..."
                className="w-full rounded-full border border-sand bg-ivory pl-10 pr-4 py-2 text-sm focus:border-gold focus:bg-white"
              />
            </div>
          </div>

          {/* Documents Table / Card List */}
          <div className="rounded-3xl bg-white border border-sand overflow-hidden shadow-sm">
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-navy text-white text-xs font-bold uppercase tracking-wider">
              <div className="col-span-1">#</div>
              <div className="col-span-4">Title</div>
              <div className="col-span-5">Description</div>
              <div className="col-span-2 text-right">Download</div>
            </div>

            <div className="divide-y divide-sand/80">
              {filtered.map((doc, idx) => (
                <div
                  key={`${doc.title}-${idx}`}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-6 py-5 items-center hover:bg-cream/50 transition-colors"
                >
                  <div className="hidden md:block col-span-1 text-sm font-semibold text-muted">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div className="md:col-span-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gold-pale text-gold flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <span className="font-semibold text-navy text-sm sm:text-base">
                      {doc.title}
                    </span>
                  </div>
                  <div className="md:col-span-5 text-sm text-muted">
                    {doc.description}
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-navy hover:bg-gold text-white hover:text-navy-deep px-4 py-2 text-xs font-bold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
