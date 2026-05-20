"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6 text-center">
      <div className="max-w-md">
        <p className="type-eyebrow text-fg/55 mb-8">Error</p>
        <h1 className="font-display text-5xl md:text-7xl tracking-tighter leading-[0.95] mb-6">
          Something <em className="italic font-light text-fg/60">stopped working</em>.
        </h1>
        <p className="text-base text-fg/70 mb-10">
          The studio noted it. Try the page again, or return to the catalogue.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => reset()}
            type="button"
            className="inline-flex items-center px-6 py-3 bg-ink text-cream text-xs uppercase tracking-[0.28em] hover:bg-maroon transition-colors"
          >
            Try again
          </button>
          <Link
            href="/"
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-fg/70 hover:text-fg pb-1 border-b border-fg/30 hover:border-fg"
          >
            Return home →
          </Link>
        </div>
      </div>
    </section>
  );
}
