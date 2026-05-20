"use client";

import { siteConfig } from "@/content/site-config";
import { FadeUp, StaggerChildren, StaggerItem, motion } from "@/components/motion";
import { useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { img } from "@/lib/manifest";

/**
 * Process — T15 pinned split-scroll, simplified for a single-page composition.
 * Left column pins an editorial still; right column scrolls 4 steps with
 * staggered reveals.
 */
export default function Process() {
  const { title, body, steps } = siteConfig.process;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section ref={ref} className="section-pad-lg bg-cream text-fg">
      <div className="container-wide">
        <FadeUp>
          <p className="type-eyebrow text-fg/60 mb-6">A season, made</p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.95] max-w-2xl mb-6">
            {title}
          </h2>
        </FadeUp>
        <FadeUp delay={0.2}>
          <p className="type-body-editorial text-fg/70 mb-20 max-w-xl">{body}</p>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left: pinned image */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
            <motion.div style={{ y }}>
              <figure>
                <div className="aspect-[3/4] bg-ink/10 overflow-hidden">
                  <img
                    src={img("section-mockup")}
                    alt="Atelier process detail"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.28em] text-fg/55">
                  Process notes — bench, March 2026
                </figcaption>
              </figure>
            </motion.div>
          </div>

          {/* Right: scroll steps */}
          <div className="lg:col-span-7">
            <StaggerChildren staggerDelay={0.15}>
              {steps.map((step) => (
                <StaggerItem key={step.number}>
                  <div className="hairline-t py-10">
                    <div className="flex items-start gap-8">
                      <span className="font-display text-2xl text-fg/40 tabular-nums w-12 shrink-0">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl md:text-3xl mb-3 tracking-tight">
                          {step.name}
                        </h3>
                        <p className="text-base text-fg/70 leading-relaxed max-w-md">
                          {step.body}
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </div>
      </div>
    </section>
  );
}
