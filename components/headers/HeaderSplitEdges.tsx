"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { cn } from "@/lib/cn";

/**
 * Header — SPLIT EDGES variant
 * Logo top-left, nav stacked top-right, no connecting bar.
 * Ultra-wide editorial composition for fashion / heritage brands.
 */
export default function HeaderSplitEdges() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const onHomeHero = pathname === "/" && !scrolled;
  const textOnHero = onHomeHero ? "text-cream" : "text-fg";

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 pointer-events-none transition-colors duration-500",
          scrolled ? "bg-bg/85 backdrop-blur-md" : "bg-transparent"
        )}
      >
        <div className="flex items-start justify-between px-6 py-5 md:px-10 md:py-7 pointer-events-auto">
          {/* Wordmark stack — top-left */}
          <Link href="/" className={cn("group flex flex-col gap-1", textOnHero, "hover:opacity-80 transition-opacity")}>
            <span className="font-display text-base md:text-lg tracking-[0.36em] uppercase font-medium leading-none">
              {siteConfig.brand.wordmark}
            </span>
            <span className="font-mono text-[9px] tracking-[0.36em] uppercase opacity-60 leading-none">
              Paris · est. 2017
            </span>
          </Link>

          {/* Desktop nav stack — top-right */}
          <nav className="hidden md:flex items-start gap-12">
            <ul className="flex flex-col items-end gap-1.5">
              {siteConfig.nav.primary.map((link) => {
                const active = pathname === link.href || pathname.startsWith(link.href + "/");
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "font-mono text-[11px] uppercase tracking-[0.28em] transition-colors",
                        active ? (onHomeHero ? "text-cream" : "text-fg") : (onHomeHero ? "text-cream/65 hover:text-cream" : "text-fg/65 hover:text-fg")
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href={siteConfig.nav.primaryCta.href}
              className={cn(
                "font-display text-xs uppercase tracking-[0.28em] border-b pb-1 transition-colors",
                onHomeHero
                  ? "text-cream border-cream/30 hover:border-cream"
                  : "text-fg border-fg/30 hover:border-fg"
              )}
            >
              {siteConfig.nav.primaryCta.label} →
            </Link>
          </nav>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className={cn("md:hidden", textOnHero)}
          >
            <Menu size={22} />
          </button>
        </div>
      </motion.header>

      {/* Mobile fullscreen */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 bg-ink text-cream md:hidden"
          >
            <div className="flex items-start justify-between px-6 py-5">
              <span className="font-display text-base tracking-[0.36em] uppercase">{siteConfig.brand.wordmark}</span>
              <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X size={22} />
              </button>
            </div>
            <nav className="px-6 mt-16">
              <ul className="space-y-6">
                {siteConfig.nav.primary.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
                  >
                    <Link href={link.href} className="font-display text-4xl tracking-tighter">
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <Link
                href={siteConfig.nav.primaryCta.href}
                className="mt-16 inline-block font-mono text-[11px] uppercase tracking-[0.28em] border-b border-cream/40 pb-1"
              >
                {siteConfig.nav.primaryCta.label} →
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
