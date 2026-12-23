"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle2, Globe } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_INFO } from "@/data/site";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        description="Visit our campus just 10 minutes from Nathdwara and 15 minutes from Rajsamand, or send us a message below."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl bg-white border border-sand p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-gold-pale text-gold flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-lg font-semibold text-navy">Address</h2>
              <p className="text-sm text-muted mt-1.5 leading-relaxed">{SITE_INFO.address}</p>
            </div>

            <div className="rounded-2xl bg-white border border-sand p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-teal-pale text-teal flex items-center justify-center mb-4">
                <Phone className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-lg font-semibold text-navy">Phone</h2>
              <div className="mt-1.5 space-y-1">
                {SITE_INFO.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:+91${p}`}
                    className="block text-sm font-semibold text-navy hover:text-gold transition-colors"
                  >
                    +91 {p}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-sand p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-gold-pale text-gold flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-lg font-semibold text-navy">Email</h2>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="block text-sm font-semibold text-navy hover:text-gold transition-colors mt-1.5 break-all"
              >
                {SITE_INFO.email}
              </a>
            </div>

            <div className="rounded-2xl bg-white border border-sand p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-teal-pale text-teal flex items-center justify-center mb-4">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-lg font-semibold text-navy">Online</h2>
              <p className="text-sm text-muted mt-1.5">{SITE_INFO.websiteUrl}</p>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal hover:text-navy mt-2"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Form + Google Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 rounded-3xl bg-white border border-sand p-8 sm:p-10 shadow-sm">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-2">
                Send a Message
              </h2>
              <p className="text-sm text-muted mb-7">
                Fill in the form below to reach the school administration.
              </p>

              {submitted ? (
                <div className="rounded-2xl bg-teal-pale border border-teal/20 p-8 text-center">
                  <CheckCircle2 className="w-12 h-12 text-teal mx-auto mb-3" />
                  <h3 className="font-serif text-2xl font-semibold text-navy">Message Sent!</h3>
                  <p className="text-sm text-muted mt-2">
                    Thank you, {form.name || "Parent"}. For urgent queries, call us at {SITE_INFO.primaryPhone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", phone: "", message: "" });
                    }}
                    className="mt-5 rounded-full bg-navy text-white px-6 py-2.5 text-sm font-semibold hover:bg-gold hover:text-navy-deep transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white resize-none"
                    />
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-navy text-white px-7 py-3 text-sm font-bold hover:bg-gold hover:text-navy-deep transition-colors"
                    >
                      <span>Send Now</span>
                      <Send className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ name: "", email: "", phone: "", message: "" })}
                      className="rounded-full border border-sand bg-cream text-navy px-6 py-3 text-sm font-semibold hover:border-gold transition-colors"
                    >
                      Reset
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-sand bg-cream shadow-sm min-h-[420px]">
              <iframe
                src={SITE_INFO.mapEmbedUrl}
                title="The Creative Brain Academy Location Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[420px] border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
