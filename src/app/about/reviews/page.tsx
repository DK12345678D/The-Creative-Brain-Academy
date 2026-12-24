"use client";

import { useState, type FormEvent } from "react";
import { Star, CheckCircle2, Quote, Send } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ALUMNI } from "@/data/alumni";
import { PARENT_REVIEWS } from "@/data/liveContent";
import { SmartAvatar } from "@/components/SmartAvatar";

interface ReviewItem {
  name: string;
  role: string;
  rating: number;
  message: string;
}

export default function ReviewsPage() {
  const [rating, setRating] = useState(5);
  const [form, setForm] = useState({ name: "", role: "Parent", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [customReviews, setCustomReviews] = useState<ReviewItem[]>([]);

  const featuredQuotes = ALUMNI.filter((a) => a.quote).slice(0, 6);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCustomReviews((prev) => [{ ...form, rating }, ...prev]);
    setSubmitted(true);
    setForm({ name: "", role: "Parent", message: "" });
  };

  return (
    <>
      <PageHero
        eyebrow="Voices of CBA"
        title="Give Your Reviews"
        description="Share your experience with The Creative Brain Academy and read reflections from our alumni family."
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Review" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Review Form */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-sand p-8 shadow-sm lg:sticky lg:top-32">
              <h2 className="font-serif text-2xl font-semibold text-navy mb-2">
                Share Your Feedback
              </h2>
              <p className="text-sm text-muted mb-6">
                Your feedback helps us continuously improve for every child.
              </p>

              {submitted && (
                <div className="mb-5 rounded-xl bg-teal-pale border border-teal/20 p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-navy">
                    Thank you for your review! It has been added to the page preview below.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                    Your Rating
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          className={`w-7 h-7 transition-colors ${
                            star <= rating ? "fill-gold text-gold" : "text-sand"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                    You are a
                  </label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white"
                  >
                    <option value="Parent">Parent</option>
                    <option value="Student">Student</option>
                    <option value="Alumni">Alumni</option>
                    <option value="Visitor">Visitor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                    Your Review *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write about your experience with CBA..."
                    className="w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3 text-sm focus:border-gold focus:bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-navy text-white px-6 py-3.5 text-sm font-bold hover:bg-gold hover:text-navy-deep transition-colors"
                >
                  <span>Submit</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Testimonials List */}
          <div className="lg:col-span-7 space-y-5">
            {PARENT_REVIEWS.map((rev) => (
              <article
                key={rev.name}
                className="rounded-2xl bg-navy text-white p-7 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Quote className="w-7 h-7 text-gold-light/70" />
                  <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-gold/20 text-gold-light">
                    Parent Review
                  </span>
                </div>
                <p className="font-serif italic text-lg sm:text-xl text-white leading-relaxed">
                  &ldquo;{rev.message}&rdquo;
                </p>
                <p className="mt-4 text-sm font-bold text-gold-light">— {rev.name}</p>
              </article>
            ))}

            {customReviews.map((rev, idx) => (
              <article
                key={`custom-${idx}`}
                className="rounded-2xl bg-gold-pale/60 border border-gold/40 p-6"
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: rev.rating }).map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                  <span className="ml-2 text-xs font-semibold text-gold uppercase">New Review</span>
                </div>
                <p className="text-base text-ink leading-relaxed">&ldquo;{rev.message}&rdquo;</p>
                <p className="mt-4 text-sm font-bold text-navy">
                  {rev.name} <span className="text-muted font-normal">· {rev.role}</span>
                </p>
              </article>
            ))}

            {featuredQuotes.map((member) => (
              <article
                key={member.name}
                className="rounded-2xl bg-white border border-sand p-6 shadow-sm"
              >
                <Quote className="w-7 h-7 text-gold/50 mb-3" />
                <p className="font-serif italic text-base sm:text-lg text-navy leading-relaxed">
                  &ldquo;{member.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full overflow-hidden border border-sand shrink-0">
                    <SmartAvatar
                      src={member.image}
                      name={member.name}
                      fallbackClassName="w-full h-full text-sm font-serif font-semibold"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy">{member.name}</p>
                    <p className="text-xs text-muted">
                      {member.institution}
                      {member.location ? ` · ${member.location}` : ""}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
