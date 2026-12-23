"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  ArrowUpRight,
  Sparkles,
  FileText,
} from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href?: string, children?: { href: string }[]) => {
    if (href) {
      if (href === "/") return pathname === "/";
      return pathname.startsWith(href);
    }
    if (children) {
      return children.some((c) => !c.href.startsWith("http") && pathname.startsWith(c.href));
    }
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-navy-deep text-white/90 text-xs border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-gold-light font-medium truncate">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">ISO 9001:2015 Certified · Est. {SITE_INFO.founded} · Rajsamand</span>
            </span>
            <a
              href={`tel:+91${SITE_INFO.primaryPhone}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-gold-light transition-colors"
            >
              <Phone className="w-3 h-3" />
              <span>+91 {SITE_INFO.phones.join(" / ")}</span>
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-gold-light transition-colors"
            >
              <Mail className="w-3 h-3" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href={SITE_INFO.feeStructurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 hover:text-gold-light transition-colors"
            >
              <FileText className="w-3 h-3" />
              <span>Fee Structure</span>
            </a>
            <Link
              href="/mandatory-disclosure"
              className="hidden sm:inline-flex hover:text-gold-light transition-colors"
            >
              CBSE Disclosure
            </Link>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-1 font-semibold text-gold-light hover:text-white transition-colors"
            >
              <span>Admission Open</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-sand"
            : "bg-ivory/95 backdrop-blur-sm border-sand/70"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-12 h-12 rounded-xl bg-white border border-sand p-1.5 shadow-sm flex items-center justify-center group-hover:border-gold transition-colors">
              <img
                src={SITE_INFO.logo}
                alt={`${SITE_INFO.name} logo`}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-serif text-lg sm:text-xl font-semibold text-navy tracking-tight">
                The Creative Brain Academy
              </span>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-muted font-medium">
                Senior Secondary School · Rajsamand
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href, item.children);
              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href || "/"}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "text-navy bg-cream"
                        : "text-ink/80 hover:text-navy hover:bg-cream/70"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openDropdown === item.label;
              const isFacilities = item.label === "Facilities";

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      active || isOpen
                        ? "text-navy bg-cream"
                        : "text-ink/80 hover:text-navy hover:bg-cream/70"
                    }`}
                    aria-expanded={isOpen}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-gold" : "text-muted"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      className={`absolute top-full pt-2 left-1/2 -translate-x-1/2 z-50 ${
                        isFacilities ? "w-[560px]" : "w-72"
                      }`}
                    >
                      <div className="rounded-2xl bg-white border border-sand shadow-xl shadow-navy/10 p-2.5">
                        <div
                          className={
                            isFacilities ? "grid grid-cols-2 gap-1" : "flex flex-col gap-0.5"
                          }
                        >
                          {item.children.map((sub) =>
                            sub.external ? (
                              <a
                                key={sub.label}
                                href={sub.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col rounded-xl px-3.5 py-2.5 hover:bg-cream transition-colors group"
                              >
                                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-gold transition-colors">
                                  {sub.label}
                                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                                </span>
                                {sub.description && (
                                  <span className="text-xs text-muted mt-0.5">{sub.description}</span>
                                )}
                              </a>
                            ) : (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className={`flex flex-col rounded-xl px-3.5 py-2.5 transition-colors group ${
                                  pathname === sub.href ? "bg-gold-pale/70" : "hover:bg-cream"
                                }`}
                              >
                                <span className="text-sm font-semibold text-navy group-hover:text-gold transition-colors">
                                  {sub.label}
                                </span>
                                {sub.description && (
                                  <span className="text-xs text-muted mt-0.5">{sub.description}</span>
                                )}
                              </Link>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/admissions"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-navy text-white px-5 py-2.5 text-sm font-semibold hover:bg-gold hover:text-navy-deep transition-all duration-200 shadow-sm"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-sand bg-white text-navy hover:border-gold transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[116px] bottom-0 z-40 bg-ivory overflow-y-auto border-t border-sand">
          <div className="px-4 py-6 space-y-2 max-w-2xl mx-auto">
            {NAV_ITEMS.map((item) => {
              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href || "/"}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      pathname === item.href
                        ? "bg-navy text-white"
                        : "bg-white border border-sand/80 text-navy hover:bg-cream"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }
              const expanded = mobileExpanded === item.label;
              return (
                <div
                  key={item.label}
                  className="rounded-xl bg-white border border-sand/80 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(expanded ? null : item.label)}
                    className="w-full flex items-center justify-between px-4 py-3 text-base font-semibold text-navy"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-gold transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="px-2 pb-3 space-y-1 border-t border-sand/60 pt-2">
                      {item.children.map((sub) =>
                        sub.external ? (
                          <a
                            key={sub.label}
                            href={sub.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium text-ink hover:bg-cream"
                          >
                            <span>{sub.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                          </a>
                        ) : (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2 rounded-lg text-sm font-medium text-ink hover:bg-cream"
                          >
                            {sub.label}
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href="/admissions"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-gold text-navy-deep px-5 py-3 text-sm font-bold"
              >
                <span>Admission Open</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:+91${SITE_INFO.primaryPhone}`}
                className="flex items-center justify-center gap-2 rounded-full bg-navy text-white px-5 py-3 text-sm font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>Call {SITE_INFO.primaryPhone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
