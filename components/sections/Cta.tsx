import { siteConfig } from "@/content/site-config";
import { FadeUp, MagneticButton, TextReveal } from "@/components/motion";
import { img } from "@/lib/manifest";

/**
 * CTA — CTA1 Centered Oversized Type, on T4 parallax background image.
 */
export default function Cta() {
  const c = siteConfig.cta;
  const bg = img(c.backgroundSlot);
  return (
    <section className="relative section-pad-lg overflow-hidden text-cream">
      {/* Background image with strong scrim */}
      {bg && (
        <img
          src={bg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/65 to-ink/95" />
      <div className="film-grain opacity-40" />

      <div className="relative container-narrow text-center">
        <FadeUp>
          <p className="type-eyebrow text-cream/70 mb-10">{c.eyebrow}</p>
        </FadeUp>
        <TextReveal as="h2" className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.95] text-cream max-w-3xl mx-auto">
          {c.headline}
        </TextReveal>
        <FadeUp delay={0.3}>
          <p className="type-body-editorial text-cream/80 mt-10 max-w-xl mx-auto">{c.body}</p>
        </FadeUp>
        <FadeUp delay={0.5}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-5">
            <MagneticButton href={c.primaryCta.href}>{c.primaryCta.label}</MagneticButton>
            <a
              href={c.secondaryCta.href}
              className="font-mono text-[11px] uppercase tracking-[0.28em] text-cream/85 hover:text-cream pb-1 border-b border-cream/35 hover:border-cream transition-colors"
            >
              {c.secondaryCta.label} →
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
