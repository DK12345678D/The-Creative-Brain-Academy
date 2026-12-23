"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, GraduationCap, Phone, Send, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_INFO } from "@/data/site";

const initialForm = {
  studentName: "",
  fatherName: "",
  motherName: "",
  dob: "",
  fatherPhone: "",
  motherPhone: "",
  gender: "",
  religion: "",
  category: "",
  admissionClass: "",
  stream: "",
  medium: "English",
  previousSchool: "",
  previousClass: "",
  previousPercentage: "",
  address: "",
};

const CLASSES = [
  "NURSERY",
  "LKG",
  "UKG",
  "1ST",
  "2ND",
  "3RD",
  "4TH",
  "5TH",
  "6TH",
  "7TH",
  "8TH",
  "9TH",
  "10TH",
  "11TH",
  "12TH",
];

export default function AdmissionsPage() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showStream = form.admissionClass === "11TH" || form.admissionClass === "12TH";

  return (
    <>
      <PageHero
        eyebrow="Admission Open"
        title="Our Online Admission"
        description="Submit the admission enquiry form for Nursery through Class 12th. Our admissions desk will connect with you promptly."
        breadcrumbs={[{ label: "Online Admission" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="rounded-3xl bg-white border border-sand p-8 sm:p-12 shadow-sm text-center space-y-5">
              <CheckCircle2 className="w-16 h-16 text-teal mx-auto" />
              <h2 className="font-serif text-3xl font-semibold text-navy">
                Admission Form Received!
              </h2>
              <p className="text-muted max-w-xl mx-auto leading-relaxed">
                Thank you for applying for <strong className="text-navy">{form.studentName}</strong>{" "}
                (Class <strong className="text-navy">{form.admissionClass}</strong>). Since this is a frontend-only Next.js build, please also confirm your application directly with our school office.
              </p>

              <div className="rounded-2xl bg-cream border border-sand p-5 text-left max-w-lg mx-auto text-sm space-y-1.5">
                <p><span className="text-muted">Father&apos;s Name:</span> <strong className="text-navy">{form.fatherName}</strong></p>
                <p><span className="text-muted">Mother&apos;s Name:</span> <strong className="text-navy">{form.motherName}</strong></p>
                <p><span className="text-muted">DOB:</span> <strong className="text-navy">{form.dob}</strong></p>
                <p><span className="text-muted">Contact:</span> <strong className="text-navy">{form.fatherPhone}</strong></p>
                {form.stream && <p><span className="text-muted">Stream:</span> <strong className="text-navy">{form.stream}</strong></p>}
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={`tel:+91${SITE_INFO.primaryPhone}`}
                  className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-6 py-3 text-sm font-bold"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {SITE_INFO.primaryPhone}</span>
                </a>
                <a
                  href={SITE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-teal text-white px-6 py-3 text-sm font-bold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Office</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initialForm);
                  }}
                  className="rounded-full border border-sand bg-cream text-navy px-6 py-3 text-sm font-semibold hover:border-gold"
                >
                  New Application
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white border border-sand p-7 sm:p-10 shadow-sm space-y-8"
            >
              <div className="flex items-center gap-3 pb-5 border-b border-sand">
                <div className="w-12 h-12 rounded-2xl bg-gold-pale text-gold flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-navy">
                    Student Admission Form
                  </h2>
                  <p className="text-xs sm:text-sm text-muted">
                    Fields marked with * are required.
                  </p>
                </div>
              </div>

              {/* Section 1: Student Details */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                  Student &amp; Parent Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Student Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.studentName}
                      onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Student Father Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fatherName}
                      onChange={(e) => setForm({ ...form, fatherName: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Student Mother Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.motherName}
                      onChange={(e) => setForm({ ...form, motherName: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Student DOB *
                    </label>
                    <input
                      type="date"
                      required
                      value={form.dob}
                      onChange={(e) => setForm({ ...form, dob: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Gender
                    </label>
                    <select
                      value={form.gender}
                      onChange={(e) => setForm({ ...form, gender: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Father Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.fatherPhone}
                      onChange={(e) => setForm({ ...form, fatherPhone: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Mother Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.motherPhone}
                      onChange={(e) => setForm({ ...form, motherPhone: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Religion
                    </label>
                    <select
                      value={form.religion}
                      onChange={(e) => setForm({ ...form, religion: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    >
                      <option value="">Select Religion</option>
                      {["Hindu", "Muslim", "Sikh", "Christian", "Jain", "Buddh", "Other"].map(
                        (r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    >
                      <option value="">Select Category</option>
                      {["General", "OBC", "SC", "ST", "EWS", "Other"].map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 2: Academic Details */}
              <div className="space-y-4 pt-4 border-t border-sand/70">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                  Academic Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Admission Class *
                    </label>
                    <select
                      required
                      value={form.admissionClass}
                      onChange={(e) => setForm({ ...form, admissionClass: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    >
                      <option value="">Select Class</option>
                      {CLASSES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Stream {showStream ? "(For Class 11th & 12th)" : "(Optional)"}
                    </label>
                    <select
                      value={form.stream}
                      onChange={(e) => setForm({ ...form, stream: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    >
                      <option value="">Select Stream</option>
                      {[
                        "Science (Biology)",
                        "Science (Mathematics)",
                        "Commerce (Economics)",
                        "Commerce (Mathematics)",
                        "Arts",
                      ].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Medium
                    </label>
                    <input
                      type="text"
                      value={form.medium}
                      onChange={(e) => setForm({ ...form, medium: e.target.value })}
                      placeholder="English / Hindi"
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Previous School
                    </label>
                    <input
                      type="text"
                      value={form.previousSchool}
                      onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Previous Class
                    </label>
                    <input
                      type="text"
                      value={form.previousClass}
                      onChange={(e) => setForm({ ...form, previousClass: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Previous Class Percentage
                    </label>
                    <input
                      type="text"
                      value={form.previousPercentage}
                      onChange={(e) =>
                        setForm({ ...form, previousPercentage: e.target.value })
                      }
                      placeholder="e.g. 92%"
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Address
                    </label>
                    <textarea
                      rows={3}
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Full residential address"
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-8 py-3.5 text-sm font-bold hover:bg-gold hover:text-navy-deep transition-all shadow-sm"
                >
                  <span>Submit Admission Form</span>
                  <Send className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setForm(initialForm)}
                  className="rounded-full border border-sand bg-cream text-navy px-6 py-3.5 text-sm font-semibold hover:border-gold transition-colors"
                >
                  Reset
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
