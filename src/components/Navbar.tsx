"use client";

import { useState, useEffect, useRef } from "react";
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
  const navRef = useRef<HTMLElement | null>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href?: string, children?: { href: string }[]) => {
    if (href) {
      if (href === "/") return pathname === "/";
      return pathname === href || pathname.startsWith(`${href}/`);
    }
    if (children) {
      return children.some(
        (c) =>
          !c.href.startsWith("http") &&
          (pathname === c.href || pathname.startsWith(`${c.href}/`))
      );
    }
    return false;
  };

  return (
    <header ref={navRef} className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar (36px) */}
      <div className="bg-navy-deep text-white/90 text-xs border-b border-white/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-gold-light font-medium whitespace-nowrap truncate">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">ISO 9001:2015 · Est. {SITE_INFO.founded}</span>
              <span className="hidden sm:inline">
                ISO 9001:2015 Certified · Est. {SITE_INFO.founded} · Rajsamand
              </span>
            </span>
            <a
              href={`tel:+91${SITE_INFO.primaryPhone}`}
              className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap hover:text-gold-light transition-colors"
            >
              <Phone className="w-3 h-3 shrink-0" />
              <span>+91 {SITE_INFO.primaryPhone}</span>
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap hover:text-gold-light transition-colors"
            >
              <Mail className="w-3 h-3 shrink-0" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/academics/fee-structure"
              className="hidden sm:inline-flex items-center gap-1 whitespace-nowrap hover:text-gold-light transition-colors"
            >
              <FileText className="w-3 h-3 shrink-0" />
              <span>Fee Structure</span>
            </Link>
            <Link
              href="/mandatory-disclosure"
              className="hidden lg:inline-flex whitespace-nowrap hover:text-gold-light transition-colors"
            >
              CBSE Disclosure
            </Link>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-1 font-semibold text-gold-light hover:text-white whitespace-nowrap transition-colors"
            >
              <span>Admission Open</span>
              <ArrowUpRight className="w-3 h-3 shrink-0" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar (76px) */}
      <div
        className={`w-full transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-sand"
            : "bg-ivory/95 backdrop-blur-sm border-sand/70"
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group min-w-0">
            <div className="w-11 h-11 rounded-xl bg-white border border-sand p-1 shadow-sm flex items-center justify-center shrink-0 group-hover:border-gold transition-colors">
              <img
                src={SITE_INFO.logo}
                alt={`${SITE_INFO.name} logo`}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight min-w-0">
              <span className="block font-serif text-[15px] sm:text-[17px] lg:text-[18px] font-semibold text-navy tracking-tight whitespace-nowrap truncate">
                {SITE_INFO.name}
              </span>
              <span className="block text-[10px] sm:text-[10.5px] uppercase tracking-[0.14em] text-muted font-medium whitespace-nowrap truncate">
                Sen. Sec. School · Rajsamand
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-0.5 shrink-0"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href, item.children);
              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href || "/"}
                    className={`px-2.5 py-2 rounded-lg text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                      active
                        ? "text-navy bg-cream font-semibold"
                        : "text-ink/80 hover:text-navy hover:bg-cream/70"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openDropdown === item.label;
              const isFacilities = item.label === "Facilities";
              const alignRight = item.label === "Gallery";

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
                    className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-[13.5px] font-medium whitespace-nowrap transition-colors ${
                      active || isOpen
                        ? "text-navy bg-cream font-semibold"
                        : "text-ink/80 hover:text-navy hover:bg-cream/70"
                    }`}
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-gold" : "text-muted"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      className={`absolute top-full pt-2 z-50 ${
                        isFacilities
                          ? "w-[540px] left-1/2 -translate-x-1/2"
                          : alignRight
                          ? "w-64 right-0"
                          : "w-72 left-0"
                      }`}
                    >
                      <div className="rounded-2xl bg-white border border-sand shadow-xl shadow-navy/10 p-2.5 max-h-[75vh] overflow-y-auto">
                        <div
                          className={
                            isFacilities
                              ? "grid grid-cols-2 gap-1"
                              : "flex flex-col gap-0.5"
                          }
                        >
                          {item.children.map((sub) =>
                            sub.external ? (
                              <a
                                key={sub.label}
                                href={sub.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                role="menuitem"
                                className="flex flex-col rounded-xl px-3.5 py-2.5 hover:bg-cream transition-colors group"
                              >
                                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-gold transition-colors">
                                  {sub.label}
                                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
                                </span>
                                {sub.description && (
                                  <span className="text-xs text-muted mt-0.5">
                                    {sub.description}
                                  </span>
                                )}
                              </a>
                            ) : (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className={`flex flex-col rounded-xl px-3.5 py-2.5 transition-colors group ${
                                  pathname === sub.href
                                    ? "bg-gold-pale/80"
                                    : "hover:bg-cream"
                                }`}
                              >
                                <span className="text-sm font-semibold text-navy group-hover:text-gold transition-colors">
                                  {sub.label}
                                </span>
                                {sub.description && (
                                  <span className="text-xs text-muted mt-0.5">
                                    {sub.description}
                                  </span>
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
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-navy text-white px-4 py-2.5 text-[13px] font-semibold whitespace-nowrap hover:bg-gold hover:text-navy-deep transition-all duration-200 shadow-sm"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-sand bg-white text-navy hover:border-gold transition-colors shrink-0"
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
        <div className="xl:hidden fixed inset-x-0 top-[114px] bottom-0 z-40 bg-ivory overflow-y-auto border-t border-sand">
          <div className="px-4 py-5 space-y-2 max-w-2xl mx-auto pb-16">
            {NAV_ITEMS.map((item) => {
              if (!item.children) {
                return (
                  <Link
                    key={item.label}
                    href={item.href || "/"}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-[15px] font-semibold transition-colors ${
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
                    className="w-full flex items-center justify-between px-4 py-3 text-[15px] font-semibold text-navy"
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
                            className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                              pathname === sub.href
                                ? "bg-gold-pale text-navy font-semibold"
                                : "text-ink hover:bg-cream"
                            }`}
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
