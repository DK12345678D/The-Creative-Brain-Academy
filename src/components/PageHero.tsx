import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs: Breadcrumb[];
}

export function PageHero({ eyebrow, title, description, breadcrumbs }: PageHeroProps) {
  return (
    <section className="relative bg-navy-deep text-white overflow-hidden">
      <div className="absolute inset-0 bg-editorial-grid opacity-70 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gold/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <nav className="flex flex-wrap items-center gap-1.5 text-xs text-white/65 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-gold-light transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-white/40" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-gold-light transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gold-light font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light mb-3">
          {eyebrow}
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-white max-w-4xl leading-[1.12]">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
