"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Globe, CheckCircle2, Send, Quote, ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { PARENT_REVIEWS } from "@/data/liveContent";

export function EnquirySection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="enquire" className="py-20 sm:py-24 bg-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Real Parent Reviews Strip */}
        {PARENT_REVIEWS.length > 0 && (
          <div className="rounded-3xl bg-gold-pale/65 border border-gold/35 p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-12 h-12 rounded-2xl bg-gold/20 text-gold flex items-center justify-center shrink-0">
                <Quote className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-1.5">
                  Reviews
                </p>
                {PARENT_REVIEWS.map((rev) => (
                  <div key={rev.name}>
                    <p className="font-serif italic text-lg sm:text-xl text-navy leading-relaxed">
                      &ldquo;{rev.message}&rdquo;
                    </p>
                    <p className="text-sm font-bold text-teal mt-2">— {rev.name}</p>
                  </div>
                ))}
              </div>
            </div>
            <Link
              href="/about/reviews"
              className="inline-flex items-center gap-2 rounded-full bg-navy text-white hover:bg-gold hover:text-navy-deep px-6 py-3 text-sm font-bold transition-colors shrink-0 self-start md:self-center"
            >
              <span>Give Your Review</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Enquiry Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-sand p-8 sm:p-10 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-2">
              Admissions &amp; Information
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy mb-2">
              Enquire Now
            </h2>
            <p className="text-sm text-muted mb-7">
              Have a question about admissions, classes, transport, or campus visits? Leave your details and our team will reach out.
            </p>

            {submitted ? (
              <div className="rounded-2xl bg-teal-pale border border-teal/20 p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-teal mx-auto mb-3" />
                <h3 className="font-serif text-2xl font-semibold text-navy">
                  Thank you, {form.name || "Parent"}!
                </h3>
                <p className="text-sm text-muted mt-2 max-w-md mx-auto">
                  Your enquiry has been recorded locally in this frontend demo. For immediate assistance, please call{" "}
                  <a href={`tel:+91${SITE_INFO.primaryPhone}`} className="font-bold text-navy underline">
                    {SITE_INFO.primaryPhone}
                  </a>{" "}
                  or reach us on WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-6 rounded-full bg-navy text-white px-6 py-2.5 text-sm font-semibold hover:bg-gold hover:text-navy-deep transition-colors"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="YOURNAME...*"
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="YOUR EMAIL..."
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="SUBJECT...*"
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                    Your Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="YOUR MESSAGE..."
                    className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:bg-white transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-navy text-white px-8 py-3.5 text-sm font-bold hover:bg-gold hover:text-navy-deep transition-all shadow-sm"
                >
                  <span>Submit</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Contact Details Panel */}
          <div className="lg:col-span-5 rounded-3xl bg-navy text-white p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-gold/15 blur-3xl pointer-events-none" />
            <div className="relative space-y-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light mb-2">
                  Reach Us Directly
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                  Campus Contact Details
                </h3>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-gold-light shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/60 font-semibold">
                      Phone Number
                    </p>
                    <a
                      href={`tel:+91${SITE_INFO.primaryPhone}`}
                      className="text-lg font-semibold text-white hover:text-gold-light transition-colors"
                    >
                      {SITE_INFO.primaryPhone}
                    </a>
                    <p className="text-sm text-white/70">Also: {SITE_INFO.phones[1]}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-gold-light shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/60 font-semibold">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="text-base sm:text-lg font-semibold text-white hover:text-gold-light transition-colors break-all"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-gold-light shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/60 font-semibold">
                      Street Address
                    </p>
                    <p className="text-sm sm:text-base text-white/90 leading-relaxed mt-0.5">
                      Address- {SITE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-gold-light shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/60 font-semibold">
                      Website URL
                    </p>
                    <p className="text-base font-semibold text-white mt-0.5">
                      {SITE_INFO.websiteUrl}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mt-8 pt-6 border-t border-white/15">
              <p className="text-xs text-white/65">
                Located just <span className="text-white font-semibold">10 minutes from Nathdwara</span> and{" "}
                <span className="text-white font-semibold">15 minutes from Rajsamand</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
