import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { LEADERSHIP } from "@/data/site";
import { SmartAvatar } from "@/components/SmartAvatar";

export function LeadershipDesk() {
  const leaders = [
    {
      ...LEADERSHIP.director,
      href: "/about/director-message",
    },
    {
      ...LEADERSHIP.principal,
      href: "/about/principal-message",
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-cream border-y border-sand">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-3">
            Leadership
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-navy tracking-tight">
            From the desk of{" "}
            <span className="italic font-normal text-gold">Director Sir</span> and{" "}
            <span className="italic font-normal text-teal">Principal Mam</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {leaders.map((leader, idx) => (
            <article
              key={leader.name}
              className="rounded-3xl bg-white border border-sand overflow-hidden shadow-sm hover:shadow-xl hover:shadow-navy/8 transition-all duration-300 flex flex-col sm:flex-row"
            >
              {/* Portrait */}
              <div className="sm:w-2/5 relative bg-navy shrink-0 min-h-[280px] sm:min-h-full overflow-hidden">
                <SmartAvatar
                  src={leader.image}
                  name={leader.name}
                  className="w-full h-full object-cover object-top"
                  fallbackClassName="w-full h-full min-h-[280px] text-5xl font-serif font-semibold"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent sm:hidden" />
                <div className="absolute bottom-4 left-4 right-4 sm:hidden text-white">
                  <p className="font-serif text-xl font-semibold">{leader.name}</p>
                  <p className="text-xs uppercase tracking-[0.16em] text-gold-light font-semibold">
                    ({leader.role})
                  </p>
                </div>
              </div>

              {/* Message */}
              <div className="sm:w-3/5 p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <Quote
                    className={`w-8 h-8 mb-4 ${
                      idx === 0 ? "text-gold/60" : "text-teal/60"
                    }`}
                  />
                  <p className="font-serif italic text-base sm:text-[17px] leading-relaxed text-ink">
                    &ldquo;{leader.shortQuote}&rdquo;
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-sand flex items-end justify-between gap-4">
                  <div className="hidden sm:block">
                    <h3 className="font-serif text-xl font-semibold text-navy">
                      {leader.name}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.16em] text-gold font-bold mt-0.5">
                      ({leader.role})
                    </p>
                  </div>
                  <Link
                    href={leader.href}
                    className="inline-flex items-center gap-1.5 rounded-full bg-cream hover:bg-navy hover:text-white text-navy px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                  >
                    <span>Read more</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
