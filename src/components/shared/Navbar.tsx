"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ArrowRight } from "lucide-react";
import { businessConfig } from "@/config/business";
import { navGroups, primaryLinks } from "@/config/navigation";

const { identity, contact, hours } = businessConfig;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Only the home page has a dark hero for a transparent bar to sit on.
  // Elsewhere the bar must be solid from the first pixel or links vanish.
  const isHome = pathname === "/";
  const solid = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on navigation.
  useEffect(() => setMenuOpen(false), [pathname]);

  // Lock scroll, close on Escape, and move focus into the panel when open.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          solid ? "glass-nav shadow-soft" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link
              href="/"
              className="flex items-center"
              aria-label={`${identity.name} — home`}
            >
              <span className="text-xl md:text-2xl font-extrabold tracking-tight text-white">
                {identity.shortName}
                <span className="text-brand">.</span>
              </span>
            </Link>

            {/* A few high-intent links inline on wide screens; everything
                else lives behind the menu button. */}
            <div className="hidden xl:flex items-center gap-8">
              {primaryLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative text-sm font-medium transition-colors hover:text-brand ${
                      active ? "text-brand" : "text-white/85"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-brand"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={contact.phone.href}
                className="hidden sm:flex items-center gap-2 bg-emergency text-white px-4 py-2 rounded-full text-sm font-semibold animate-emergency-pulse hover:brightness-110 transition"
              >
                <Phone className="w-4 h-4" />
                {hours.emergencyAvailable ? "24/7 Emergency" : "Call now"}
              </a>

              {/* Menu button — visible at every breakpoint, not just mobile. */}
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-haspopup="dialog"
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-2 text-white transition hover:border-brand hover:bg-brand/10"
              >
                <Menu className="w-5 h-5" />
                <span className="hidden md:inline text-sm font-medium">Menu</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ---- Full menu overlay ---------------------------------------- */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed inset-x-0 top-0 z-[56] max-h-[100dvh] overflow-y-auto border-b border-fg/10 bg-surface shadow-lift"
            >
              <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-5">
                {/* Header row mirrors the navbar so nothing jumps. */}
                <div className="flex items-center justify-between h-10 md:h-12 mb-8">
                  <span className="text-xl md:text-2xl font-extrabold tracking-tight text-fg">
                    {identity.shortName}
                    <span className="text-brand">.</span>
                  </span>
                  <button
                    ref={closeRef}
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="flex items-center gap-2 rounded-full border border-fg/20 px-3 py-2 text-fg transition hover:border-emergency hover:text-emergency"
                  >
                    <X className="w-5 h-5" />
                    <span className="hidden md:inline text-sm font-medium">
                      Close
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 pb-6">
                  {navGroups.map((group, gi) => (
                    <div key={group.heading}>
                      <h2 className="text-[11px] font-semibold uppercase tracking-wider text-fg/40 mb-3">
                        {group.heading}
                      </h2>
                      <ul className="space-y-1">
                        {group.links.map((link, li) => {
                          const active = isActive(link.href);
                          return (
                            <motion.li
                              key={link.href}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                delay: 0.05 + gi * 0.04 + li * 0.03,
                                duration: 0.3,
                              }}
                            >
                              <Link
                                href={link.href}
                                aria-current={active ? "page" : undefined}
                                className={`group flex items-start gap-2 rounded-xl px-3 py-2.5 -mx-3 transition-colors ${
                                  active
                                    ? "bg-brand/10 text-brand"
                                    : "text-fg hover:bg-fg/5"
                                }`}
                              >
                                <span className="min-w-0">
                                  <span className="block text-base font-semibold leading-tight">
                                    {link.label}
                                  </span>
                                  <span className="block text-xs text-fg/50 mt-0.5">
                                    {link.description}
                                  </span>
                                </span>
                                <ArrowRight className="w-4 h-4 mt-1 flex-shrink-0 opacity-0 -translate-x-1 transition-all group-hover:opacity-60 group-hover:translate-x-0" />
                              </Link>
                            </motion.li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Contact strip */}
                <div className="border-t border-fg/10 pt-5 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                  <a
                    href={contact.phone.href}
                    className="inline-flex items-center justify-center gap-2 bg-emergency text-white px-5 py-3 rounded-xl font-semibold hover:brightness-110 transition"
                  >
                    <Phone className="w-4 h-4" />
                    {contact.phone.display}
                  </a>
                  <a
                    href={contact.emailHref}
                    className="text-sm text-fg/60 hover:text-brand transition-colors break-all"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
