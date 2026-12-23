import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/site";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-editorial-grid pointer-events-none opacity-60" />
      <div className="absolute -top-32 right-0 w-96 h-96 rounded-full bg-gold/10 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top CTA strip inside footer */}
        <div className="rounded-3xl bg-white/5 border border-white/10 p-8 sm:p-10 mb-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light mb-2">
              {SITE_INFO.subtitle}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Begin your child&apos;s journey at {SITE_INFO.name}
            </h2>
            <p className="text-white/70 text-sm mt-2 max-w-xl">
              {SITE_INFO.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-full bg-gold text-navy-deep px-6 py-3 text-sm font-bold hover:bg-gold-light transition-colors"
            >
              <span>Admission Open</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 text-white px-6 py-3 text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              <span>Enquire Now</span>
            </Link>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={SITE_INFO.logo}
                  alt={SITE_INFO.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="block font-serif text-xl font-semibold text-white">
                  {SITE_INFO.name}
                </span>
                <span className="block text-xs text-white/60">
                  Founded {SITE_INFO.founded} · CBSE Affiliation {SITE_INFO.cbseAffiliation}
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              A Brand of quality education in Rajsamand & Nathdwara region, fostering academic excellence, discipline, sports, and multidimensional growth since 2007.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold hover:text-navy-deep flex items-center justify-center transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold hover:text-navy-deep flex items-center justify-center transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold hover:text-navy-deep flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold-light mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/about/history" className="hover:text-white transition-colors">Our History</Link></li>
              <li><Link href="/about/vision-mission" className="hover:text-white transition-colors">Vision &amp; Mission</Link></li>
              <li><Link href="/about/faculty" className="hover:text-white transition-colors">Faculty</Link></li>
              <li><Link href="/about/alumni" className="hover:text-white transition-colors">Our Alumni</Link></li>
              <li><Link href="/about/reviews" className="hover:text-white transition-colors">Give Your Review&apos;s</Link></li>
            </ul>
          </div>

          {/* Academics & Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold-light mb-4">
              Academics &amp; Campus
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link href="/academics/courses" className="hover:text-white transition-colors">Academic Courses</Link></li>
              <li><Link href="/academics/curriculum" className="hover:text-white transition-colors">Our Curriculum</Link></li>
              <li><Link href="/academics/suggestions-to-parents" className="hover:text-white transition-colors">Suggestions to Parents</Link></li>
              <li><Link href="/facilities/infrastructure" className="hover:text-white transition-colors">Infrastructure &amp; Playgrounds</Link></li>
              <li><Link href="/results" className="hover:text-white transition-colors">Board Results</Link></li>
              <li><Link href="/mandatory-disclosure" className="hover:text-white transition-colors">Mandatory Disclosure</Link></li>
              <li><Link href="/gallery/photos" className="hover:text-white transition-colors">Photo &amp; Video Gallery</Link></li>
              <li>
                <a
                  href={SITE_INFO.feeStructurePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Fee Structure <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Address */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold-light mb-4">
              Contact Address
            </h3>
            <ul className="space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-light shrink-0 mt-1" />
                <span>
                  <strong className="text-white block mb-0.5">{SITE_INFO.name}</strong>
                  Address- {SITE_INFO.address}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  {SITE_INFO.phones.map((p) => (
                    <a key={p} href={`tel:+91${p}`} className="block hover:text-white transition-colors">
                      {p}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-light shrink-0" />
                <a href={`mailto:${SITE_INFO.email}`} className="hover:text-white transition-colors">
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>{SITE_INFO.copyright} Designed by SIMPTION.COM</p>
          <p>{SITE_INFO.websiteUrl}</p>
        </div>
      </div>
    </footer>
  );
}
