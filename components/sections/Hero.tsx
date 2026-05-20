"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/content/site-config";
import { heroVideoUrl, heroPosterUrl } from "@/content/site-config";
import { FadeUp, MagneticButton, ScrollHint, WeightFlipCascade } from "@/components/motion";

/**
 * Hero — Archetype G premium tier, T1 video loop
 * Overlay HO5 big-stack, text H6 multi-weight serif mix, entrance E4 weight-flip cascade.
 * Subject lives in right third of the video; text owns top-left quadrant.
 */
export default function Hero() {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoSrc = heroVideoUrl();
  const posterSrc = heroPosterUrl();

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onCanPlay = () => setVideoLoaded(true);
    v.addEventListener("canplay", onCanPlay);
    return () => v.removeEventListener("canplay", onCanPlay);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-ink text-cream">
      {/* Background — video if available, else still poster */}
      {videoSrc ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterSrc}
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : posterSrc ? (
        <img src={posterSrc} alt="" className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-maroon via-ink to-ink" />
      )}

      {/* Editorial scrim — preserves right-third subject, darkens left for text */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/15" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink/60" />
      <div className="film-grain opacity-50" />

      {/* Overlay HO5 — big-stack — text top-left, subject right-third */}
      <div className="relative container-wide flex flex-col justify-center min-h-screen pt-32 pb-24">
        <FadeUp>
          <p className="type-eyebrow text-cream/85 mb-10 md:mb-14">
            {siteConfig.hero.eyebrow}
          </p>
        </FadeUp>

        <WeightFlipCascade
          lines={siteConfig.hero.h1.map((l) => ({ text: l.text, weight: l.weight }))}
          className="font-display text-[18vw] md:text-[12vw] lg:text-[10vw] xl:text-[180px] leading-[0.92] tracking-tighter text-cream max-w-[920px]"
        />

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 lg:mt-16 max-w-md type-body-editorial text-cream/85"
        >
          {siteConfig.hero.subhead}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-wrap items-center gap-5"
        >
          <MagneticButton href={siteConfig.hero.primaryCta.href}>
            {siteConfig.hero.primaryCta.label}
          </MagneticButton>
          <a
            href={siteConfig.hero.secondaryCta.href}
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-cream/85 hover:text-cream pb-1 border-b border-cream/35 hover:border-cream transition-colors"
          >
            {siteConfig.hero.secondaryCta.label} →
          </a>
        </motion.div>
      </div>

      <ScrollHint />
    </section>
  );
}
