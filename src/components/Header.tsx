"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  contactNavLink,
  navLinks,
  primaryNavLinks,
  schoolLifeLinks,
  site,
} from "@/lib/data";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [schoolLifeOpen, setSchoolLifeOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const isSchoolLifeActive = schoolLifeLinks.some((l) => isActive(l.href));

  useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setSchoolLifeOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-navy text-white/80">
        <div className="container-max flex h-9 flex-wrap items-center justify-between gap-x-6 gap-y-1 text-xs">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`mailto:${site.email}`}
              className="hidden hover:text-white sm:inline"
            >
              {site.email}
            </a>
            <a href={`tel:${site.phone}`} className="hover:text-white">
              {site.phone}
            </a>
            <span className="hidden md:inline">{site.place}, West Bengal</span>
          </div>
          <a
            href={site.facebook}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-marigold hover:underline"
          >
            Facebook updates →
          </a>
        </div>
      </div>

      <div className="border-b border-line bg-paper/95 backdrop-blur">
        <div className="container-max flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy font-display text-lg font-bold text-marigold">
              OPS
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg font-semibold text-ink">
                {site.name}
              </span>
              <span className="text-xs tracking-wide text-muted">
                {site.tagline}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 xl:flex">
            {primaryNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b-2 pb-1 text-sm font-medium transition ${
                  isActive(link.href)
                    ? "border-red text-ink"
                    : "border-transparent text-text/80 hover:text-red"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setSchoolLifeOpen((v) => !v)}
                className={`flex items-center gap-1 border-b-2 pb-1 text-sm font-medium transition ${
                  isSchoolLifeActive
                    ? "border-red text-ink"
                    : "border-transparent text-text/80 hover:text-red"
                }`}
              >
                School Life
                <svg
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  className={`transition-transform ${schoolLifeOpen ? "rotate-180" : ""}`}
                >
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>

              {schoolLifeOpen && (
                <div className="card absolute left-1/2 top-full mt-3 w-56 -translate-x-1/2 overflow-hidden p-2">
                  {schoolLifeLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setSchoolLifeOpen(false)}
                      className={`block rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-paper-2 ${
                        isActive(link.href) ? "text-red" : "text-text/80"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href={contactNavLink.href}
              className={`border-b-2 pb-1 text-sm font-medium transition ${
                isActive(contactNavLink.href)
                  ? "border-red text-ink"
                  : "border-transparent text-text/80 hover:text-red"
              }`}
            >
              {contactNavLink.label}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/admission"
              className="btn btn-marigold hidden sm:inline-flex"
            >
              Admissions Open
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink xl:hidden"
              aria-label="Menu"
            >
              <span className="sr-only">Menu</span>
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
                <path
                  d="M0 1H18M0 7H18M0 13H18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-b border-line bg-paper xl:hidden">
          <nav className="container-max flex flex-col py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`border-b border-rule py-3 text-sm font-medium last:border-none ${
                  isActive(link.href) ? "text-red" : "text-text/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
