import Link from "next/link";
import type { Metadata } from "next";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({ title: "Not found", noindex: true });

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6 text-center">
      <div className="max-w-md">
        <p className="type-eyebrow text-fg/55 mb-8">404</p>
        <h1 className="font-display text-5xl md:text-7xl tracking-tighter leading-[0.95] mb-6">
          Page <em className="italic font-light text-fg/60">not in the archive</em>.
        </h1>
        <p className="text-base text-fg/70 mb-10">
          The page you asked for is not held by the studio. Return to the catalogue or write to the atelier.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-ink text-cream text-xs uppercase tracking-[0.28em] hover:bg-maroon transition-colors"
          >
            Return home
          </Link>
          <Link
            href="/contact"
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-fg/70 hover:text-fg pb-1 border-b border-fg/30 hover:border-fg"
          >
            Write to the atelier →
          </Link>
        </div>
      </div>
    </section>
  );
}
