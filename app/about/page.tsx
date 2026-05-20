import type { Metadata } from "next";
import { FadeUp, TextReveal, motion } from "@/components/motion";
import { siteConfig } from "@/content/site-config";
import Cta from "@/components/sections/Cta";
import { img } from "@/lib/manifest";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Atelier — the house",
  description:
    "MAISON LIVRE opened in 2017 in the Marais, Paris. A small studio of four: an editor, a tailor, and two pattern makers. Womenswear, made twice a year.",
  path: "/about",
});

// AB4 — Type-Only Manifesto
export default function AboutPage() {
  return (
    <>
      {/* Type-only opening — AB4 signature: no hero image, type IS the page */}
      <section className="relative min-h-[88vh] flex items-end bg-maroon text-rose section-pad-lg overflow-hidden">
        <div className="film-grain opacity-40" />
        <div className="container-wide relative">
          <FadeUp>
            <p className="type-eyebrow text-rose/65 mb-12">The house</p>
          </FadeUp>
          <TextReveal as="h1" className="font-display text-6xl md:text-8xl lg:text-[12vw] leading-[0.92] tracking-tighter text-rose">
            A small studio,
          </TextReveal>
          <TextReveal as="h1" delay={0.2} className="font-display text-6xl md:text-8xl lg:text-[12vw] leading-[0.92] tracking-tighter text-rose/80 italic font-light">
            quietly run.
          </TextReveal>
        </div>
      </section>

      <section className="section-pad-lg bg-cream text-fg">
        <div className="container-narrow">
          <div className="space-y-9">
            {siteConfig.about.body.map((p, i) => (
              <FadeUp key={i} delay={i * 0.12}>
                <p className="font-display text-xl md:text-2xl lg:text-[26px] leading-[1.5] tracking-tight">
                  {p}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Studio stats — modest, V2-appropriate */}
      <section className="section-pad bg-bg text-fg hairline-t">
        <div className="container-wide grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {[
            { number: "2017", label: "Opened" },
            { number: "4", label: "In the studio" },
            { number: "2", label: "Collections each year" },
            { number: "<300", label: "Pieces in the archive" },
          ].map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08} className="hairline-t pt-6">
              <p className="font-display text-4xl md:text-5xl lg:text-6xl tabular-nums tracking-tighter mb-3">
                {s.number}
              </p>
              <p className="type-eyebrow text-fg/55">{s.label}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Studio image */}
      <section className="section-pad bg-cream text-fg">
        <div className="container-wide">
          <FadeUp>
            <figure>
              <div className="aspect-[16/9] overflow-hidden">
                <img src={img("section-cta")} alt="The atelier, Marais" className="w-full h-full object-cover" />
              </div>
              <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.28em] text-fg/55">
                The atelier, rue de Sévigné — fourth floor over the courtyard.
              </figcaption>
            </figure>
          </FadeUp>
        </div>
      </section>

      <Cta />
    </>
  );
}
