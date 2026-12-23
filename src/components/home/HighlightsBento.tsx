import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Compass,
  Building2,
  Images,
  Trophy,
  Users,
} from "lucide-react";

const EXPLORE_CARDS = [
  {
    label: "Our History",
    href: "/about/history",
    icon: BookOpen,
    description: "Founded in 2007, shaping excellence across Rajsamand & Nathdwara.",
  },
  {
    label: "Our Vision and Mission",
    href: "/about/vision-mission",
    icon: Compass,
    description: "Preparing confident, creative, self-reliant, technology-ready leaders.",
  },
  {
    label: "Infrastructure",
    href: "/facilities/infrastructure",
    icon: Building2,
    description: "3-acre eco-friendly campus & 7 acres of dedicated playgrounds.",
  },
  {
    label: "School Calendar",
    href: "/academics/calendar",
    icon: Calendar,
    description: "Download the latest 2025-26 academic schedule & holidays.",
  },
  {
    label: "School Gallery",
    href: "/gallery/photos",
    icon: Images,
    description: "Browse 51 albums of events, festivals, sports & achievements.",
  },
  {
    label: "Our Dedicated and Devoted Faculties",
    href: "/about/faculty",
    icon: Users,
    description: "Meet our committed educators guiding every student personally.",
  },
];

const RESULT_CLASSES = [
  { label: "5th Class", href: "/results?class=5th" },
  { label: "8th Class", href: "/results?class=8th" },
  { label: "10th Class", href: "/results?class=10th" },
  { label: "12th Class", href: "/results?class=12th" },
];

export function HighlightsBento() {
  return (
    <section className="py-20 sm:py-24 bg-ivory bg-paper-grid">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: About Intro + Remarkable Results Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* About Bento Feature */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-sand p-8 sm:p-10 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-3">
                About Us
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-[1.15]">
                Where curiosity meets{" "}
                <span className="italic font-normal text-teal">character &amp; excellence</span>
              </h2>
              <p className="mt-4 text-muted text-base leading-relaxed max-w-2xl">
                Our school focuses on individual learning abilities. Here every child is provided with opportunities to achieve academic success and to develop into confident and independent adults ready to face the challenge of this world.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-sand/80 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-gold-pale text-navy text-xs font-semibold">
                  ISO 9001:2015
                </span>
                <span className="px-3 py-1 rounded-full bg-teal-pale text-teal text-xs font-semibold">
                  Est. 2007
                </span>
                <span className="px-3 py-1 rounded-full bg-cream text-navy text-xs font-semibold">
                  CBSE Affiliated
                </span>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-gold transition-colors"
              >
                <span>Read About CBA</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Remarkable Results Card */}
          <div className="lg:col-span-5 rounded-3xl bg-navy text-white p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-gold/20 blur-2xl pointer-events-none" />
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-gold/20 border border-gold/30 flex items-center justify-center text-gold-light mb-5">
                <Trophy className="w-6 h-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light mb-2">
                Academic Track Record
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Our Remarkable Results
              </h3>
              <p className="text-white/75 text-sm mt-2 leading-relaxed">
                Explore over a decade of verified board results and toppers across Classes 5th, 8th, 10th, and 12th.
              </p>
            </div>

            <div className="relative mt-7 grid grid-cols-2 gap-2.5">
              {RESULT_CLASSES.map((rc) => (
                <Link
                  key={rc.label}
                  href={rc.href}
                  className="group rounded-xl bg-white/10 hover:bg-gold hover:text-navy-deep border border-white/15 px-4 py-3 text-sm font-semibold flex items-center justify-between transition-all"
                >
                  <span>{rc.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Lower Bento Grid of All Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXPLORE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                href={card.href}
                className="group rounded-2xl bg-white border border-sand p-6 hover:border-gold hover:shadow-lg hover:shadow-navy/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-cream group-hover:bg-gold-pale text-navy group-hover:text-gold flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-sand group-hover:text-gold transition-colors shrink-0" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-navy group-hover:text-gold transition-colors leading-snug">
                    {card.label}
                  </h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
