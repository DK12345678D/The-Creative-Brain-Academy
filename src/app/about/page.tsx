import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ABOUT_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
};

const SUB_LINKS = [
  { label: "Our History", href: "/about/history", desc: "Founded in 2007 — our philosophy & journey" },
  { label: "Vision & Mission", href: "/about/vision-mission", desc: "Guiding principles & future-ready focus" },
  { label: "Director's Message", href: "/about/director-message", desc: "Mr. Shiv Hari Sharma" },
  { label: "Principal's Message", href: "/about/principal-message", desc: "Mrs. Sheetal Gurjar" },
  { label: "Faculty", href: "/about/faculty", desc: "42 dedicated educator showcase slides" },
  { label: "Alumni", href: "/about/alumni", desc: "61+ accomplished alumni across India & abroad" },
  { label: "Reviews", href: "/about/reviews", desc: "Share your feedback with CBA" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About The Academy"
        title="About Us"
        description="Focused on individual learning abilities, nurturing confident, compassionate, and independent citizens since 2007."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="rounded-3xl bg-white border border-sand p-8 sm:p-12 shadow-sm">
            <p className="font-serif text-xl sm:text-2xl leading-relaxed text-navy">
              {ABOUT_CONTENT.overview.text}
            </p>
          </div>

          <PhotoGrid
            columns={2}
            images={ABOUT_CONTENT.overview.images.map((src, i) => ({
              src,
              caption: i === 0 ? "The Creative Brain Academy Campus" : "Campus Environment",
            }))}
          />

          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-6">
              Explore More About CBA
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SUB_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-2xl bg-white border border-sand hover:border-gold p-6 transition-all flex items-start justify-between gap-4"
                >
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy group-hover:text-gold transition-colors">
                      {item.label}
                    </h3>
                    <p className="text-sm text-muted mt-1">{item.desc}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-sand group-hover:text-gold shrink-0 mt-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
