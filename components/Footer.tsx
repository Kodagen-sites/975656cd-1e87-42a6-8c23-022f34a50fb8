"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { SocialIcon } from "@/components/social-icons";
import { FadeUp } from "@/components/motion";

/**
 * Footer — FT7 Social-Row-Up Minimal
 * Big tappable social row at the top, 4 sparse columns below, subtle spotlight
 * glow behind the columns, copyright bar at the very bottom.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-ink text-cream overflow-hidden mt-12">
      {/* Spotlight glow */}
      <div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(255,255,255,0.06) 0%, transparent 65%)",
        }}
        aria-hidden
      />

      <div className="relative">
        {/* Big social row */}
        <ul className="grid grid-cols-2 lg:grid-cols-4 border-t border-cream/10">
          {siteConfig.socials.map((s) => (
            <li
              key={s.platform}
              className="border-r last:border-r-0 even:border-r-0 lg:even:border-r border-b lg:border-b-0 border-cream/10"
            >
              <a
                href={s.url}
                target={s.url.startsWith("/") || s.url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center justify-between px-6 py-5 lg:px-8 lg:py-6 hover:bg-cream/[0.04] transition-colors"
              >
                <span className="flex items-center gap-3">
                  <SocialIcon platform={s.platform} size={18} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] capitalize">
                    {s.platform}
                  </span>
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-cream/60 group-hover:text-cream group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Column grid */}
        <div className="container-wide py-20 lg:py-28">
          <FadeUp>
            <p className="font-display text-2xl md:text-3xl font-light max-w-2xl leading-snug mb-16 lg:mb-24">
              {siteConfig.footer.brandStatement}
            </p>
          </FadeUp>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
            {siteConfig.footer.columns.map((col, i) => (
              <FadeUp key={col.title} delay={i * 0.06}>
                <h4 className="type-eyebrow text-cream/60 mb-6">{col.title}</h4>
                <ul className="space-y-3.5">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-cream/85 hover:text-cream transition-colors leading-snug"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </FadeUp>
            ))}
          </div>

          {/* Copyright bar */}
          <div className="mt-20 pt-8 border-t border-cream/10 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cream/45">
              © {year} {siteConfig.brand.name}. All rights reserved.
            </p>
            <ul className="flex items-center gap-6">
              {siteConfig.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-mono text-[10px] uppercase tracking-[0.28em] text-cream/45 hover:text-cream/80 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
