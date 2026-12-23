import Link from "next/link";
import { ArrowUpRight, Play, Award, Users, Trees, GraduationCap } from "lucide-react";
import { SITE_INFO } from "@/data/site";

const STATS = [
  { icon: Award, value: "2007", label: "Established Year" },
  { icon: Users, value: "61+", label: "Featured Alumni" },
  { icon: Trees, value: "10 Acres", label: "Campus & Playgrounds" },
  { icon: GraduationCap, value: "CBSE", label: "Sen. Sec. School" },
];

export function HeroSection() {
  return (
    <section className="relative bg-navy-deep text-white overflow-hidden">
      {/* Background Video with Campus Poster */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={SITE_INFO.campusPoster}
          className="w-full h-full object-cover opacity-55 scale-[1.01]"
        >
          <source src={SITE_INFO.heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy-deep/65 to-navy-deep/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/45 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 lg:pt-28 pb-12 sm:pb-16">
        <div className="max-w-3xl">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy-deep/60 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-medium text-gold-light mb-6">
            <span className="w-2 h-2 rounded-full bg-gold-light animate-pulse" />
            <span>{SITE_INFO.subtitle}</span>
          </div>

          {/* Display Title */}
          <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.22em] text-white/80 mb-3">
            Welcome,
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight leading-[1.06] text-white">
            The Creative Brain{" "}
            <span className="italic text-gold-light font-normal">Academy</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-xl text-white/85 leading-relaxed max-w-2xl">
            {SITE_INFO.tagline}
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#enquire"
              className="inline-flex items-center gap-2 rounded-full bg-gold text-navy-deep px-7 py-3.5 text-sm sm:text-base font-bold hover:bg-gold-light transition-all shadow-lg shadow-black/25"
            >
              <span>ENQUIRE NOW!</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white px-7 py-3.5 text-sm sm:text-base font-semibold hover:bg-white hover:text-navy-deep transition-all"
            >
              <span>ADMISSION OPEN</span>
            </Link>
            <a
              href="#campus-film"
              className="inline-flex items-center gap-2.5 text-sm font-semibold text-white/90 hover:text-gold-light transition-colors pl-1"
            >
              <span className="w-10 h-10 rounded-full border border-white/35 bg-white/10 flex items-center justify-center">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </span>
              <span>Watch Campus Film</span>
            </a>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-14 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-5 py-4 sm:py-5 flex items-center gap-4 hover:bg-white/15 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-gold/20 border border-gold/30 flex items-center justify-center text-gold-light shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-serif text-xl sm:text-2xl font-semibold text-white leading-none">
                    {stat.value}
                  </p>
                  <p className="text-xs text-white/75 mt-1.5 font-medium">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
