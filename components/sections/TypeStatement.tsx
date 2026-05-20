"use client";

import { siteConfig } from "@/content/site-config";
import { FadeUp, motion } from "@/components/motion";

/**
 * Section: oversized manifesto type. Pairs with motion-bg letterform-morph
 * to satisfy rule 33.6 (atmospheric motion gate).
 */
export default function TypeStatement() {
  const { word, body } = siteConfig.manifesto;
  return (
    <section className="section-pad-lg bg-maroon text-rose relative overflow-hidden">
      {/* Motion-bg: letterform-morph — V2 editorial fit */}
      <motion.span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none font-display text-rose/10 leading-none whitespace-nowrap select-none motion-bg-letterform"
        style={{ fontSize: "clamp(200px, 50vw, 720px)" }}
      >
        {word}
      </motion.span>

      <div className="relative container-wide">
        <FadeUp>
          <p className="type-eyebrow text-rose/60 mb-12">Manifesto</p>
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          <FadeUp delay={0.1} className="md:col-span-8">
            <h2 className="font-display tracking-tighter leading-[0.85] text-rose">
              <span className="block text-7xl md:text-9xl lg:text-[180px] font-light italic">{word}.</span>
            </h2>
          </FadeUp>
          <FadeUp delay={0.3} className="md:col-span-4 md:pb-4">
            <p className="type-body-editorial text-rose/85 leading-relaxed">{body}</p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
